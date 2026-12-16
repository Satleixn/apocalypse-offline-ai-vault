---
slug: gemma-4-E2B-it-ultra-uncensored-heretic
title: gemma-4-E2B-it-ultra-uncensored-heretic
repo: llmfan46/gemma-4-E2B-it-ultra-uncensored-heretic
officialUrl: https://huggingface.co/llmfan46/gemma-4-E2B-it-ultra-uncensored-heretic
extraUrls: []
category: llm
subcategory: 极限轻量图+音+文 · BF16 母本
format: Safetensors BF16 (单文件)
size: 9.6 GiB
vramTier: 8gb
vramLabel: BF16 需 12 GB 显存；自量化 Q4_K_M (~3.2 GiB) 4 GB 显存 / 纯 CPU 秒跑
offlineReady: env
gated: false
summary: 2.3B 有效参数的超轻量图+音+文全模态 Heretic 消融母本（128K 上下文），老旧笔记本与边缘设备随身利器。
tags:
- Gemma-4
- Heretic
- Omni-Modal
- 2B
- Edge
---

# gemma-4-E2B-it-ultra-uncensored-heretic 离线部署指南

> **官方下载源**：[https://huggingface.co/llmfan46/gemma-4-E2B-it-ultra-uncensored-heretic](https://huggingface.co/llmfan46/gemma-4-E2B-it-ultra-uncensored-heretic)

## 1. 核心规格与选型要点
- **定位与硬件**：Gemma 4 E2B（2.3B 有效参数 / 5.1B 总参数，`KL = 0.0779`）全模态 BF16 母本，支持文本 + 图像 + 音频。
- **自量化推荐**：8 GB+ 内存/显存设备建议按 [`自量化手册`](../../docs/quantization-guide.md) 直接切 **`Q8_0`（~5.4 GiB）+ `--mmproj`** 最大化保留小模型精度；4 GB 显存或移动端再切 `Q4_K_M`（~3.2 GiB）。

## 2. 推荐离线启动命令（Python `transformers >= 5.10` / `vLLM`）
```bash
# Linux vLLM 离线 API
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
vllm serve /path/to/ai-vault/gemma-4-E2B-it-ultra-uncensored-heretic \
  --served-model-name gemma-4-e2b-heretic --max-model-len 32768 --port 8000
```
*(Python 加载代码与 [`gemma-4-E4B-it-ultra-uncensored-heretic`](./gemma-4-E4B-it-ultra-uncensored-heretic.md) 完全通用，仅替换本地模型路径即可。)*

## 3. 官方核实参数与避坑
- **场景边界**：`temperature=1.0, top_p=0.95`；E2B 擅长极速摘要、翻译与端侧识图听音，复杂长链推理请换用 [`E4B`](./gemma-4-E4B-it-ultra-uncensored-heretic.md) 或 [`Qwen4-35B-A3B-GGUF`](./Qwen4-35B-A3B-Uncensored-GGUF.md)。
