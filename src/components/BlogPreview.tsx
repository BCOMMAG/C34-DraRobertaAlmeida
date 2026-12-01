"use client";

import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/data/blog";
import { ArrowRight, Clock } from "lucide-react";
import { GeometricLines } from "@/components/ui/GeometricLines";

export function BlogPreview() {
  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="relative bg-[#F4F7F6] py-16 sm:py-24 transition-colors duration-300 dark:bg-[#0D1622] overflow-hidden">
      <GeometricLines variant="blog" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-block text-xs uppercase tracking-widest text-[#173B38] dark:text-[#6BA89E] font-body font-semibold mb-2">
              • Orientações &amp; Prevenção
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#0D1622] dark:text-[#EBF2F0] leading-tight">
              Blog &amp; Saúde Bucal
            </h2>
            <p className="mt-2 font-body text-sm sm:text-base text-[#475866] dark:text-[#B2C3CC]">
              Informação clara para ajudar você a cuidar do seu sorriso e perder o medo do dentista.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-body font-semibold text-[#173B38] hover:underline dark:text-[#6BA89E] shrink-0"
          >
            <span>Ver todos os {BLOG_POSTS.length} artigos</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5E3] bg-[#FFFFFF] shadow-xs transition-all duration-300 hover-lift hover:border-[#6BA89E] dark:border-[#6BA89E]/20 dark:bg-[#162333]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8EFEE] dark:bg-[#0D1622]">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0D1622]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-xs text-[#6C7D8A] dark:text-[#8499A6]">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-lg font-semibold text-[#0D1622] transition-colors group-hover:text-[#173B38] dark:text-[#EBF2F0] dark:group-hover:text-[#6BA89E]">
                  {post.title}
                </h3>

                <p className="mt-2 font-body text-xs leading-relaxed text-[#475866] line-clamp-2 dark:text-[#B2C3CC]">
                  {post.subtitle}
                </p>

                <div className="mt-auto pt-5">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173B38] group-hover:text-[#6BA89E] dark:text-[#6BA89E]"
                  >
                    <span>Ler artigo completo</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
