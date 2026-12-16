import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EntryExplorer from "@/components/EntryExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { RAW_HERBS } from "@/lib/data";
import { breadcrumb, itemBuilder, pageMetadata, collectionPage } from "@/lib/seo";

const DESCRIPTION = "Source raw herbs and herbal powders in bulk from India, including ashwagandha, moringa and turmeric. Check botanical names and request a quote or sample.";

export const metadata: Metadata = pageMetadata({
  title: "Wholesale Raw Herbs & Herbal Powders",
  description: DESCRIPTION,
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
          description: DESCRIPTION,
          path: "/raw-herbs",
        })}
      />
      <PageHero
        eyebrow="The Raw Herbs"
        title="Raw herbs & powders in bulk"
        copy="NaturalHerbs supplies raw herbs and herbal powders in bulk from India. Use the common and botanical names below to identify the material you need."
      />

      <section className="pb-12 pt-0 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-10">
          <h2 className="text-2xl font-bold text-cream md:text-3xl">Raw herb catalog</h2>
          <p className="mb-5 mt-3 max-w-3xl leading-relaxed text-sage">
            For a quote, send the botanical name, plant part, required form or powder mesh, quantity and destination. If your formula calls for a concentrated active, compare the <Link href="/herbal-extracts" className="text-gold underline">herbal extracts catalog</Link>.
          </p>
          <EntryExplorer eyebrow="Herbs" items={items} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
