import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText } from "lucide-react";
import { getAllDocs, getDocBySlug } from "@/lib/vault";
import { MarkdownView } from "@/components/markdown/MarkdownView";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllDocs().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) {
    return { title: "未找到文档 | Offline AI Vault" };
  }
  return {
    title: `${doc.title} | Offline AI Vault`,
    description: doc.description,
  };
}

export default async function DocDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const allDocs = getAllDocs();

  return (
    <div>
      <div className="bg-gradient-to-b from-white to-[#f9fafb] border-b border-[#e5e7eb]">
        <div className="max-w-[1280px] mx-auto px-4 py-6 space-y-4">
          <Link
            href="/#models"
            className="inline-flex items-center gap-1 text-[13.5px] text-[#4a5565] hover:text-black font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回模型总库</span>
          </Link>

          <div className="space-y-1.5">
            <h1 className="text-[24px] sm:text-[28px] font-bold text-black tracking-tight">
              {doc.title}
            </h1>
            <p className="text-[15px] text-[#4a5565] max-w-3xl">
              {doc.description}
            </p>
          </div>

          {/* Horizontal Doc Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {allDocs.map((d) => {
              const active = d.slug === doc.slug;
              return (
                <Link
                  key={d.slug}
                  href={`/docs/${d.slug}`}
                  className={`pressable inline-flex items-center gap-1.5 h-[32px] px-3 rounded-[8px] text-[13px] font-medium border ${
                    active
                      ? "bg-black text-white border-black"
                      : "bg-white text-[#364153] border-[#e5e7eb] hover:border-[#99a1af]"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{d.title.split("（")[0].split("(")[0].trim()}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-[960px] mx-auto px-4 py-8">
        <MarkdownView content={doc.body} />
      </div>
    </div>
  );
}
