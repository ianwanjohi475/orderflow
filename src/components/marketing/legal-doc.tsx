import Link from "next/link";

export interface LegalSection {
  title: string;
  body: string;
}

export const TERMS_SECTIONS: LegalSection[] = [
  { title: "Acceptance of terms", body: "By creating an OrderFlow account or accessing the service, you agree to these Terms of Use on behalf of the company you represent. [Placeholder — replace with counsel-approved language.]" },
  { title: "The service", body: "OrderFlow processes incoming purchase order documents and creates draft records in your connected business systems. You remain responsible for reviewing and approving orders in accordance with your own policies. [Placeholder.]" },
  { title: "Your data", body: "You retain all rights to documents and data you submit. You grant OrderFlow a limited license to process that data solely to provide the service. [Placeholder.]" },
  { title: "Fees and billing", body: "Fees are charged per processed order according to your selected plan. Usage above plan volume is billed at the plan’s per-order rate. [Placeholder.]" },
  { title: "Availability and support", body: "Service level commitments, if any, are set out in your order form. Scheduled maintenance is announced in advance. [Placeholder.]" },
  { title: "Limitation of liability", body: "To the maximum extent permitted by law, OrderFlow’s aggregate liability is limited to fees paid in the twelve months preceding the claim. [Placeholder.]" },
  { title: "Termination", body: "Either party may terminate at the end of a billing month. Upon termination, posted orders remain in your ERP; document archives are available for 90 days. [Placeholder.]" },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  { title: "What we collect", body: "Account details (name, work email), order documents you or your customers submit, and ERP records needed for validation (products, prices, customers). [Placeholder — replace with counsel-approved language.]" },
  { title: "How we use it", body: "Solely to extract, validate, and post orders on your behalf, and to show you analytics about your own processing. We do not sell data or use your documents to train models shared with other customers. [Placeholder.]" },
  { title: "Where it lives", body: "Data is stored encrypted at rest in EU data centers (Frankfurt) and encrypted in transit. [Placeholder.]" },
  { title: "Retention", body: "Original documents are retained 24 months by default; you may configure a shorter window. Account data is deleted within 30 days of a verified deletion request. [Placeholder.]" },
  { title: "Subprocessors", body: "A current list of subprocessors (hosting, email delivery, OCR) is available on request and updated with 30 days’ notice. [Placeholder.]" },
  { title: "Your rights", body: "GDPR access, rectification, erasure, and portability requests can be sent to privacy@orderflow.io and are answered within 30 days. [Placeholder.]" },
];

export function LegalDoc({
  doc,
}: {
  doc: "terms" | "privacy";
}) {
  const isTerms = doc === "terms";
  const sections = isTerms ? TERMS_SECTIONS : PRIVACY_SECTIONS;
  const activeCls =
    "border-[1.5px] border-brand bg-brand/[0.06] text-brand";
  const idleCls =
    "border-[1.5px] border-line-input bg-white text-slate2 hover:border-brand hover:text-brand";

  return (
    <section className="px-6 pb-[clamp(56px,7vw,90px)] pt-[clamp(48px,6vw,72px)]">
      <div className="mx-auto max-w-[760px]">
        <div className="mb-9 flex gap-2.5">
          <Link
            href="/terms"
            className={`rounded-full px-6 py-2.5 font-display text-sm font-semibold transition-all ${isTerms ? activeCls : idleCls}`}
          >
            Terms of Use
          </Link>
          <Link
            href="/privacy"
            className={`rounded-full px-6 py-2.5 font-display text-sm font-semibold transition-all ${!isTerms ? activeCls : idleCls}`}
          >
            Privacy Policy
          </Link>
        </div>
        <div className="mb-8 rounded-xl border border-dashed border-orange bg-creamdeep px-[18px] py-3.5 text-[13.5px] font-semibold text-orange-dark">
          Template layout with placeholder text — have your counsel provide the
          real terms before launch.
        </div>
        <h1 className="mb-1.5 font-display text-[clamp(28px,3.4vw,40px)] font-bold tracking-[-0.01em] text-navy">
          {isTerms ? "Terms of Use" : "Privacy Policy"}
        </h1>
        <div className="mb-9 text-[13.5px] text-muted">
          Last updated: July 1, 2026
        </div>
        {sections.map((ds, i) => (
          <div key={ds.title} className="mb-[30px]">
            <h2 className="mb-2.5 font-display text-[19px] font-bold text-navy">
              {i + 1}. {ds.title}
            </h2>
            <p className="text-[15px] leading-[1.75] text-slate2">{ds.body}</p>
          </div>
        ))}
        <div className="border-t border-line-soft pt-6 text-sm text-muted">
          Questions about this document? Contact{" "}
          <a
            href="mailto:legal@orderflow.io"
            className="font-bold text-brand hover:text-teal"
          >
            legal@orderflow.io
          </a>
          .
        </div>
      </div>
    </section>
  );
}
