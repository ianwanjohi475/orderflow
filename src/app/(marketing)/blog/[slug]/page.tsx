import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blob } from "@/components/marketing/blob";
import { ImageSlot } from "@/components/marketing/image-slot";
import { CATEGORIES, getPost, POSTS, relatedPosts } from "@/lib/blog";

interface Props {
  params: { slug: string };
}

export function generateStaticParams(): Array<{ slug: string }> {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const cat = CATEGORIES[post.category];
  const related = relatedPosts(post.slug);

  return (
    <article className="px-6 pt-[clamp(40px,5vw,64px)]">
      <div className="mx-auto max-w-[1060px]">
        {/* Header */}
        <div className="mx-auto max-w-[720px] text-center">
          <span
            className="mb-[18px] inline-block rounded-full px-3.5 py-[5px] text-xs font-bold tracking-[0.05em]"
            style={{ background: cat.chipBg, color: cat.chipColor }}
          >
            {cat.label}
          </span>
          <h1 className="mb-[18px] font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.2] tracking-[-0.02em] text-navy [text-wrap:pretty]">
            {post.title}
          </h1>
          <div className="mb-8 inline-flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-bold text-white"
              style={{ background: post.avatarBg }}
            >
              {post.initials}
            </span>
            <span className="text-left text-sm text-muted">
              <b className="text-navy">{post.author}</b>, {post.authorRole}
              <br />
              {post.date} · {post.readMinutes} min read
            </span>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative mb-11 h-[clamp(240px,34vw,420px)] overflow-hidden rounded-[20px] bg-mist">
          <ImageSlot placeholder={post.imgHint} className="absolute inset-0" />
        </div>

        <div className="flex items-start gap-14">
          {/* TOC */}
          <nav className="sticky top-[100px] hidden w-[220px] shrink-0 flex-col gap-3 border-l-[3px] border-line pl-[18px] min-[1001px]:flex">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-faint">
              In this article
            </span>
            {post.sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-[13.5px] font-medium leading-[1.4] text-slate2 hover:text-brand"
              >
                {s.heading}
              </a>
            ))}
          </nav>

          {/* Body */}
          <div className="mx-auto max-w-[720px] flex-1 text-[16.5px] leading-[1.75] text-ink">
            <p className="mb-6 text-[18.5px] leading-[1.65] text-navy">
              {post.lede}
            </p>
            {post.sections.map((s, si) => (
              <div key={s.id}>
                <h2
                  id={s.id}
                  className="mb-3.5 mt-9 scroll-mt-[100px] font-display text-2xl font-bold text-navy"
                >
                  {s.heading}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className="mb-[22px]">
                    {p}
                  </p>
                ))}

                {/* Cost bars after the "where the money goes" section */}
                {si === 1 && post.costBars && (
                  <div className="mb-[22px] flex flex-col gap-2.5">
                    {post.costBars.map((cb) => (
                      <div key={cb.label}>
                        <div className="mb-1 flex justify-between text-[13.5px]">
                          <span className="font-semibold text-navy">
                            {cb.label}
                          </span>
                          <span className="text-muted">{cb.amount}</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-line-row">
                          <div
                            className="h-2.5 rounded-full"
                            style={{ width: cb.w, background: cb.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Sample-data disclaimer after the first section of the featured post */}
                {si === 0 && post.featured && (
                  <div className="mb-[22px] rounded-[14px] border-l-4 border-teal bg-cloud px-7 py-6">
                    <div className="mb-1.5 font-display text-[15px] font-bold text-navy">
                      Sample data disclaimer
                    </div>
                    <div className="text-[14.5px] text-slate2">
                      Figures in this article are illustrative placeholders —
                      replace with your published research before launch.
                    </div>
                  </div>
                )}

                {/* Inline CTA before the last section */}
                {si === post.sections.length - 2 && (
                  <div className="relative my-[34px] overflow-hidden rounded-[18px] bg-navy px-8 py-[30px]">
                    <Blob
                      shape={0}
                      className="-top-[50px] right-[-60px] h-[190px] w-[190px] bg-teal opacity-80"
                    />
                    <div className="relative max-w-[400px]">
                      <div className="mb-2 font-display text-xl font-bold text-white">
                        What&apos;s your error rate costing?
                      </div>
                      <div className="mb-[18px] text-sm text-navysub">
                        Run three of your own POs through OrderFlow and compare.
                      </div>
                      <Link
                        href="/contact"
                        className="inline-block rounded-full border-2 border-orange px-6 py-2.5 font-display text-sm font-semibold text-orange transition-all hover:bg-orange hover:text-white"
                      >
                        Book a demo
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="pb-12" />
          </div>
        </div>
      </div>

      {/* Related */}
      <div className="mx-auto max-w-[1060px] border-t border-line-soft pb-[clamp(56px,7vw,80px)] pt-11">
        <h3 className="mb-6 font-display text-[22px] font-bold text-navy">
          Keep reading
        </h3>
        <div className="grid gap-[22px] [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
          {related.map((r) => {
            const rc = CATEGORIES[r.category];
            return (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[22px] text-inherit shadow-[0_6px_18px_rgba(18,40,75,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(18,40,75,0.11)]"
              >
                <span
                  className="self-start rounded-full px-[11px] py-1 text-[11px] font-bold tracking-[0.05em]"
                  style={{ background: rc.chipBg, color: rc.chipColor }}
                >
                  {rc.label}
                </span>
                <span className="font-display text-base font-bold leading-[1.35] text-navy">
                  {r.title}
                </span>
                <span className="text-[12.5px] text-muted">
                  {r.author} · {r.date}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </article>
  );
}
