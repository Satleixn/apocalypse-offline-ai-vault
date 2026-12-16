import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  CATEGORY_META,
  VRAM_TIER_META,
  type ModelCategory,
  type OfflineReadyLevel,
  type VaultDoc,
  type VaultModel,
  type VramTier,
} from "./vault-meta";

export {
  CATEGORY_META,
  VRAM_TIER_META,
  type ModelCategory,
  type OfflineReadyLevel,
  type VaultDoc,
  type VaultModel,
  type VramTier,
};

const MODELS_ROOT = path.join(process.cwd(), "models");
const DOCS_ROOT = path.join(process.cwd(), "docs");

export function getAllModels(): VaultModel[] {
  const categories: ModelCategory[] = ["llm", "image-video", "rag-ocr", "audio-music"];
  const list: VaultModel[] = [];

  for (const cat of categories) {
    const dir = path.join(MODELS_ROOT, cat);
    if (!fs.existsSync(dir)) continue;
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort();

    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data, content } = matter(raw);
      list.push({
        slug: String(data.slug || file.replace(/\.md$/, "")),
        title: String(data.title || file.replace(/\.md$/, "")),
        repo: String(data.repo || ""),
        officialUrl: String(data.officialUrl || ""),
        extraUrls: Array.isArray(data.extraUrls) ? data.extraUrls.map(String) : [],
        category: (data.category as ModelCategory) || cat,
        subcategory: String(data.subcategory || ""),
        format: String(data.format || ""),
        size: String(data.size || ""),
        vramTier: (data.vramTier as VramTier) || "16-24gb",
        vramLabel: String(data.vramLabel || ""),
        offlineReady: (data.offlineReady as OfflineReadyLevel) || "env",
        gated: Boolean(data.gated),
        summary: String(data.summary || ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        body: content.trim(),
      });
    }
  }

  return list.sort((a, b) => {
    const catDiff = CATEGORY_META[a.category].order - CATEGORY_META[b.category].order;
    if (catDiff !== 0) return catDiff;
    if (a.offlineReady !== b.offlineReady) {
      return a.offlineReady === "ready" ? -1 : 1;
    }
    return a.title.localeCompare(b.title);
  });
}

export function getModelBySlug(category: string, slug: string): VaultModel | null {
  const filePath = path.join(MODELS_ROOT, category, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug: String(data.slug || slug),
    title: String(data.title || slug),
    repo: String(data.repo || ""),
    officialUrl: String(data.officialUrl || ""),
    extraUrls: Array.isArray(data.extraUrls) ? data.extraUrls.map(String) : [],
    category: (data.category as ModelCategory) || (category as ModelCategory),
    subcategory: String(data.subcategory || ""),
    format: String(data.format || ""),
    size: String(data.size || ""),
    vramTier: (data.vramTier as VramTier) || "16-24gb",
    vramLabel: String(data.vramLabel || ""),
    offlineReady: (data.offlineReady as OfflineReadyLevel) || "env",
    gated: Boolean(data.gated),
    summary: String(data.summary || ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    body: content.trim(),
  };
}

export function getAllDocs(): VaultDoc[] {
  const docs: VaultDoc[] = [];
  if (fs.existsSync(DOCS_ROOT)) {
    for (const file of fs.readdirSync(DOCS_ROOT).filter((f) => f.endsWith(".md"))) {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(DOCS_ROOT, file), "utf-8");
      const { data, content } = matter(raw);
      docs.push({
        slug,
        title: String(data.title || slug),
        description: String(data.description || ""),
        order: Number(data.order || 99),
        body: content.trim(),
      });
    }
  }

  const yamlPath = path.join(process.cwd(), "extra_model_paths.yaml");
  if (fs.existsSync(yamlPath)) {
    const yamlContent = fs.readFileSync(yamlPath, "utf-8");
    docs.push({
      slug: "extra-model-paths",
      title: "ComfyUI 零拷贝共享权重配置 (extra_model_paths.yaml)",
      description: "将本文件复制到 ComfyUI 根目录并修改一行 base_path，即可跨目录零拷贝共享全部编码器、VAE 与加速 LoRA。",
      order: 4,
      body: `# ComfyUI 零拷贝共享权重配置（\`extra_model_paths.yaml\`）\n\n将下方完整 YAML 保存为 \`ComfyUI/extra_model_paths.yaml\`，并仅修改 \`base_path:\` 为你的本地模型根目录，即可避免重复拷贝数百 GB 共享编码器与 VAE：\n\n\`\`\`yaml\n${yamlContent.trim()}\n\`\`\``,
      isYaml: true,
    });
  }

  return docs.sort((a, b) => a.order - b.order);
}

export function getDocBySlug(slug: string): VaultDoc | null {
  return getAllDocs().find((d) => d.slug === slug) ?? null;
}
