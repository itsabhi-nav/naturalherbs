import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EntryExplorer from "@/components/EntryExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { RAW_HERBS } from "@/lib/data";
import { breadcrumb, itemBuilder, pageMetadata, collectionPage } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Raw Medicinal Herbs & Powders, Ashwagandha to Bhringraj",
  description:
    "Raw medicinal herbs and herbal powders, Ashwagandha, Moringa, Turmeric, Giloy and more, sourced at origin. Wholesale Ayurvedic supplier from India.",
  path: "/raw-herbs",
});

export default function RawHerbsPage() {
  const items = RAW_HERBS.map((h) => ({ name: h.name, sub: h.latin, note: h.copy }));

  return (
    <>
      <JsonLd id="ld-rawherbs-bc" data={breadcrumb([{ name: "Raw Herbs", path: "/raw-herbs" }])} />
      <JsonLd id="ld-rawherbs-list" data={itemBuilder("raw-herbs")} />
      <JsonLd
        id="ld-rawherbs-page"
        data={collectionPage({
          name: "Raw Medicinal Herbs & Powders",
          description:
            "Raw medicinal herbs and herbal powders sourced directly from origin, from Ayurvedic classics to modern superfoods.",
          path: "/raw-herbs",
          itemListPath: "/raw-herbs",
        })}
      />
      <PageHero
        eyebrow="The Raw Herbs"
        title="Raw medicinal herbs & powders"
        copy="Sourced directly from their place of origin, each batch is carefully selected and exported to ensure lasting freshness, from Ayurvedic classics to modern superfoods."
      />

      <section className="pb-12 pt-0 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <EntryExplorer eyebrow="Herbs" items={items} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
