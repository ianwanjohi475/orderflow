import type { Metadata } from "next";
import Link from "next/link";
import { ImageSlot } from "@/components/marketing/image-slot";
import { CATEGORIES, POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "The order desk blog — operations, AI extraction, and ERP notes from the OrderFlow team.",
};

export default function BlogPage() {
  const featured = POSTS.find((p) => p.featured) ?? POSTS[0];
  const rest = POSTS.filter((p) => p.slug !== featured.slug);
  const featCat = CATEGORIES[featured.category];

  return (
    <>
      {/* Featured post */}
      <section className="bg-gradient-to-b from-cream to-white px-6 pb-10 pt-[clamp(48px,6vw,80px)]">
        <div className="mx-auto max-w-site">
          <h1 className="mb-8 font-display text-[clamp(30px,3.6vw,44px)] font-bold tracking-[-0.02em] text-navy">
            The order desk blog
          </h1>
          <Link
            href={`/blog/${featured.slug}`}
            className="flex flex-wrap overflow-hidden rounded-[20px] border border-line bg-white text-inherit shadow-cardLg transition-all hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(18,40,75,0.14)]"
          >
            <div className="relative min-h-[300px] min-w-[300px] flex-[1_1_420px] bg-mist">
              <ImageSlot
                placeholder="Featured image — warehouse team at a packing desk"
                className="absolute inset-0"
              />
            </div>
            <div className="flex min-w-[300px] flex-[1_1_380px] flex-col justify-center gap-3.5 p-[clamp(28px,4vw,48px)]">
              <span
                className="self-start rounded-full px-3.5 py-[5px] text-xs font-bold tracking-[0.05em]"
                style={{ background: featCat.chipBg, color: featCat.chipColor }}
              >
                {featCat.label}
              </span>
              <h2 className="font-display text-[clamp(22px,2.6vw,32px)] font-bold leading-[1.25] text-navy [text-wrap:pretty]">
                {featured.title}
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-slate2">
                {featured.excerpt}
              </p>
              <div className="mt-1.5 flex items-center gap-3">
                <span
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-[13px] font-bold"
                  style={{ background: "rgba(27,77,177,0.1)", color: "#1B4DB1" }}
                >
                  {featured.initials}
                </span>
                <span className="text-[13.5px] text-muted">
                  <b className="text-navy">{featured.author}</b> ·{" "}
                  {featured.date} · {featured.readMinutes} min read
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Post grid */}
      <section className="px-6 pb-[clamp(56px,7vw,90px)] pt-6">
        <div className="mx-auto max-w-site">
          <div className="grid gap-[26px] [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
            {rest.map((p) => {
              const cat = CATEGORIES[p.category];
              return (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-inherit shadow-[0_8px_24px_rgba(18,40,75,0.06)] transition-all hover:-translate-y-[5px] hover:shadow-cardHover"
                >
                  <div className="relative h-[180px] bg-mist">
                    <ImageSlot
                      placeholder={p.imgHint}
                      className="absolute inset-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 p-6">
                    <span
                      className="self-start rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.05em]"
                      style={{ background: cat.chipBg, color: cat.chipColor }}
                    >
                      {cat.label}
                    </span>
                    <h3 className="font-display text-lg font-bold leading-[1.3] text-navy [text-wrap:pretty]">
                      {p.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-slate2">
                      {p.excerpt}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2.5">
                      <span
                        className="flex h-[30px] w-[30px] items-center justify-center rounded-full text-[11px] font-bold text-white"
                        style={{ background: p.avatarBg }}
                      >
                        {p.initials}
                      </span>
                      <span className="text-[12.5px] text-muted">
                        <b className="text-navy">{p.author}</b> · {p.date}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          {/* Pagination (single page of content for now) */}
          <div className="mt-11 flex justify-center gap-2.5">
            <button
              className="h-10 w-10 rounded-full bg-brand font-bold text-white"
              aria-current="page"
            >
              1
            </button>
            <button
              disabled
              className="h-10 w-10 cursor-not-allowed rounded-full border-[1.5px] border-line-input bg-white text-slate2 opacity-50"
              aria-label="No more pages"
            >
              ›
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
