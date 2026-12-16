---
slug: Qwen3-Reranker-8B
title: Qwen3-Reranker-8B
repo: Qwen/Qwen3-Reranker-8B
officialUrl: https://huggingface.co/Qwen/Qwen3-Reranker-8B
extraUrls: []
category: rag-ocr
subcategory: 旗舰级多语长文档精排母本 · 40K 上下文
format: Safetensors BF16 (5 分片)
size: 15.3 GiB
vramTier: 16-24gb
vramLabel: 18–24 GB 显存（单卡 RTX 4090 / 32 GB+ Mac）
offlineReady: env
gated: false
summary: 40K 超长上下文多语言重排旗舰母本，为复杂技术文档、法律医疗资料与代码库离线检索提供最高精排准确率。
tags:
- Reranker
- RAG
- Qwen3
- 8B
- 40K Context
---

# Qwen3-Reranker-8B 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-Reranker-8B](https://huggingface.co/Qwen/Qwen3-Reranker-8B)

## 1. 核心规格与选型要点
- **定位与硬件**：`15.27 GiB` BF16 母本（5 个分片 + `1_LogitScore/` 配置），与 [`Qwen3-Embedding-8B`](./Qwen3-Embedding-8B.md) 搭配构建旗舰级本地 RAG 管线；显存低于 16 GB 的主机请改用 [`Qwen3-Reranker-0.6B`](./Qwen3-Reranker-0.6B.md)。

## 2. 推荐离线启动命令（Linux `vLLM` / Python `transformers`）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
vllm serve /path/to/ai-vault/Qwen3-Reranker-8B \
  --served-model-name qwen3-reranker-8b \
  --task score --max-model-len 8192 \
  --host 127.0.0.1 --port 8002
```
*(Python 本地打分脚本与 [`Qwen3-Reranker-0.6B`](./Qwen3-Reranker-0.6B.md) 完全一致，仅将 `model_dir` 替换为本模型目录即可。)*

## 3. 官方核实避坑
- **批量推理必设 `padding_side="left"`**：且严格沿用官方 `<Instruct>` / `<Query>` / `<Document>` + 空 `<think>` 块模板；单张 24 GB 卡同时跑 8B Embedding + 8B Reranker + 对话模型会超显存，建议将 Embedding/Reranker 之一换为 `0.6B` 版。
