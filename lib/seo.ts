/* ------------------------------------------------------------------ */
/*  SEO core, structured data (schema.org) + shared constants          */
/* ------------------------------------------------------------------ */

import type { Metadata } from "next";
import { EXTRACTS, RAW_HERBS, OILS, SOAPNUT_CONCENTRATES, BRAND } from "./data";

/** Single source of truth for the public URL. Set NEXT_PUBLIC_SITE_URL in the
 *  deployment environment; the fallback keeps local builds working. */
const RAW_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mynaturalherbs.com").trim();
export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");
export const SITE_HOST = new URL(SITE_URL).host;
export const SITE_NAME = "NaturalHerbs India";

type Json = Record<string, unknown>;

/** Render any schema graph as safe JSON. */
export function toJsonLd(data: Json | Json[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/* ------------------------- site-wide graph ------------------------- */

export function siteGraph(): Json[] {
  return [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.name,
      alternateName: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.jpg`,
        width: 1375,
        height: 632,
      },
      slogan: BRAND.tagline,
      foundingDate: "2005",
      sameAs: BRAND.socials.map((s) => s.href),
      address: {
        "@type": "PostalAddress",
        streetAddress: "C-9 Dayal Bagh, Dayal Bagh Colony",
        addressLocality: "Faridabad",
        addressRegion: "Haryana",
        postalCode: "121004",
        addressCountry: "IN",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-8285330983",
          contactType: "sales",
          email: BRAND.email,
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+1-437-577-7874",
          contactType: "customer support",
          email: BRAND.emailCanada,
          areaServed: ["CA", "US"],
          availableLanguage: "English",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        "Botanical extracts, raw herbs, soapnuts, henna and essential oils, exported to 80+ countries since 2005.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
      copyrightYear: new Date().getFullYear(),
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#director`,
      name: "Rochya Singh",
      jobTitle: "Director",
      worksFor: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/contact`,
      sameAs: ["https://www.linkedin.com/in/rochya-singh-132000305"],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#hq-india`,
      name: "NaturalHerbs, India Headquarters",
      image: `${SITE_URL}/logo.jpg`,
      url: SITE_URL,
      telephone: "+91-8285330983",
      email: BRAND.email,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "C-9 Dayal Bagh, Dayal Bagh Colony",
        addressLocality: "Faridabad",
        addressRegion: "Haryana",
        postalCode: "121004",
        addressCountry: "IN",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "18:00",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#office-canada`,
      name: "NaturalHerbs, Canada Office",
      image: `${SITE_URL}/logo.jpg`,
      url: SITE_URL,
      telephone: "+1-437-577-7874",
      email: BRAND.emailCanada,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "205 Dolph St North",
        addressLocality: "Cambridge",
        addressRegion: "Ontario",
        postalCode: "N3H 2A6",
        addressCountry: "CA",
      },
    },
    // product collection landing points (strong sitelink targets)
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/#collections`,
      name: "Herbal product catalog",
      url: SITE_URL,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      hasPart: [
        `${SITE_URL}/herbal-extracts`,
        `${SITE_URL}/raw-herbs`,
        `${SITE_URL}/oils`,
        `${SITE_URL}/soapnuts`,
        `${SITE_URL}/henna`,
      ].map((u) => ({ "@type": "WebPage", url: u })),
    },
  ];
}

/* --------------------------- page metadata ------------------------- */

/**
 * Shared per-page metadata. Fixes Open Graph / Twitter inheriting the home
 * copy. The file-based `app/opengraph-image.png` is still attached by Next.
 */
export function pageMetadata({
  title,
  description,
  path = "",
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title}, ${SITE_NAME}`;
  const image = {
    url: `${SITE_URL}/opengraph-image.png`,
    width: 1200,
    height: 630,
    alt: fullTitle,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

/* --------------------------- breadcrumbs --------------------------- */

export function breadcrumb(items: Array<{ name: string; path: string }>): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      ...items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: it.name,
        item: `${SITE_URL}${it.path}`,
      })),
    ],
  };
}

/* ----------------------- product ItemLists ------------------------- */

type CatalogItem = { name: string; description?: string; image?: string };

function listItems(items: CatalogItem[], path: string) {
  const category = path.split("/").filter(Boolean).pop() as string;
  return items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      name: item.name,
      ...(item.description ? { description: item.description } : {}),
      ...(item.image ? { image: item.image } : {}),
      category,
      url: `${SITE_URL}${path}`,
      brand: { "@type": "Brand", name: BRAND.name },
      manufacturer: { "@id": `${SITE_URL}/#organization` },
    },
  }));
}

export function itemBuilder(page: "extracts" | "raw-herbs" | "oils" | "soapnuts"): Json {
  const maps = {
    extracts: {
      path: "/herbal-extracts",
      name: "Botanical Extracts Catalog",
      items: EXTRACTS.map((e) => ({
        name: `${e.name} Extract`,
        description: `${e.actives}. ${e.benefit}.`,
      })),
    },
    "raw-herbs": {
      path: "/raw-herbs",
      name: "Raw Herbs Catalog",
      items: RAW_HERBS.map((h) => ({ name: h.name, description: h.copy })),
    },
    oils: {
      path: "/oils",
      name: "Essential Oils Catalog",
      items: OILS.map((o) => ({ name: o.name, description: o.note })),
    },
    soapnuts: {
      path: "/soapnuts",
      name: "Soapnut Product Catalog",
      items: SOAPNUT_CONCENTRATES.map((c) => ({
        name: c.title,
        description: c.copy,
        image: c.img,
      })),
    },
  } as const;
  const m = maps[page];
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}${m.path}#itemlist`,
    name: m.name,
    url: `${SITE_URL}${m.path}`,
    numberOfItems: m.items.length,
    itemListElement: listItems(m.items as CatalogItem[], m.path),
  };
}

/* --------------------- collection / web pages ---------------------- */

export function collectionPage({
  name,
  description,
  path,
  itemListPath,
}: {
  name: string;
  description: string;
  path: string;
  itemListPath?: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    ...(itemListPath ? { mainEntity: { "@id": `${SITE_URL}${itemListPath}#itemlist` } } : {}),
  };
}

export function webPage({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage";
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}

/* -------------------- shared SEO description copy ------------------- */

export const SEO_SUMMARY =
  "Authentic herbal solutions for ultimate wellness. Botanical extracts, raw herbs, soapnuts, henna and essential oils, exported to 80+ countries since 2005.";
