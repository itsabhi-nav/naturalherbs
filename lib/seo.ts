/* ------------------------------------------------------------------ */
/*  SEO core, structured data (schema.org) + shared constants          */
/* ------------------------------------------------------------------ */

import type { Metadata } from "next";
import { EXTRACTS, RAW_HERBS, OILS, SOAPNUT_CONCENTRATES, BRAND } from "./data";

/** Single source of truth for the public URL. Set NEXT_PUBLIC_SITE_URL in the
 *  deployment environment; the fallback keeps local builds working. */
const configuredOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://mynaturalherbs.com",
);

if (
  !["https:", "http:"].includes(configuredOrigin.protocol) ||
  configuredOrigin.pathname !== "/" ||
  configuredOrigin.search ||
  configuredOrigin.hash ||
  configuredOrigin.username ||
  configuredOrigin.password
) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without credentials, a path, query or fragment.");
}

export const SITE_URL = configuredOrigin.origin;
export const HOME_URL = `${SITE_URL}/`;
export const SITE_NAME = "NaturalHerbs India";

type Json = Record<string, unknown>;

/* ------------------------- site-wide graph ------------------------- */

export function siteGraph(): Json {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.name,
      alternateName: SITE_NAME,
      url: HOME_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.jpg`,
        width: 1375,
        height: 632,
      },
      slogan: BRAND.tagline,
      foundingDate: "2005",
      sameAs: BRAND.socials.filter(({ label }) => label === "Instagram" || label === "Facebook").map(({ href }) => href),
      location: [
        { "@id": `${SITE_URL}/#hq-india` },
        { "@id": `${SITE_URL}/#office-canada` },
      ],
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
          telephone: BRAND.phoneIndiaHref.slice(4),
          contactType: "sales",
          email: BRAND.email,
          areaServed: "Worldwide",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: BRAND.phoneCanadaHref.slice(4),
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
      url: HOME_URL,
      name: SITE_NAME,
      description: SEO_SUMMARY,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#director`,
      name: "Rochya Singh",
      jobTitle: "Director",
      image: `${SITE_URL}/rochya.jpg`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/contact`,
      sameAs: ["https://www.linkedin.com/in/rochya-singh-132000305"],
    },
    {
      "@type": "Place",
      "@id": `${SITE_URL}/#hq-india`,
      name: "NaturalHerbs, India Headquarters",
      image: `${SITE_URL}/logo.jpg`,
      url: HOME_URL,
      telephone: BRAND.phoneIndiaHref.slice(4),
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
      "@type": "Place",
      "@id": `${SITE_URL}/#office-canada`,
      name: "NaturalHerbs, Canada Office",
      image: `${SITE_URL}/logo.jpg`,
      url: HOME_URL,
      telephone: BRAND.phoneCanadaHref.slice(4),
      address: {
        "@type": "PostalAddress",
        streetAddress: "205 Dolph St North",
        addressLocality: "Cambridge",
        addressRegion: "Ontario",
        postalCode: "N3H 2A6",
        addressCountry: "CA",
      },
    },
  ];

  return { "@context": "https://schema.org", "@graph": graph };
}

/* --------------------------- page metadata ------------------------- */

export function pageMetadata({
  title,
  description,
  path,
  brandFirst = false,
}: {
  title: string;
  description: string;
  path: string;
  brandFirst?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = brandFirst ? `${SITE_NAME} | ${title}` : `${title} | ${SITE_NAME}`;
  const image = {
    url: `${SITE_URL}/opengraph-image.png`,
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} brand image`,
  };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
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
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

/* --------------------------- breadcrumbs --------------------------- */

export function breadcrumb(items: Array<{ name: string; path: string }>): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: HOME_URL },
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

export function itemBuilder(page: "extracts" | "raw-herbs" | "oils" | "soapnuts"): Json {
  const catalogs = {
    extracts: {
      path: "/herbal-extracts",
      name: "Botanical Extracts Catalog",
      items: EXTRACTS.map(({ name }) => name),
    },
    "raw-herbs": {
      path: "/raw-herbs",
      name: "Raw Herbs Catalog",
      items: RAW_HERBS.map(({ name }) => name),
    },
    oils: {
      path: "/oils",
      name: "Essential Oils Catalog",
      items: OILS.map(({ name }) => name),
    },
    soapnuts: {
      path: "/soapnuts",
      name: "Soapnut Concentrates",
      items: SOAPNUT_CONCENTRATES.map(({ title }) => title),
    },
  };
  const { path, name, items } = catalogs[page];
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}${path}#itemlist`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((name, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
    })),
  };
}

/* --------------------- collection / web pages ---------------------- */

export function collectionPage({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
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
    mainEntity: { "@id": `${SITE_URL}${path}#itemlist` },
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
  "NaturalHerbs supplies bulk botanical extracts, raw herbs, essential oils, soapnuts, henna and indigo from India. Request wholesale quotes or samples.";
