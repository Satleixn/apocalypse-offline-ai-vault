---
slug: bge-m3
title: bge-m3
repo: BAAI/bge-m3
officialUrl: https://huggingface.co/BAAI/bge-m3
extraUrls: []
category: rag-ocr
subcategory: 稠密+稀疏+多向量混合检索万金油
format: PyTorch / ONNX (含 sparse & colbert 线性头)
size: 4.3 GiB
vramTier: 8gb
vramLabel: 2–4 GB 显存 或 4 GB 内存纯 CPU
offlineReady: env
gated: false
summary: 智源经典多语混合检索模型（8K 上下文），单次推理同步输出稠密语义向量与稀疏关键词权重，主流知识库软件兼容性第一。
tags:
- Embedding
- Hybrid Search
- RAG
- BAAI
- 8K Context
---

# bge-m3 离线部署指南

> **官方下载源**：[https://huggingface.co/BAAI/bge-m3](https://huggingface.co/BAAI/bge-m3)

## 1. 核心规格与独特价值
- **三合一混合检索**：除常规稠密向量外，原生带 `sparse_linear.pt`（类似增强版 BM25，精准命中错误码、专有型号与函数名）和 `colbert_linear.pt`，且被 Open WebUI、Dify、AnythingLLM、Milvus 等全生态知识库原生支持。

## 2. 推荐离线启动命令（`sentence-transformers` / `FlagEmbedding` / `vLLM`）
```python
import os
os.environ["HF_HUB_OFFLINE"] = "1"
from sentence_transformers import SentenceTransformer

# 1. 标准稠密向量调用（Win / Linux / macOS 通用）
model = SentenceTransformer("/path/to/ai-vault/bge-m3", local_files_only=True)
embs = model.encode(["什么是混合检索？", "BGE-M3 同时支持稠密语义与稀疏词项匹配。"])
print(model.similarity(embs[0:1], embs[1:]))

# 2. 开启稠密 + 稀疏混合输出（需预装 FlagEmbedding）
# from FlagEmbedding import BGEM3FlagModel
# m3 = BGEM3FlagModel("/path/to/ai-vault/bge-m3", use_fp16=True)
# out = m3.encode(["ERROR_CONNECTION_REFUSED 排查"], return_dense=True, return_sparse=True)
```
*(Linux API 服务：`vllm serve /path/to/ai-vault/bge-m3 --task embed --port 8001`。)*

## 3. 避坑要点
- **无需加 `query:` 前缀**：`bge-m3` 提问与文档均直接输入原文，切勿套用 BGE v1.5 或 Qwen3 的前缀模板；最大长度 `8192` tokens。
