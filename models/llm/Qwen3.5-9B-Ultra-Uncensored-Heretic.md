---
slug: Qwen3.5-9B-Ultra-Uncensored-Heretic
title: Qwen3.5-9B-Ultra-Uncensored-Heretic
repo: llmfan46/Qwen3.5-9B-ultra-uncensored-heretic
officialUrl: https://huggingface.co/llmfan46/Qwen3.5-9B-ultra-uncensored-heretic
extraUrls: []
category: llm
subcategory: 极低损消融多模态 9B · BF16 母本
format: Safetensors BF16 (单文件)
size: 17.6 GiB
vramTier: 16-24gb
vramLabel: BF16 需 24 GB 显存；自量化 Q4_K_M (~5.6 GiB) 8 GB 显存即跑
offlineReady: env
gated: false
summary: KL 散度仅 0.0241 的极低损 Heretic-ARA 消融 9B 母本（256K 上下文），完整保留原生视觉多模态塔。
tags:
- Qwen3.5
- Heretic
- Multimodal
- 9B
- BF16
---

# Qwen3.5-9B-Ultra-Uncensored-Heretic 离线部署指南

> **官方下载源**：[https://huggingface.co/llmfan46/Qwen3.5-9B-ultra-uncensored-heretic](https://huggingface.co/llmfan46/Qwen3.5-9B-ultra-uncensored-heretic)

## 1. 核心规格与选型要点
- **低损消融实测**：采用 Heretic-ARA 精细消融（`KL = 0.0241`，MMLU `0.7861`），且完整保留 `vision_config` 视觉编码器（区别于市面上误删视觉塔的普通消融版）。
- **硬件路线**：24 GB 显卡可直接用 `SGLang` / `vLLM` 跑 BF16；8–12 GB 显卡按 [`自量化手册`](../../docs/quantization-guide.md) 转 `Q4_K_M`（~5.6 GiB）或 `Q6_K`（~7.5 GiB）并同步导出 `--mmproj` 即可用 `llama.cpp` 离线看图对话。

## 2. 推荐离线启动命令（`SGLang` / 自量化后 `llama.cpp`）
```bash
# 路线 A：Linux 24GB 单卡跑原版 BF16
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
python3 -m sglang.launch_server \
  --model-path /path/to/ai-vault/Qwen3.5-9B-Ultra-Uncensored-Heretic \
  --served-model-name qwen3.5-9b-heretic \
  --tp-size 1 --mem-fraction-static 0.8 --context-length 32768 \
  --reasoning-parser qwen3 --tool-call-parser qwen3_coder \
  --host 127.0.0.1 --port 8000
```

## 3. 官方核实参数与避坑
- **自转 GGUF 勿漏视觉头**：执行 `convert_hf_to_gguf.py` 时务必额外跑一次 `--mmproj` 导出视觉投影头，否则 GGUF 将退化为纯文本模型。
- **显存控制**：24 GB 单卡跑 BF16 原版时请将上下文控制在 `16384–32768`，勿直接拉满 256K。
