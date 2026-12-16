export type ModelCategory = "llm" | "image-video" | "rag-ocr" | "audio-music";
export type VramTier = "8gb" | "16-24gb" | "64-128gb" | "256gb+";
export type OfflineReadyLevel = "ready" | "env";

export interface VaultModel {
  slug: string;
  title: string;
  repo: string;
  officialUrl: string;
  extraUrls: string[];
  category: ModelCategory;
  subcategory: string;
  format: string;
  size: string;
  vramTier: VramTier;
  vramLabel: string;
  offlineReady: OfflineReadyLevel;
  gated: boolean;
  summary: string;
  tags: string[];
  body: string;
}

export interface VaultDoc {
  slug: string;
  title: string;
  description: string;
  order: number;
  body: string;
  isYaml?: boolean;
}

export const CATEGORY_META: Record<
  ModelCategory,
  { label: string; shortLabel: string; pillClass: string; order: number }
> = {
  llm: {
    label: "文本与多模态大模型 (LLM / VLM)",
    shortLabel: "LLM / 多模态",
    pillClass: "bg-[#e9f2ff] text-[#1447e6] border-[#dbeafe]",
    order: 1,
  },
  "image-video": {
    label: "生图、改图与音画视频 (Image & Video)",
    shortLabel: "生图 / 视频",
    pillClass: "bg-[#f6f2ff] text-[#7f22fe] border-[#ede5ff]",
    order: 2,
  },
  "rag-ocr": {
    label: "离线知识库检索与文档解析 (RAG & OCR)",
    shortLabel: "RAG / OCR",
    pillClass: "bg-[#fff8e6] text-[#e17100] border-[#fdebc2]",
    order: 3,
  },
  "audio-music": {
    label: "语音识别、语音克隆与写歌 (ASR / TTS / Music)",
    shortLabel: "语音 / 音乐",
    pillClass: "bg-[#d0fae5] text-[#007a55] border-[#a7f3d0]",
    order: 4,
  },
};

export const VRAM_TIER_META: Record<
  VramTier,
  { label: string; subtitle: string; badge: string }
> = {
  "8gb": {
    label: "≤ 8 GB 显存 / 轻薄本",
    subtitle: "RTX 3060/4060 · 16G 核显本 / Mac · 纯 CPU 可跑",
    badge: "8GB 轻薄档",
  },
  "16-24gb": {
    label: "16–24 GB 消费单卡",
    subtitle: "RTX 4080 / 4090 / 5090 · 24–32G Apple Silicon",
    badge: "16–24GB 主力档",
  },
  "64-128gb": {
    label: "64–128 GB 工作站 / 双卡",
    subtitle: "64–128G Mac Studio · 双卡 24–48G / 单卡 80G",
    badge: "64–128GB 进阶档",
  },
  "256gb+": {
    label: "256 GB+ 内存 / 多卡集群",
    subtitle: "256–512G 大内存主机 · 4–8×H100 / H200 / B200",
    badge: "256GB+ 旗舰集群",
  },
};
