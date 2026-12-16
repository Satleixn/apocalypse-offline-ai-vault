---
slug: Qwen3-Embedding-0.6B
title: Qwen3-Embedding-0.6B
repo: Qwen/Qwen3-Embedding-0.6B
officialUrl: https://huggingface.co/Qwen/Qwen3-Embedding-0.6B
extraUrls: []
category: rag-ocr
subcategory: 轻量多语向量检索 · 32K 上下文
format: Safetensors BF16 (1.1 GiB，支持转 GGUF 零 Python 运行)
size: 1.1 GiB
vramTier: 8gb
vramLabel: 2 GB 显存 或 4 GB 内存纯 CPU 常驻
offlineReady: env
gated: false
summary: 轻量化多语言文本向量模型（32K 上下文，支持 32–1024 维 MRL 自由裁剪），笔记本纯 CPU 毫秒级构建离线知识库首选。
tags:
- Embedding
- RAG
- Qwen3
- CPU Friendly
- 32K Context
---

# Qwen3-Embedding-0.6B 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-Embedding-0.6B](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B)

## 1. 核心规格与搭档建议
- **轻量常驻**：仅 `1.12 GiB` BF16（32K 上下文，支持 MRL 维度裁剪），与 [`Qwen3-Reranker-0.6B`](./Qwen3-Reranker-0.6B.md) 组成低资源离线 RAG 黄金组合；转 `Q8_0` GGUF（~650 MiB）后更可用 `llama-server` 零 Python 暴露 OpenAI `/v1/embeddings` 接口。

## 2. 推荐离线启动命令（`sentence-transformers` / `vLLM` / `llama.cpp`）
```python
import os
os.environ["HF_HUB_OFFLINE"] = "1"
from sentence_transformers import SentenceTransformer

model = SentenceTransformer("/path/to/ai-vault/Qwen3-Embedding-0.6B", local_files_only=True)
# 官方规范：提问侧必传 prompt_name="query"，入库文档侧直接编码不加前缀
q_emb = model.encode(["如何完全断网运行本地大模型？"], prompt_name="query")
d_emb = model.encode(["使用 llama.cpp 加载本地 GGUF 权重即可脱离网络运行。"])
print(model.similarity(q_emb, d_emb))
```
```bash
# 零 Python GGUF 服务路线（务必带 --pooling last！）
llama-server -m ./qwen3-embedding-0.6b-Q8_0.gguf --embedding --pooling last -ngl 99 --port 8001
```

## 3. 官方核实参数与避坑
- **池化方式必设 `last`**：Qwen3-Embedding 采用末尾 token 池化，用 `llama-server --embedding` 时若漏写 **`--pooling last`** 会退化为默认均值池化导致检索准确率暴跌！
