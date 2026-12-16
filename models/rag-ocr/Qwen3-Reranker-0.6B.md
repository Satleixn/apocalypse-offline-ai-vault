---
slug: Qwen3-Reranker-0.6B
title: Qwen3-Reranker-0.6B
repo: Qwen/Qwen3-Reranker-0.6B
officialUrl: https://huggingface.co/Qwen/Qwen3-Reranker-0.6B
extraUrls: []
category: rag-ocr
subcategory: 轻量跨语言 RAG 二次精排 · 40K 上下文
format: Safetensors BF16 (单文件)
size: 1.1 GiB
vramTier: 8gb
vramLabel: 2 GB 显存 或 4 GB 内存纯 CPU
offlineReady: env
gated: false
summary: 1.1 GiB 轻量级跨语言 RAG 重排序模型（40K 上下文），对初筛 Top-20 片段做毫秒级相关性精排，显著降低本地问答幻觉。
tags:
- Reranker
- RAG
- Qwen3
- CPU Friendly
---

# Qwen3-Reranker-0.6B 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-Reranker-0.6B](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B)

## 1. 核心规格与打分机制
- **生成式 Logit 打分**：不同于传统旧版 `CrossEncoder`，Qwen3-Reranker 通过比较官方模板下输出 `yes` 与 `no` 的概率计算 `0~1` 相关性得分，配合 [`Qwen3-Embedding-0.6B`](./Qwen3-Embedding-0.6B.md) 或 [`bge-m3`](./bge-m3.md) 使用。

## 2. 推荐离线启动命令（Python `transformers` / `vLLM`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from transformers import AutoTokenizer, AutoModelForCausalLM

model_dir = "/path/to/ai-vault/Qwen3-Reranker-0.6B"
tok = AutoTokenizer.from_pretrained(model_dir, padding_side="left", local_files_only=True)
model = AutoModelForCausalLM.from_pretrained(model_dir, dtype=torch.bfloat16, device_map="auto", local_files_only=True).eval()
t_yes, t_no = tok.convert_tokens_to_ids("yes"), tok.convert_tokens_to_ids("no")

def rerank_score(query: str, doc: str) -> float:
    prompt = (f"<|im_start|>system\nJudge whether the Document meets the requirements based on the Query and the Instruct provided. "
              f"Note that the answer can only be \"yes\" or \"no\".<|im_end|>\n<|im_start|>user\n"
              f"<Instruct>: Given a web search query, retrieve relevant passages that answer the query\n"
              f"<Query>: {query}\n<Document>: {doc}<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n")
    inp = tok(prompt, return_tensors="pt").to(model.device)
    with torch.no_grad():
        logits = model(**inp).logits[:, -1, :]
        return float(torch.softmax(torch.stack([logits[:, t_no], logits[:, t_yes]], dim=1), dim=1)[0, 1])
```
*(Linux API 服务：`vllm serve /path/to/ai-vault/Qwen3-Reranker-0.6B --task score --port 8002`。)*

## 3. 官方核实避坑
- **模板与左填充缺一不可**：分词器必须设 `padding_side="left"`，且提示词末尾必须保留 `<think>\n\n</think>\n\n`，否则打分将严重失准。
