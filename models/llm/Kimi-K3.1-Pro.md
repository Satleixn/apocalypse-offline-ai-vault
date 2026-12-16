---
slug: Kimi-K3.1-Pro
title: Kimi-K3.1-Pro
repo: moonshotai/Kimi-K3.1-Pro
officialUrl: https://huggingface.co/moonshotai/Kimi-K3.1-Pro
extraUrls: []
category: llm
subcategory: 超大规模多模态旗舰
format: Safetensors 原生权重 (96 分片)
size: 1454.1 GiB
vramTier: 256gb+
vramLabel: 2×8 卡 H200 / 8×B200（约 1.6 TB+ 总显存集群）
offlineReady: env
gated: false
summary: Moonshot AI 超大规模多模态旗舰母本（1M 上下文，支持图文理解与原生工具调用），集群级终极存档。
tags:
- Kimi
- Multimodal
- 1M Context
- vLLM
- SGLang
---

# Kimi-K3.1-Pro 离线部署指南

> **官方下载源**：[https://huggingface.co/moonshotai/Kimi-K3.1-Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)

## 1. 核心规格与选型要点
- **定位与硬件**：96 个原生权重分片（约 1.45 TiB）+ 完整自定义分词/视觉处理器源码（`tiktoken.model`、`tokenization_kimi.py`、`kimi_k3_processor.py`），面向多机 Ray / 8×B200 级 Linux 推理集群或长期高精度母本归档。

## 2. 推荐离线启动命令（Linux 集群 `vLLM` / `SGLang`）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1

vllm serve /path/to/ai-vault/Kimi-K3.1-Pro \
  --served-model-name kimi-k3.1-pro \
  --tensor-parallel-size 8 \
  --max-model-len 131072 \
  --kv-cache-dtype fp8 \
  --enable-auto-tool-choice \
  --tool-call-parser kimi \
  --trust-remote-code \
  --host 127.0.0.1 --port 8000
```
*(SGLang 路线：`python3 -m sglang.launch_server --model-path /path/to/ai-vault/Kimi-K3.1-Pro --tp-size 8 --trust-remote-code --port 30000`。)*

## 3. 官方核实参数与避坑
- **必加 `--trust-remote-code` 与 `tiktoken`**：`config.json` 通过 `auto_map` 加载自定义 `kimi_k31` 架构且依赖 `tiktoken.model`，离线 Python 环境必须预装 `tiktoken`。
- **推荐采样**：通用推理与对话 `temperature=0.6–1.0`、`top_p=0.95`，实跑必须部署于本地 NVMe RAID 阵列。
