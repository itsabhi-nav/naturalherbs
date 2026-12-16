import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import EntryExplorer from "@/components/EntryExplorer";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { EXTRACTS } from "@/lib/data";
import { breadcrumb, itemBuilder, pageMetadata, collectionPage } from "@/lib/seo";

const DESCRIPTION = "Source bulk botanical extracts from India, including ashwagandha and ginger. Compare listed actives and ask about powder or liquid formats and samples.";

export const metadata: Metadata = pageMetadata({
  title: "Bulk Herbal & Botanical Extracts",
  description: DESCRIPTION,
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
          description: DESCRIPTION,
          path: "/herbal-extracts",
        })}
      />
      <PageHero
        eyebrow="The Herbal Extracts"
        title="Powder & liquid botanical extracts"
        copy="NaturalHerbs supplies bulk botanical extracts from India for formulators and ingredient buyers. Browse the catalog by herb and listed active compound. Ask about the format and standardization you need."
      />

      <section className="pb-12 pt-0 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 pt-8 md:px-10 md:pt-10">
          <h2 className="text-2xl font-bold text-cream md:text-3xl">Herbal extract catalog</h2>
          <p className="mb-5 mt-3 max-w-3xl leading-relaxed text-sage">
            Standardized extracts have a specification for selected compounds. Share the botanical name, plant part, target active or assay, preferred format and order quantity when you enquire.
          </p>
          <EntryExplorer eyebrow="Extracts" items={items} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
