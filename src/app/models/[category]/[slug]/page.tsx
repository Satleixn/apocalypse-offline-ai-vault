import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Cpu,
  ExternalLink,
  Folder,
  HardDrive,
  Layers,
  Lock,
} from "lucide-react";
import {
  CATEGORY_META,
  VRAM_TIER_META,
  getAllModels,
  getModelBySlug,
} from "@/lib/vault";
import { MarkdownView } from "@/components/markdown/MarkdownView";
import { ModelSourceCopy } from "@/components/hub/ModelSourceCopy";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Normalizes the leading H1 to "离线部署指南" / "离线部署说明" and strips
 * redundant `officialUrl` entries from the opening blockquote for web display,
 * while leaving source markdown files untouched for GitHub readers.
 */
function prepareModelBodyForWeb(body: string, officialUrl: string): string {
  const normalizedHeading = body.replace(
    /^#\s+.*?(离线部署(?:指南|说明))\s*(?:\r?\n)+/,
    "# $1\n\n"
  );

  if (!officialUrl) return normalizedHeading.trimStart();

  const match = normalizedHeading.match(
    /^(# 离线部署(?:指南|说明)\s*\r?\n+)((?:>[^\r\n]*(?:\r?\n|$))+)/
  );
  if (!match) return normalizedHeading;

  const [, headingPrefix, quoteBlock] = match;
  const restBody = normalizedHeading.slice(match[0].length);
  const escapedUrl = escapeRegExp(officialUrl);
  const bulletUrlRe = new RegExp(
    `^>\\s*-\\s+.*(?:\\]\\(${escapedUrl}\\)|${escapedUrl}(?=$|\\s))`
  );
  const singleSourceRe = new RegExp(
    `^>\\s*\\*\\*官方下载源\\*\\*\\s*[：:]\\s*(?:\\[[^\\]]*\\]\\(${escapedUrl}\\)|${escapedUrl})\\s*(.*)$`
  );
  const bulletHeaderRe = /^>\s*\*\*官方下载源\*\*\s*[：:]\s*$/;

  const lines = quoteBlock.trimEnd().split(/\r?\n/);
  const cleanedLines: string[] = [];
  let hasBulletHeader = false;

  for (const rawLine of lines) {
    if (bulletUrlRe.test(rawLine)) {
      continue;
    }

    const singleMatch = rawLine.match(singleSourceRe);
    if (singleMatch) {
      const trailing = singleMatch[1].trim();
      if (!trailing) continue;
      const unwrapped = trailing.replace(/^（([\s\S]+)）$/, "$1").trim();
      cleanedLines.push(`> ${unwrapped}`);
      continue;
    }

    if (bulletHeaderRe.test(rawLine)) {
      hasBulletHeader = true;
    }
    cleanedLines.push(rawLine);
  }

  const finalLines: string[] = [];
  for (let i = 0; i < cleanedLines.length; i++) {
    const line = cleanedLines[i];
    if (hasBulletHeader && bulletHeaderRe.test(line)) {
      const hasRemainingBullets = cleanedLines
        .slice(i + 1)
        .some((l) => /^>\s*-\s+/.test(l));
      if (!hasRemainingBullets) continue;
      finalLines.push("> **配套及关联官方源**：");
      continue;
    }
    finalLines.push(line);
  }

  const trimmedRest = restBody.replace(/^(?:\r?\n)+/, "");
  if (finalLines.length === 0) {
    return `${headingPrefix}${trimmedRest}`;
  }
  return `${headingPrefix}${finalLines.join("\n")}\n\n${trimmedRest}`;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllModels().map((m) => ({
    category: m.category,
    slug: m.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const model = getModelBySlug(category, slug);
  if (!model) {
    return { title: "未找到模型 | Offline AI Vault" };
  }
  return {
    title: `${model.title} 离线部署指南 | Offline AI Vault`,
    description: model.summary,
  };
}

export default async function ModelDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const model = getModelBySlug(category, slug);
  if (!model) notFound();

  const catMeta = CATEGORY_META[model.category];
  const tierMeta = VRAM_TIER_META[model.vramTier];
  const peers = getAllModels()
    .filter((m) => m.category === model.category && m.slug !== model.slug)
    .slice(0, 5);

  return (
    <div>
      {/* Hugging Face repo-header fade from white to #f9fafb */}
      <div className="bg-gradient-to-b from-white to-[#f9fafb] border-b border-[#e5e7eb]">
        <div className="max-w-[1280px] mx-auto px-4 py-6 space-y-4">
          <div className="flex items-center gap-2 text-[13.5px] text-[#4a5565]">
            <Link
              href="/#models"
              className="inline-flex items-center gap-1 hover:text-black font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回 49 款模型总库</span>
            </Link>
            <span>/</span>
            <span>{catMeta.shortLabel}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-mono-repo text-[20px] sm:text-[24px] font-bold text-black break-all">
                  {model.repo}
                </h1>
                <span
                  className={`inline-flex items-center h-[22px] px-2.5 rounded-full text-[12px] font-semibold border ${catMeta.pillClass}`}
                >
                  {model.subcategory}
                </span>
                {model.offlineReady === "ready" ? (
                  <span className="inline-flex items-center h-[22px] px-2.5 rounded-full bg-[#d0fae5] text-[#007a55] text-[12px] font-semibold">
                    🟢 开箱断网即用
                  </span>
                ) : (
                  <span className="inline-flex items-center h-[22px] px-2.5 rounded-full bg-[#f3f4f6] text-[#364153] text-[12px] font-medium border border-[#e5e7eb]">
                    🟡 需离线运行环境
                  </span>
                )}
                {model.gated && (
                  <span className="inline-flex items-center gap-1 h-[22px] px-2.5 rounded-full bg-[#fff8e6] text-[#e17100] text-[12px] font-semibold border border-[#fdebc2]">
                    <Lock className="w-3 h-3" />
                    <span>Gated · 下载前需同意官方协议</span>
                  </span>
                )}
              </div>

              <p className="text-[15px] text-[#4a5565] max-w-3xl">
                {model.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={model.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 h-[36px] px-4 rounded-[8px] bg-black text-white text-[14px] font-semibold hover:bg-[#1e2939]"
              >
                <span>前往 Hugging Face 官方下载</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Tag Chips Row */}
          {model.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {model.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center h-[24px] px-2.5 rounded-[6px] bg-white border border-[#edeef1] text-[12px] font-mono-repo text-[#364153]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Two-Column Hugging Face Model Card Layout */}
      <div className="max-w-[1280px] mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Deployment Guide Body */}
        <article className="lg:col-span-8 min-w-0">
          <MarkdownView
            content={prepareModelBodyForWeb(model.body, model.officialUrl)}
            currentCategory={model.category}
          />
        </article>

        {/* Right Metadata & Companion Sidebar */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="rounded-[10px] border border-[#e5e7eb] bg-white p-4 space-y-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <h2 className="text-[14px] font-bold text-[#101828] pb-2 border-b border-[#f3f4f6]">
              离线归档与硬件速查
            </h2>

            <dl className="space-y-2.5 text-[13.5px]">
              <div className="flex items-start gap-2.5">
                <Folder className="w-4 h-4 text-[#6a7282] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-[12px] text-[#6a7282]">标准本地目录名</dt>
                  <dd className="font-mono-repo text-[13px] font-semibold text-[#101828] break-all">
                    {model.slug}/
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#6a7282] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-[12px] text-[#6a7282]">权重封装格式</dt>
                  <dd className="font-mono-repo text-[13px] text-[#101828]">
                    {model.format}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <HardDrive className="w-4 h-4 text-[#6a7282] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-[12px] text-[#6a7282]">参考归档体积</dt>
                  <dd className="font-mono-repo text-[13px] text-[#101828]">
                    {model.size}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Cpu className="w-4 h-4 text-[#6a7282] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-[12px] text-[#6a7282]">
                    推荐硬件门槛 ({tierMeta.badge})
                  </dt>
                  <dd className="text-[13px] font-medium text-[#101828]">
                    {model.vramLabel}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Compact Copyable Official Sources & Extra URLs */}
            <ModelSourceCopy
              repo={model.repo}
              officialUrl={model.officialUrl}
              extraUrls={model.extraUrls}
            />
          </div>

          {/* Related Models in Same Modality */}
          {peers.length > 0 && (
            <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f9fafb]/70 p-4 space-y-2.5">
              <h2 className="text-[13.5px] font-bold text-[#101828]">
                同领域其他收录模型
              </h2>
              <ul className="space-y-1.5">
                {peers.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/models/${p.category}/${p.slug}`}
                      className="block rounded-[7px] bg-white border border-[#edeef1] px-3 py-2 hover:border-[#99a1af]"
                    >
                      <div className="font-mono-repo text-[12.5px] font-semibold text-black truncate">
                        {p.repo}
                      </div>
                      <div className="text-[11.5px] text-[#6a7282] truncate">
                        {p.vramLabel}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
