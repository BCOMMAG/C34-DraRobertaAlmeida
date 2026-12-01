import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/data/blog";
import { Clock, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Orientações de Saúde Bucal",
  description:
    "Artigos educativos e orientações sobre Implantes Dentários, Invisalign, Extração de Siso e Limpeza Preventiva no Capão Raso, Curitiba.",
};

export default function BlogPage() {
  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block text-xs uppercase tracking-widest text-[#173B38] dark:text-[#6BA89E] font-body font-semibold mb-2">
            • Orientações &amp; Saúde Bucal
          </span>
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-[#0D1622] sm:text-5xl dark:text-[#EBF2F0]">
            Blog &amp; Saúde Bucal
          </h1>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base text-[#475866] sm:text-lg dark:text-[#B2C3CC]">
            Conteúdos claros para tirar suas dúvidas sobre tratamentos odontológicos e prevenção no dia a dia.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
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
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#0D1622]/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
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

                <h2 className="mt-3 font-heading text-lg font-semibold text-[#0D1622] group-hover:text-[#173B38] dark:text-[#EBF2F0] dark:group-hover:text-[#6BA89E]">
                  {post.title}
                </h2>

                <p className="mt-2 font-body text-xs leading-relaxed text-[#475866] line-clamp-3 dark:text-[#B2C3CC]">
                  {post.subtitle}
                </p>

                <div className="mt-auto pt-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173B38] group-hover:text-[#6BA89E] dark:text-[#6BA89E]"
                  >
                    <span>Ler artigo na íntegra</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
