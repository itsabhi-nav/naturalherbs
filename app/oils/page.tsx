import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EntryExplorer from "@/components/EntryExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { OILS } from "@/lib/data";
import { breadcrumb, itemBuilder, pageMetadata, collectionPage } from "@/lib/seo";

const DESCRIPTION = "Source bulk essential and aromatic oils from India, including peppermint, vetiver, sandalwood and lavender. Browse the catalog and enquire about samples.";

export const metadata: Metadata = pageMetadata({
  title: "Bulk Essential & Aromatic Oils",
  description: DESCRIPTION,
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
          description: DESCRIPTION,
          path: "/oils",
        })}
      />
      <PageHero
        eyebrow="The Aromatics"
        title="Essential & aromatic oils in bulk"
        copy="NaturalHerbs supplies essential and aromatic oils from India for buyers sourcing fragrance, cosmetics and flavour ingredients. Browse the catalog by common or botanical name."
      />

      <section className="pb-12 pt-0 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-10">
          <h2 className="text-2xl font-bold text-cream md:text-3xl">Essential oil catalog</h2>
          <p className="mb-5 mt-3 max-w-3xl leading-relaxed text-sage">
            Tell us the botanical name, intended application, quantity and destination. Ask which extraction method, grade and batch documents are available for the oil you need.
          </p>
          <EntryExplorer eyebrow="Aromatics" items={items} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
