import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EntryExplorer from "@/components/EntryExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { OILS } from "@/lib/data";
import { breadcrumb, itemBuilder, pageMetadata, collectionPage } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Essential & Aromatic Oils, Peppermint to Vetiver",
  description:
    "Essential and aromatic oils, peppermint, sandalwood, vetiver, lavender and more. Pure, distillery-grade for flavour, fragrance and cosmetics.",
  path: "/oils",
});

export default function OilsPage() {
  const items = OILS.map((o) => ({ name: o.name, sub: o.latin, note: o.note }));

  return (
    <>
      <JsonLd id="ld-oils-bc" data={breadcrumb([{ name: "Essential Oils", path: "/oils" }])} />
      <JsonLd id="ld-oils-list" data={itemBuilder("oils")} />
      <JsonLd
        id="ld-oils-page"
        data={collectionPage({
          name: "Essential & Aromatic Oils",
          description:
            "Pure, potent essential oils for flavour, fragrance, cosmetics and wellness.",
          path: "/oils",
          itemListPath: "/oils",
        })}
      />
      <PageHero
        eyebrow="The Aromatics"
        title="The essential oils"
        copy="We have been enchanting the world with premium oils, pure, potent, and unrivaled in excellence. Essential grades for flavour, fragrance, cosmetics and wellness."
      />

      <section className="pb-12 pt-0 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <EntryExplorer eyebrow="Aromatics" items={items} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
