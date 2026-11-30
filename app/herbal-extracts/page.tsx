import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EntryExplorer from "@/components/EntryExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { EXTRACTS } from "@/lib/data";
import { breadcrumb, itemBuilder, pageMetadata, collectionPage } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Botanical & Herbal Extracts, 60+ Standardized Actives",
  description:
    "Powder and liquid botanical extracts, 60+ standardized actives from Ashwagandha to Zingiber, with full certifications. Wholesale exporter from India.",
  path: "/herbal-extracts",
});

export default function HerbalExtractsPage() {
  const items = EXTRACTS.map((e) => ({ name: e.name, sub: e.actives, note: e.benefit }));

  return (
    <>
      <JsonLd id="ld-extracts-bc" data={breadcrumb([{ name: "Herbal Extracts", path: "/herbal-extracts" }])} />
      <JsonLd id="ld-extracts-list" data={itemBuilder("extracts")} />
      <JsonLd
        id="ld-extracts-page"
        data={collectionPage({
          name: "Botanical & Herbal Extracts",
          description:
            "Sixty-plus standardized botanical extracts, every batch backed by essential certifications for quality and compliance.",
          path: "/herbal-extracts",
          itemListPath: "/herbal-extracts",
        })}
      />
      <PageHero
        eyebrow="The Herbal Extracts"
        title="Powder & liquid botanical extracts"
        copy="Sixty-plus standardized botanical extracts, every batch backed by essential certifications for quality and compliance, ready for formulations worldwide."
      />

      <section className="pb-12 pt-0 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <EntryExplorer eyebrow="Extracts" items={items} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
