"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Cpu,
  ExternalLink,
  Filter,
  Lock,
  RotateCcw,
  Search,
  Wrench,
} from "lucide-react";
import type {
  ModelCategory,
  OfflineReadyLevel,
  VaultModel,
  VramTier,
} from "@/lib/vault-meta";
import { CATEGORY_META, VRAM_TIER_META } from "@/lib/vault-meta";

interface ModelExplorerProps {
  models: VaultModel[];
}

export function ModelExplorer({ models }: ModelExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ModelCategory | "all">("all");
  const [vramTier, setVramTier] = useState<VramTier | "all">("all");
  const [readyFilter, setReadyFilter] = useState<OfflineReadyLevel | "all">("all");
  const [hideGated, setHideGated] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Instant 0ms keyboard shortcut (Ctrl+K / Cmd+K or '/') per Emil Kowalski framework
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = { all: models.length };
    for (const m of models) {
      map[m.category] = (map[m.category] || 0) + 1;
    }
    return map;
  }, [models]);

  const countsByTier = useMemo(() => {
    const map: Record<string, number> = { all: models.length };
    for (const m of models) {
      map[m.vramTier] = (map[m.vramTier] || 0) + 1;
    }
    return map;
  }, [models]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return models.filter((m) => {
      if (category !== "all" && m.category !== category) return false;
      if (vramTier !== "all" && m.vramTier !== vramTier) return false;
      if (readyFilter !== "all" && m.offlineReady !== readyFilter) return false;
      if (hideGated && m.gated) return false;
      if (!q) return true;
      const haystack = `${m.title} ${m.repo} ${m.subcategory} ${m.summary} ${m.format} ${m.vramLabel} ${m.tags.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [models, query, category, vramTier, readyFilter, hideGated]);

  const hasActiveFilters =
    query.trim() !== "" ||
    category !== "all" ||
    vramTier !== "all" ||
    readyFilter !== "all" ||
    hideGated;

  const resetAll = () => {
    setQuery("");
    setCategory("all");
    setVramTier("all");
    setReadyFilter("all");
    setHideGated(false);
  };

  return (
    <div className="space-y-10">
      {/* Blueprint Hardware Quick-Pick Matrix (Hugging Face pricing/storage blueprint grid style) */}
      <section aria-label="按硬件配置速选" className="max-w-[1280px] mx-auto px-4">
        <div className="rounded-[12px] border border-[#edeef1] bg-blueprint-grid p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#f6f2ff] text-[#7f22fe] text-[13px] font-semibold">
                Hardware Tiers
              </span>
              <h2 className="text-[18px] sm:text-[20px] font-bold text-[#101828]">
                按你的电脑显存 / 内存 1 秒筛出可用模型
              </h2>
            </div>
            {vramTier !== "all" && (
              <button
                type="button"
                onClick={() => setVramTier("all")}
                className="pressable self-start sm:self-auto inline-flex items-center gap-1 text-[13px] text-[#155dfc] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>取消硬件档位筛选</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(Object.keys(VRAM_TIER_META) as VramTier[]).map((tier) => {
              const meta = VRAM_TIER_META[tier];
              const active = vramTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => {
                    setVramTier(active ? "all" : tier);
                  }}
                  aria-pressed={active}
                  className={`pressable text-left rounded-[10px] p-4 border cursor-pointer ${
                    active
                      ? "bg-[#101828] text-white border-[#101828] shadow-sm"
                      : "bg-white text-[#101828] border-[#e5e7eb] hover:border-[#99a1af]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`inline-flex items-center gap-1 font-mono-repo text-[12px] font-semibold px-2 py-0.5 rounded-[5px] ${
                        active
                          ? "bg-white/15 text-[#5ee9b5]"
                          : "bg-[#f3f4f6] text-[#364153]"
                      }`}
                    >
                      <Cpu className="w-3.5 h-3.5" />
                      {meta.badge}
                    </span>
                    <span
                      className={`font-mono-repo text-[13px] font-bold ${
                        active ? "text-white" : "text-[#101828]"
                      }`}
                    >
                      {countsByTier[tier] || 0} 款
                    </span>
                  </div>
                  <div className="font-bold text-[15.5px] leading-snug">
                    {meta.label}
                  </div>
                  <div
                    className={`text-[12.5px] mt-1 leading-relaxed ${
                      active ? "text-[#d1d5dc]" : "text-[#6a7282]"
                    }`}
                  >
                    {meta.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hugging Face /models Signature Two-Column Hub */}
      <section id="models" className="max-w-[1280px] mx-auto px-4 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Filter Sidebar (3 columns on desktop) */}
          <aside
            aria-label="模型筛选器"
            className="lg:col-span-3 rounded-[10px] border border-[#e5e7eb] bg-[#f9fafb]/70 p-4 space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[14px] font-bold text-[#101828]">
                <Filter className="w-4 h-4 text-[#4a5565]" />
                <span>分类与离线状态筛选</span>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="pressable text-[12.5px] text-[#155dfc] hover:underline cursor-pointer"
                >
                  重置
                </button>
              )}
            </div>

            {/* Category Chips */}
            <div className="space-y-2">
              <div className="text-[12px] font-semibold text-[#6a7282] uppercase tracking-wider">
                任务模态 (Modality)
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategory("all")}
                  className={`pressable h-[28px] px-2.5 rounded-[8px] text-[13px] font-medium border cursor-pointer ${
                    category === "all"
                      ? "bg-black text-white border-black"
                      : "bg-white text-[#364153] border-[#edeef1] hover:border-[#d1d5db]"
                  }`}
                >
                  全部 ({countsByCategory.all})
                </button>
                {(Object.keys(CATEGORY_META) as ModelCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(category === cat ? "all" : cat)}
                    className={`pressable h-[28px] px-2.5 rounded-[8px] text-[13px] font-medium border cursor-pointer ${
                      category === cat
                        ? "bg-black text-white border-black"
                        : "bg-white text-[#364153] border-[#edeef1] hover:border-[#d1d5db]"
                    }`}
                  >
                    {CATEGORY_META[cat].shortLabel} ({countsByCategory[cat] || 0})
                  </button>
                ))}
              </div>
            </div>

            {/* Offline Readiness Chips */}
            <div className="space-y-2">
              <div className="text-[12px] font-semibold text-[#6a7282] uppercase tracking-wider">
                断网就绪度 (Air-Gapped)
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setReadyFilter(readyFilter === "ready" ? "all" : "ready")
                  }
                  className={`pressable h-[30px] px-2.5 rounded-[8px] text-[13px] font-medium border text-left flex items-center justify-between cursor-pointer ${
                    readyFilter === "ready"
                      ? "bg-black text-white border-black"
                      : "bg-white text-[#364153] border-[#edeef1] hover:border-[#d1d5db]"
                  }`}
                >
                  <span>🟢 开箱断网即用 (独立引擎)</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setReadyFilter(readyFilter === "env" ? "all" : "env")
                  }
                  className={`pressable h-[30px] px-2.5 rounded-[8px] text-[13px] font-medium border text-left flex items-center justify-between cursor-pointer ${
                    readyFilter === "env"
                      ? "bg-black text-white border-black"
                      : "bg-white text-[#364153] border-[#edeef1] hover:border-[#d1d5db]"
                  }`}
                >
                  <span>🟡 需预备离线 Python/容器</span>
                </button>
              </div>
            </div>

            {/* License Gate Toggle */}
            <div className="space-y-2">
              <div className="text-[12px] font-semibold text-[#6a7282] uppercase tracking-wider">
                官方下载门禁
              </div>
              <button
                type="button"
                onClick={() => setHideGated(!hideGated)}
                aria-pressed={hideGated}
                className={`pressable w-full h-[30px] px-2.5 rounded-[8px] text-[13px] font-medium border text-left flex items-center justify-between cursor-pointer ${
                  hideGated
                    ? "bg-black text-white border-black"
                    : "bg-white text-[#364153] border-[#edeef1] hover:border-[#d1d5db]"
                }`}
              >
                <span>仅看免登录直下模型</span>
                <span className="font-mono-repo text-[11px] opacity-80">
                  {hideGated ? "ON" : "OFF"}
                </span>
              </button>
            </div>

            {/* Companion Guides Quick Links */}
            <div className="pt-3 border-t border-[#e5e7eb] space-y-2">
              <div className="text-[12px] font-semibold text-[#6a7282] uppercase tracking-wider flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" />
                <span>配套工程手册</span>
              </div>
              <div className="space-y-1.5 text-[13px]">
                <Link
                  href="/docs/ai-tools"
                  className="block px-2.5 py-1.5 rounded-[7px] bg-white border border-[#edeef1] text-[#101828] hover:border-[#99a1af] font-medium"
                >
                  1. 离线运行工具箱清单 →
                </Link>
                <Link
                  href="/docs/quantization-guide"
                  className="block px-2.5 py-1.5 rounded-[7px] bg-white border border-[#edeef1] text-[#101828] hover:border-[#99a1af] font-medium"
                >
                  2. 通用离线自量化实战 →
                </Link>
                <Link
                  href="/docs/offline-infra-kit"
                  className="block px-2.5 py-1.5 rounded-[7px] bg-white border border-[#edeef1] text-[#101828] hover:border-[#99a1af] font-medium"
                >
                  3. 裸机断网基建准备清单 →
                </Link>
                <Link
                  href="/docs/extra-model-paths"
                  className="block px-2.5 py-1.5 rounded-[7px] bg-white border border-[#edeef1] text-[#101828] hover:border-[#99a1af] font-mono-repo text-[12px]"
                >
                  4. extra_model_paths.yaml →
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Model List Column (9 columns on desktop) */}
          <div className="lg:col-span-9 space-y-3.5">
            {/* Search & Count Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#99a1af] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="按模型名称、仓库 ID、格式或功能搜索"
                  placeholder="搜索模型名、Hugging Face 仓库 ID、GGUF / FP8 / TTS / OCR..."
                  className="w-full h-[38px] pl-9 pr-20 rounded-[8px] bg-white border border-[#e5e7eb] text-[14px] text-black placeholder:text-[#99a1af] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] focus:outline-none focus:border-black"
                />
                <kbd className="hidden sm:inline-flex items-center h-[20px] px-1.5 rounded-[4px] bg-[#f3f4f6] text-[#6a7282] font-mono-repo text-[11px] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  Ctrl K
                </kbd>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 text-[13.5px] text-[#4a5565] shrink-0">
                <span>
                  共展示{" "}
                  <strong className="font-mono-repo text-black font-bold">
                    {filtered.length}
                  </strong>{" "}
                  / {models.length} 款模型
                </span>
              </div>
            </div>

            {/* Empty State */}
            {filtered.length === 0 ? (
              <div
                role="status"
                className="rounded-[12px] border border-[#e5e7eb] bg-[#f9fafb] py-14 px-6 text-center space-y-3"
              >
                <div className="text-[16px] font-semibold text-[#101828]">
                  没有匹配当前筛选条件的模型
                </div>
                <p className="text-[13.5px] text-[#6a7282] max-w-md mx-auto">
                  试试放宽硬件显存档位、切换任务模态或清空搜索关键词。
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="pressable inline-flex items-center gap-1.5 h-[34px] px-4 rounded-[8px] bg-black text-white text-[13.5px] font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>清空所有筛选条件</span>
                </button>
              </div>
            ) : (
              /* Dense Hugging Face Repo Cards List */
              <ul role="list" className="space-y-2.5">
                {filtered.map((m) => {
                  const catMeta = CATEGORY_META[m.category];
                  return (
                    <li
                      key={`${m.category}-${m.slug}`}
                      className="repo-card-hover rounded-[8px] bg-white border border-[#e5e7eb] p-3.5 sm:px-4 sm:py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="min-w-0 flex-1 space-y-1.5">
                          {/* Row 1: IBM Plex Mono Repo Name + Pills */}
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={`/models/${m.category}/${m.slug}`}
                              className="font-mono-repo text-[15px] font-semibold text-black hover:text-[#155dfc] break-all"
                            >
                              {m.repo}
                            </Link>

                            <span
                              className={`inline-flex items-center h-[20px] px-2 rounded-full text-[11.5px] font-semibold border ${catMeta.pillClass}`}
                            >
                              {catMeta.shortLabel}
                            </span>

                            {m.offlineReady === "ready" ? (
                              <span className="inline-flex items-center h-[20px] px-2 rounded-full bg-[#d0fae5] text-[#007a55] text-[11.5px] font-semibold">
                                🟢 开箱即用
                              </span>
                            ) : (
                              <span className="inline-flex items-center h-[20px] px-2 rounded-full bg-[#f3f4f6] text-[#4a5565] text-[11.5px] font-medium">
                                🟡 需离线环境
                              </span>
                            )}

                            {m.gated && (
                              <span className="inline-flex items-center gap-1 h-[20px] px-2 rounded-full bg-[#fff8e6] text-[#e17100] text-[11.5px] font-semibold border border-[#fdebc2]">
                                <Lock className="w-3 h-3" />
                                <span>Gated 需同意协议</span>
                              </span>
                            )}
                          </div>

                          {/* Row 2: Concise Chinese Summary */}
                          <p className="text-[13.5px] text-[#364153] leading-relaxed">
                            {m.summary}
                          </p>

                          {/* Row 3: Monospace Hardware & Format Specs */}
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[12px] text-[#6a7282] font-mono-repo">
                            <span className="text-[#101828] font-medium">
                              目录名: {m.slug}
                            </span>
                            <span>·</span>
                            <span>{m.format}</span>
                            <span>·</span>
                            <span>参考体积 {m.size}</span>
                            <span>·</span>
                            <span className="text-[#364153]">
                              硬件: {m.vramLabel}
                            </span>
                          </div>
                        </div>

                        {/* Right Action Buttons: Black Primary ("部署手册") + HF Secondary ("官方源 ↗") */}
                        <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-1 sm:pt-0">
                          <Link
                            href={`/models/${m.category}/${m.slug}`}
                            className="pressable inline-flex items-center justify-center gap-1.5 h-[30px] px-3 rounded-[8px] bg-black text-white text-[13px] font-semibold hover:bg-[#1e2939]"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>部署手册</span>
                          </Link>

                          <a
                            href={m.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pressable btn-hf-secondary inline-flex items-center justify-center gap-1 h-[30px] px-2.5 rounded-[8px] text-[12.5px] font-medium hover:border-[#99a1af]"
                          >
                            <span>官方仓库</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
