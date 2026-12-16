"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Copy, Terminal } from "lucide-react";
import { InteractiveGridPattern } from "@/components/magicui/InteractiveGrid";
import { NumberTicker } from "@/components/magicui/NumberTicker";

const OFFLINE_ENV_SNIPPET = `export HF_HUB_OFFLINE=1
export TRANSFORMERS_OFFLINE=1
export HF_DATASETS_OFFLINE=1`;

export function HeroCard({
  totalModels,
  readyCount,
}: {
  totalModels: number;
  readyCount: number;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(OFFLINE_ENV_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 pt-6 pb-8">
      {/* Hugging Face DESIGN.md Signature Night Hero Card (#0b0f19, 25px radius) */}
      <div className="relative overflow-hidden rounded-[25px] bg-[#0b0f19] border border-[#232730] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-white">
        <InteractiveGridPattern />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Title, Lead, Stats & Primary Pill Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#232730] border border-white/10 text-[12px] font-mono-repo text-[#e5e7eb]">
              <span className="w-2 h-2 rounded-full bg-[#5ee9b5]" />
              <span>AIR-GAPPED MODEL HUB · PURE OFFICIAL INDEX</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-[28px] sm:text-[36px] lg:text-[39px] font-bold leading-[1.18] tracking-tight text-white">
                末日离线 AI 模型索引与<span className="whitespace-nowrap">部署手册</span>
              </h1>
              <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-[#a9adb5] max-w-2xl">
                面向完全断网与本地私有化环境，精选{" "}
                <span className="text-white font-semibold">{totalModels} 款</span>{" "}
                全模态开源模型与 10 款离线推理工具。仅保留
                <span className="text-white font-semibold">唯一官方下载直链</span>
                与去繁就简的跨平台实操卡片，零模型文件托管。
              </p>
            </div>

            {/* 4 Compact Stat Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              <div className="rounded-[10px] bg-[#141a29]/90 border border-white/10 px-3.5 py-2.5">
                <div className="font-mono-repo text-[22px] font-bold text-white">
                  <NumberTicker value={totalModels} />
                </div>
                <div className="text-[12px] text-[#99a1af]">开源模型索引</div>
              </div>
              <div className="rounded-[10px] bg-[#141a29]/90 border border-white/10 px-3.5 py-2.5">
                <div className="font-mono-repo text-[22px] font-bold text-[#5ee9b5]">
                  <NumberTicker value={readyCount} />
                </div>
                <div className="text-[12px] text-[#99a1af]">🟢 零依赖即跑</div>
              </div>
              <div className="rounded-[10px] bg-[#141a29]/90 border border-white/10 px-3.5 py-2.5">
                <div className="font-mono-repo text-[22px] font-bold text-[#ffd230]">
                  <NumberTicker value={100} suffix="%" />
                </div>
                <div className="text-[12px] text-[#99a1af]">官方源头直链</div>
              </div>
              <div className="rounded-[10px] bg-[#141a29]/90 border border-white/10 px-3.5 py-2.5">
                <div className="font-mono-repo text-[22px] font-bold text-[#fda5d5]">
                  0 B
                </div>
                <div className="text-[12px] text-[#99a1af]">权重托管 (纯指南)</div>
              </div>
            </div>

            {/* Pill Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#models"
                className="pressable inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-white text-[#0b0f19] text-[15px] font-semibold hover:bg-[#f3f4f6]"
              >
                <span>检索全部 {totalModels} 款模型</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <Link
                href="/docs/ai-tools"
                className="pressable inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-[#0b0f19] text-white text-[15px] font-medium border border-[#4a5565] hover:border-white/60 shadow-lg"
              >
                <span>10 款离线引擎工具箱</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/docs/extra-model-paths"
                className="pressable inline-flex items-center gap-1.5 h-[42px] px-4 rounded-full text-[13.5px] font-mono-repo text-[#e5e7eb] hover:text-white underline underline-offset-4"
              >
                <span>ComfyUI 零拷贝配置</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Crisp White Hub & Offline Env Card Mock */}
          <div className="lg:col-span-5">
            <div className="rounded-[14px] bg-white text-[#101828] border border-[#e5e7eb] shadow-xl overflow-hidden">
              <div className="px-4 py-2.5 bg-[#f9fafb] border-b border-[#e5e7eb] flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12.5px] font-mono-repo font-semibold text-[#364153]">
                  <Terminal className="w-3.5 h-3.5 text-[#101828]" />
                  <span>断网防报错必设环境变量</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="复制断网环境变量"
                  className="pressable btn-hf-secondary inline-flex items-center gap-1.5 h-[26px] px-2.5 rounded-[6px] text-[12px] font-medium cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#007a55]" />
                      <span className="text-[#007a55]">已复制</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>复制命令</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="px-4 py-3.5 bg-[#101828] text-[#e5e7eb] font-mono-repo text-[12.5px] leading-relaxed overflow-x-auto">
                <code>{OFFLINE_ENV_SNIPPET}</code>
              </pre>

              <div className="p-3.5 space-y-2 bg-white">
                <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#6a7282] px-1">
                  主力高频推荐卡片
                </div>
                <Link
                  href="/models/llm/Qwen4-35B-A3B-Uncensored-GGUF"
                  className="repo-card-hover flex items-center justify-between gap-2 rounded-[8px] border border-[#edeef1] px-3 py-2"
                >
                  <div className="min-w-0">
                    <div className="font-mono-repo text-[13px] font-semibold text-black truncate">
                      OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF
                    </div>
                    <div className="text-[12px] text-[#6a7282] truncate">
                      16–24GB 单卡主力 · 20B n-gram 按需读盘 + 视觉 + MTP
                    </div>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#d0fae5] text-[#007a55] font-mono-repo text-[11px] font-semibold">
                    🟢 即用
                  </span>
                </Link>

                <Link
                  href="/models/image-video/Wan2.2-ComfyUI"
                  className="repo-card-hover flex items-center justify-between gap-2 rounded-[8px] border border-[#edeef1] px-3 py-2"
                >
                  <div className="min-w-0">
                    <div className="font-mono-repo text-[13px] font-semibold text-black truncate">
                      Comfy-Org/Wan-2.2
                    </div>
                    <div className="text-[12px] text-[#6a7282] truncate">
                      5B 轻量 + 14B 高低噪双专家 · 4 步加速 LoRA
                    </div>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#d0fae5] text-[#007a55] font-mono-repo text-[11px] font-semibold">
                    🟢 即用
                  </span>
                </Link>

                <Link
                  href="/models/audio-music/whisper-large-v3-turbo"
                  className="repo-card-hover flex items-center justify-between gap-2 rounded-[8px] border border-[#edeef1] px-3 py-2"
                >
                  <div className="min-w-0">
                    <div className="font-mono-repo text-[13px] font-semibold text-black truncate">
                      openai/whisper-large-v3-turbo
                    </div>
                    <div className="text-[12px] text-[#6a7282] truncate">
                      附 ggml 单文件 · whisper.cpp 零 Python 秒出 SRT 字幕
                    </div>
                  </div>
                  <span className="shrink-0 px-2 py-0.5 rounded-full bg-[#d0fae5] text-[#007a55] font-mono-repo text-[11px] font-semibold">
                    🟢 即用
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
