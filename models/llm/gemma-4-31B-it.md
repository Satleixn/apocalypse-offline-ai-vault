---
slug: gemma-4-31B-it
title: gemma-4-31B-it
repo: google/gemma-4-31B-it
officialUrl: https://huggingface.co/google/gemma-4-31B-it
extraUrls: []
category: llm
subcategory: 稠密多模态旗舰 · BF16 母本
format: Safetensors BF16 (2 分片)
size: 58.3 GiB
vramTier: 64-128gb
vramLabel: BF16 需 80 GB 显存；自量化 Q4_K_M (~19 GiB) 适配 24 GB 单卡
offlineReady: env
gated: false
summary: Google Gemma 4 31B 稠密多模态旗舰母本（256K 上下文，含 550M 视觉编码器），逻辑推理与长文写作扎实。
tags:
- Gemma-4
- Dense
- Multimodal
- 256K Context
- BF16
---

# gemma-4-31B-it 离线部署指南

> **官方下载源**：[https://huggingface.co/google/gemma-4-31B-it](https://huggingface.co/google/gemma-4-31B-it)

## 1. 核心规格与选型要点
- **定位与硬件**：Gemma 4 31B 稠密架构完整 BF16 母本（2 个分片 + 550M 视觉编码器，256K 上下文）。原版 BF16 需 80 GB 显存（1×H100 或 2×48 GB）；消费级 24 GB 单卡或 32–64 GB Mac 推荐按 [`自量化手册`](../../docs/quantization-guide.md) 切出 `Q4_K_M`（~19 GiB）+ `--mmproj` 后用 `llama.cpp` 离线运行。

## 2. 推荐离线启动命令（`vLLM` / `transformers`）
```bash
# Linux 多卡 / 80G 单卡 vLLM 服务
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
vllm serve /path/to/ai-vault/gemma-4-31B-it \
  --served-model-name gemma-4-31b \
  --tensor-parallel-size 2 --max-model-len 32768 \
  --host 127.0.0.1 --port 8000
```
```python
# Win / Linux / macOS Python 离线加载（要求 transformers >= 5.10）
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from transformers import AutoProcessor, AutoModelForMultimodalLM

model_dir = "/path/to/ai-vault/gemma-4-31B-it"
processor = AutoProcessor.from_pretrained(model_dir, local_files_only=True)
model = AutoModelForMultimodalLM.from_pretrained(model_dir, dtype=torch.bfloat16, device_map="auto", local_files_only=True)
```

## 3. 官方核实参数与避坑
- **官方采样**：`temperature=1.0`、`top_p=0.95`；若报 `KeyError: 'gemma4'`，请升级离线环境中的 `transformers >= 5.10`。
