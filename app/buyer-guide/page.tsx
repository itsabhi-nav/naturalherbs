import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { breadcrumb, pageMetadata, webPage } from "@/lib/seo";

const PATH = "/buyer-guide";
const TITLE = "Wholesale Botanical Ingredients Buyer Guide";
const DESCRIPTION =
  "A sourcing checklist for bulk botanical ingredients. Learn what to include in a quote request, what a COA and SDS cover, and what to confirm before ordering.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const linkStyle = "text-gold underline underline-offset-4 hover:text-gold-soft";

export default function BuyerGuidePage() {
  return (
    <>
      <JsonLd id="ld-buyer-guide" data={webPage({ name: TITLE, description: DESCRIPTION, path: PATH })} />
      <JsonLd id="ld-buyer-guide-bc" data={breadcrumb([{ name: "Buyer guide", path: PATH }])} />
      <PageHero
        eyebrow="Buyer guide"
        title="How to source botanical ingredients in bulk"
        copy="Start with the botanical name, format, target specification, order quantity and delivery destination. Ask for the documents your quality team needs before approving an order."
      />

      <div className="mx-auto max-w-7xl space-y-10 px-5 py-12 md:px-10 md:py-20">
        <section className="max-w-3xl space-y-4 leading-relaxed text-sage">
          <h2 className="text-2xl font-bold text-cream md:text-3xl">Which details belong in a quote request?</h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>Specify the common name, botanical name and plant part where known.</li>
            <li>
              For <Link href="/herbal-extracts" className={linkStyle}>botanical extracts</Link>, include the
              format and target active or assay. For <Link href="/raw-herbs" className={linkStyle}>raw herbs
              and powders</Link>, state the form and any particle size requirement.
            </li>
            <li>
              For <Link href="/oils" className={linkStyle}>essential oils</Link>, ask about the extraction
              method and grade for your application. For <Link href="/soapnuts" className={linkStyle}>soapnuts</Link>,
              specify shells or an extract grade. For <Link href="/henna" className={linkStyle}>henna or indigo</Link>,
              specify which botanical powder you need.
            </li>
            <li>Include your quantity, preferred packing, destination and requested delivery date.</li>
          </ul>
        </section>

        <section className="max-w-3xl space-y-4 leading-relaxed text-sage">
          <h2 className="text-2xl font-bold text-cream md:text-3xl">What is the difference between a COA and an SDS?</h2>
          <p>
            A certificate of analysis (COA) records test results for a batch against stated specifications.
            Check that its lot number matches the material being evaluated and that it includes the tests
            your team requires.
          </p>
          <p>
            A safety data sheet (SDS, also called MSDS) provides information on hazards, handling and storage.
            Tell us which documents your team requires and the market where you plan to use the ingredient.
          </p>
        </section>

        <section className="max-w-3xl space-y-4 leading-relaxed text-sage">
          <h2 className="text-2xl font-bold text-cream md:text-3xl">What should I confirm before placing a bulk order?</h2>
          <p>
            Ask about sample availability, minimum order quantity, pack sizes, lead time and the documents
            that can accompany your shipment. If you approve a sample, confirm how its specification applies
            to the production lot.
          </p>
        </section>
      </div>

      <CtaBand title="Request a quote or sample" copy="Share your ingredient, target specification, quantity and destination." />
    </>
  );
}
