"""Verify crawl signals on a running production build or a deployed site."""
import argparse
from collections import defaultdict
from html.parser import HTMLParser
import json
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

PUBLIC_PATHS = {"/", "/herbal-extracts", "/raw-herbs", "/oils", "/soapnuts", "/henna", "/contact", "/buyer-guide"}


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.meta = defaultdict(list)
        self.canonicals = []
        self.links = []
        self.fragments = set()
        self.headings = []
        self.graphs = []
        self.title = ""
        self.title_open = False
        self.schema_open = False
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.fragments.add(attrs["id"])
        if tag == "meta" and "content" in attrs:
            self.meta[attrs.get("name") or attrs.get("property")].append(attrs["content"])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs["href"])
        if tag == "a" and "href" in attrs:
            self.links.append(attrs["href"])
        if tag == "h1":
            self.headings.append(attrs.get("style", ""))
        if tag == "script":
            self.schema_open = attrs.get("type") == "application/ld+json"
        if tag == "title":
            self.title_open = True
        if tag == "img":
            assert "alt" in attrs, "Missing image alt attribute"

    def handle_endtag(self, tag):
        if tag == "title":
            self.title_open = False
        if tag == "script":
            self.schema_open = False

    def handle_data(self, data):
        if self.title_open:
            self.title += data
        if self.schema_open:
            self.graphs.append(json.loads(data))


def fetch(url):
    request = Request(url, headers={"User-Agent": "NaturalHerbs-SEO-Smoke/1.0"})
    try:
        response = urlopen(request, timeout=20)
    except HTTPError as error:
        response = error
    with response:
        return response.status, response.geturl(), response.headers, response.read()


def schema_entities(value):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from schema_entities(child)
    elif isinstance(value, list):
        for child in value:
            yield from schema_entities(child)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", help="Origin to fetch, such as http://localhost:3100")
    parser.add_argument("--canonical", default="https://mynaturalherbs.com")
    parser.add_argument("--preview", action="store_true")
    args = parser.parse_args()
    base, canonical = args.base.rstrip("/"), args.canonical.rstrip("/")

    status, _, _, sitemap = fetch(base + "/sitemap.xml")
    assert status == 200
    urls = [node.text for node in ElementTree.fromstring(sitemap).findall("{*}url/{*}loc")]
    assert sorted(urls) == sorted(canonical + path for path in PUBLIC_PATHS), urls

    status, _, _, robots = fetch(base + "/robots.txt")
    assert status == 200
    robots = robots.decode().strip()
    assert f"Sitemap: {canonical}/sitemap.xml" in robots
    assert "User-Agent: GPTBot\nDisallow: /" in robots
    assert "User-Agent: OAI-SearchBot\nAllow: /\nDisallow: /admin\nDisallow: /api/" in robots

    pages = {}
    titles, descriptions, social_assets = set(), set(), set()
    missing_paths = {"/lander", "/missing-seo-audit-page"}
    for path in sorted(PUBLIC_PATHS | missing_paths | {"/terms-conditions"}):
        status, final, headers, html = fetch(base + path)
        page = Page(html.decode())
        assert len(page.headings) == 1 and "opacity:0" not in page.headings[0], (path, page.headings)
        if path in missing_paths:
            assert status == 404 and not page.canonicals, (status, page.canonicals)
            assert any("noindex" in value for value in page.meta["robots"])
            continue
        assert status == 200 and final == base + path, (status, final)
        expected = {canonical, canonical + "/"} if path == "/" else {canonical + path}
        assert len(page.canonicals) == 1 and page.canonicals[0] in expected, (path, page.canonicals)
        assert ("noindex" in headers.get("X-Robots-Tag", "").lower()) == args.preview, path
        assert all(graph["@context"] == "https://schema.org" for graph in page.graphs), path
        assert any("Organization" in {node.get("@type") for node in graph.get("@graph", [])} for graph in page.graphs), path
        for entity in schema_entities(page.graphs):
            types = entity.get("@type", [])
            if isinstance(types, str):
                types = [types]
            assert "Product" not in types, (path, entity.get("name"), "Unexpected Product markup on a catalog or enquiry page")
        pages[path] = page
        if path == "/terms-conditions":
            assert any("noindex" in value for value in page.meta["robots"])
            continue
        assert not any("noindex" in value for name in ("robots", "googlebot") for value in page.meta[name])
        assert page.title and page.title not in titles, path
        titles.add(page.title)
        description, = page.meta["description"]
        assert description and description not in descriptions, path
        descriptions.add(description)
        for tag in ("og:title", "twitter:title"):
            assert page.meta[tag] == [page.title], (path, tag, page.meta[tag])
        for tag in ("og:image", "twitter:image"):
            image, = page.meta[tag]
            assert image.startswith(canonical + "/"), (path, image)
            social_assets.add(image.removeprefix(canonical))
        if path != "/":
            assert any(graph.get("@type") == "BreadcrumbList" for graph in page.graphs), path
        print(f"PASS {path} · {len(page.graphs)} JSON-LD blocks · title {len(page.title)} chars · description {len(description)} chars")

    discovered = set()
    for path, page in pages.items():
        for href in page.links:
            link = urlsplit(urljoin(base + path, href))
            if f"{link.scheme}://{link.netloc}" not in {base, canonical}:
                continue
            assert link.path in pages, (path, href)
            assert not link.fragment or link.fragment in pages[link.path].fragments, (path, href)
            if path == "/":
                discovered.add(link.path)
    assert PUBLIC_PATHS - {"/"} <= discovered, "An indexable page is missing a link from home"
    for path in social_assets:
        status, _, headers, _ = fetch(base + path)
        assert status == 200 and headers.get_content_type().startswith("image/"), path
    assert fetch(base + "/llms.txt")[0] == 200
    status, _, headers, manifest = fetch(base + "/manifest.webmanifest")
    assert status == 200 and headers.get_content_type() == "application/manifest+json"
    assert json.loads(manifest)["name"]
    assert fetch(base + "/herbal-extracts/")[1] == base + "/herbal-extracts"
    print("PASS sitemap, robots, index directives, status codes, internal links, fragment links and social images")


if __name__ == "__main__":
    main()
