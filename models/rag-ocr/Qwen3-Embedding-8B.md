---
slug: Qwen3-Embedding-8B
title: Qwen3-Embedding-8B
repo: Qwen/Qwen3-Embedding-8B
officialUrl: https://huggingface.co/Qwen/Qwen3-Embedding-8B
extraUrls: []
category: rag-ocr
subcategory: MTEB 旗舰多语向量母本 · 40K 上下文
format: Safetensors BF16 (4 分片，最高 4096 维)
size: 14.1 GiB
vramTier: 16-24gb
vramLabel: BF16 需 16–20 GB 显存；转 Q8_0 GGUF (~8.5 GiB) 适配 12 GB 显存 / 16G Mac
offlineReady: env
gated: false
summary: MTEB 多语言榜单旗舰级向量检索母本（40K 上下文，最高 4096 维 MRL），适合构建高召回率专业技术与跨语种离线知识库。
tags:
- Embedding
- RAG
- Qwen3
- 8B
- 40K Context
---

# Qwen3-Embedding-8B 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-Embedding-8B](https://huggingface.co/Qwen/Qwen3-Embedding-8B)

## 1. 核心规格与选型要点
- **顶配召回**：`14.11 GiB` BF16 母本（40K 上下文，最高 4096 维且支持 MRL 截断至 512/1024 维节省索引体积），搭配 [`Qwen3-Reranker-8B`](./Qwen3-Reranker-8B.md) 提供最高检索精度。单卡同时跑对话大模型显存吃紧时，可按 [`自量化手册`](../../docs/quantization-guide.md) 压为 `Q4_K_M`/`Q8_0` GGUF 或改用 [`0.6B` 版](./Qwen3-Embedding-0.6B.md)。

## 2. 推荐离线启动命令（`vLLM` / `llama.cpp` / Python）
```bash
# 路线 A：Linux vLLM 标准 OpenAI /v1/embeddings 接口
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
vllm serve /path/to/ai-vault/Qwen3-Embedding-8B \
  --served-model-name qwen3-embedding-8b --task embed --max-model-len 8192 --port 8001

# 路线 B：自转 GGUF 后用 llama-server 跨平台零 Python 运行（必加 --pooling last）
llama-server -m ./qwen3-embedding-8b-Q8_0.gguf --embedding --pooling last -ngl 99 -c 8192 --port 8001
```

## 3. 官方核实参数与避坑
- **查询前缀与池化**：使用 `sentence-transformers` 调用时查询端传 `prompt_name="query"`、文档端不传；使用 `llama-server` 时必须保留 **`--pooling last`**。
