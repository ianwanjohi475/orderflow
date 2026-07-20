import Link from "next/link";
import { Blob } from "@/components/marketing/blob";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative flex min-h-[calc(100vh-76px)] items-center justify-center overflow-hidden bg-gradient-to-b from-cream to-white px-6 py-12">
          <div className="relative max-w-[560px] text-center">
            <div className="relative mx-auto mb-8 h-[220px] w-[240px]">
              <Blob
                shape={0}
                className="left-2.5 top-5 h-[150px] w-[150px] animate-blob bg-brand"
              />
              <Blob
                shape={1}
                className="bottom-1 right-1.5 h-[110px] w-[110px] bg-teal opacity-90 [animation:blobFloat_10s_ease-in-out_infinite_1s]"
              />
              <Blob
                shape={2}
                className="right-[52px] top-1.5 h-[62px] w-[62px] bg-orange [animation:blobFloat_7s_ease-in-out_infinite_0.4s]"
              />
              <span className="absolute inset-0 flex items-center justify-center font-display text-[88px] font-extrabold text-white [text-shadow:0_6px_24px_rgba(18,40,75,0.3)]">
                404
              </span>
            </div>
            <h1 className="mb-3 font-display text-[clamp(26px,3.2vw,36px)] font-bold tracking-[-0.01em] text-navy">
              This page slipped through the exception inbox.
            </h1>
            <p className="mb-[30px] text-base leading-relaxed text-slate2">
              The URL couldn&apos;t be matched against our catalog — and unlike
              your orders, we have no suggested alternatives.
            </p>
            <div className="flex flex-wrap justify-center gap-3.5">
              <Link
                href="/"
                className="rounded-full bg-brand px-[30px] py-3.5 font-display text-[15px] font-semibold text-white shadow-btnLg transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Back to home
              </Link>
              <Link
                href="/faq"
                className="rounded-full border-2 border-brand px-[30px] py-3 font-display text-[15px] font-semibold text-brand transition-all hover:bg-brand hover:text-white"
              >
                Visit support
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
