---
slug: Qwen4-35B-A3B-Uncensored
title: Qwen4-35B-A3B-Uncensored
repo: OpenUncensored/Qwen4-35B-A3B-Uncensored
officialUrl: https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored
extraUrls: []
category: llm
subcategory: 多模态 MoE · BF16 母本
format: Safetensors BF16 (33 分片)
size: 105.9 GiB
vramTier: 64-128gb
vramLabel: BF16 原版需 2×80 GB GPU（消费卡请用同款 GGUF 版）
offlineReady: env
gated: false
summary: Qwen4 35B-A3B（每 token 仅激活 3B）去审查多模态 MoE 原生 BF16 母本（1M 上下文，含 20B n-gram 表、视觉塔与 MTP 头）。
tags:
- Qwen4
- MoE
- Multimodal
- 1M Context
- BF16
---

# Qwen4-35B-A3B-Uncensored 离线部署指南

> **官方下载源**：[https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored](https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored)

## 1. 核心规格与选型要点
- **架构构成**：35B 总参数（仅激活 3B）+ **20B n-gram 嵌入表** + 视觉塔 + MTP 投机解码头，故 BF16 母本总计 105.9 GiB（33 分片）。
- **个人单卡/Mac 提示**：消费级 16–24 GB 显卡或 Mac 请直接使用现成量化版 [`Qwen4-35B-A3B-Uncensored-GGUF`](./Qwen4-35B-A3B-Uncensored-GGUF.md)；本仓作为最高精度母本与 Linux 多卡 `vLLM` 服务源。

## 2. 推荐离线启动命令（Linux `vLLM`）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1

vllm serve /path/to/ai-vault/Qwen4-35B-A3B-Uncensored \
  --served-model-name qwen4-35b-a3b \
  --tensor-parallel-size 2 \
  --max-model-len 32768 \
  --enable-prefix-caching \
  --reasoning-parser qwen4 \
  --trust-remote-code \
  --host 127.0.0.1 --port 8000
```

## 3. 官方核实参数与自量化避坑
- **双模式官方采样**：开启思考 `temperature=1.0, top_p=0.95, top_k=20`；关闭思考（传 `reasoning_effort: "off"`）改用 `temperature=0.7, top_p=0.8, top_k=20, presence_penalty=1.5`。
- **自转 GGUF 三件套**：使用 `convert_hf_to_gguf.py` 时，主模型加 `--no-mtp`，再分别用 `--mmproj` 与 `--mtp` 单独导出视觉头与投机解码头。
