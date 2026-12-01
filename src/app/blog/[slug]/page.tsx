import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";
import { getWhatsAppLink } from "@/data/clinic";
import { ChevronRight, Clock, CheckCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import type { Metadata } from "next";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Artigo Não Encontrado" };
  }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.subtitle,
      images: [{ url: post.coverImage }],
    },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const whatsappMsg = getWhatsAppLink(
    `Olá! Li a orientação "${post.title}" no site da Dra. Roberta Almeida e gostaria de agendar uma avaliação.`
  );

  return (
    <div className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs font-medium text-[#6C7D8A] dark:text-[#8499A6]">
          <Link href="/" className="hover:text-[#173B38] dark:hover:text-[#6BA89E]">
            Início
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link href="/blog" className="hover:text-[#173B38] dark:hover:text-[#6BA89E]">
            Blog
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[#0D1622] font-semibold truncate dark:text-[#EBF2F0]">
            {post.category}
          </span>
        </nav>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#173B38] dark:text-[#6BA89E]">
              {post.category}
            </span>
            <span className="text-xs text-[#6C7D8A] dark:text-[#8499A6]">•</span>
            <span className="text-xs text-[#6C7D8A] dark:text-[#8499A6]">
              {post.date}
            </span>
            <span className="text-xs text-[#6C7D8A] dark:text-[#8499A6]">•</span>
            <span className="flex items-center gap-1 text-xs text-[#6C7D8A] dark:text-[#8499A6]">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-[#0D1622] sm:text-4xl lg:text-5xl dark:text-[#EBF2F0]">
            {post.title}
          </h1>

          <p className="mt-4 font-body text-lg text-[#475866] leading-relaxed dark:text-[#B2C3CC]">
            {post.subtitle}
          </p>

          <div className="mt-6 flex items-center justify-between border-y border-[#DCE5E3] py-4 dark:border-[#6BA89E]/20">
            <div className="flex items-center gap-2 text-xs font-medium text-[#475866] dark:text-[#B2C3CC]">
              <CheckCircle className="h-4 w-4 text-[#6BA89E]" />
              <span>Orientação clínica — Consultório Dra. Roberta Almeida (Capão Raso, Curitiba)</span>
            </div>
          </div>
        </header>

        <div className="my-8 relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#DCE5E3] shadow-xl dark:border-[#6BA89E]/25">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 850px"
          />
        </div>

        <article className="mt-8 space-y-5 font-body text-base leading-relaxed text-[#475866] dark:text-[#B2C3CC]">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </article>

        <div className="mt-14 rounded-3xl border border-[#DCE5E3] bg-[#FFFFFF] p-8 shadow-sm sm:p-10 dark:border-[#6BA89E]/25 dark:bg-[#162333]">
          <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="font-heading text-xl font-semibold text-[#0D1622] sm:text-2xl dark:text-[#EBF2F0]">
                Ficou com alguma dúvida sobre o seu caso?
              </h3>
              <p className="mt-1 font-body text-xs text-[#475866] sm:text-sm dark:text-[#B2C3CC]">
                Agende uma avaliação tranquila no Capão Raso pelo WhatsApp (41) 98863-7805.
              </p>
            </div>

            <a
              href={whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-accessible whitespace-nowrap px-7 py-3.5 text-sm font-semibold shadow-md"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#6BA89E] dark:text-[#0D1622]" />
              <span>Agendar Minha Consulta</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex justify-between border-t border-[#DCE5E3] pt-6 text-sm dark:border-[#6BA89E]/20">
          <Link
            href="/blog"
            className="font-bold text-[#173B38] hover:underline dark:text-[#6BA89E]"
          >
            ← Voltar para o Blog
          </Link>
          <Link
            href="/tratamentos"
            className="font-bold text-[#173B38] hover:underline dark:text-[#6BA89E]"
          >
            Ver Tratamentos →
          </Link>
        </div>
      </div>
    </div>
  );
}
