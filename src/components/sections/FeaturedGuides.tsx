import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "@phosphor-icons/react/dist/ssr";
import { getBlogPosts, type BlogPostMeta } from "@/lib/blog";
import { SectionWrapper } from "../ui/SectionWrapper";

const FEATURED_SLUGS = [
  "cuanto-cuesta-desarrollar-software-a-medida-venezuela",
  "software-a-medida-vs-saas-empresas-venezuela",
  "reemplazar-excel-por-sistema-web-empresas-venezuela",
  "integracion-apis-crm-erp-whatsapp-venezuela",
];

export const FeaturedGuides = () => {
  const allPosts = getBlogPosts();

  const selected: BlogPostMeta[] = FEATURED_SLUGS
    .map((slug) => allPosts.find((post) => post.slug === slug))
    .filter((post): post is BlogPostMeta => Boolean(post));

  for (const post of allPosts) {
    if (selected.length >= 4) break;
    if (!selected.some((item) => item.slug === post.slug)) {
      selected.push(post);
    }
  }

  const posts = selected.slice(0, 4);

  return (
    <SectionWrapper size="default">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12 md:mb-16">
        <div className="flex flex-col gap-4 max-w-2xl">
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-text-tertiary">
            <BookOpen weight="duotone" className="w-4 h-4 text-accent" />
            GUÍAS TÉCNICAS · BLOG
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary text-balance">
            Recursos para decidir con criterio técnico.
          </h2>
        </div>

        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent transition-colors self-start md:self-auto"
        >
          Ver todos los artículos
          <ArrowRight weight="bold" className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="rounded-2xl bg-white/[0.02] border border-white/10 hover:border-accent/30 p-6 md:p-8 transition-colors flex flex-col justify-between gap-6 group"
          >
            <div className="flex flex-col gap-4">
              {post.tags?.[0] && (
                <span className="self-start rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-text-tertiary">
                  {post.tags[0]}
                </span>
              )}
              <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary tracking-tight">
                {post.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
                {post.description}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 text-sm font-semibold text-text-primary group-hover:text-accent transition-colors">
              Leer guía
              <ArrowRight weight="bold" className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
};
