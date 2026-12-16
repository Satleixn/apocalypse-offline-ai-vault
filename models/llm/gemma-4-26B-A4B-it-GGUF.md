---
slug: gemma-4-26B-A4B-it-GGUF
title: gemma-4-26B-A4B-it-GGUF
repo: unsloth/gemma-4-26B-A4B-it-GGUF
officialUrl: https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF
extraUrls: []
category: llm
subcategory: 单卡高吞吐多模态 MoE · GGUF
format: GGUF (UD-Q4_K_XL / UD-Q8_K_XL / BF16 + mmproj + MTP)
size: 95.5 GiB
vramTier: 16-24gb
vramLabel: UD-Q4_K_XL (15.8 GiB) 适配 16–24 GB 显存或 24 GB+ Mac
offlineReady: ready
gated: false
summary: Gemma 4 26B-A4B（仅激活 4B）Unsloth 动态量化多模态 GGUF，单张 24G 显卡或 24–32G Mac 极速图文对话甜点。
tags:
- Gemma-4
- MoE
- GGUF
- Multimodal
- Unsloth
---

# gemma-4-26B-A4B-it-GGUF 离线部署指南

> **官方下载源**：[https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF)

## 1. 核心规格与档位挑选
- **`UD-Q4_K_XL.gguf`**（15.8 GiB）：**16–24 GB 显卡 / 24–32 GB Mac 首选**，Unsloth 动态量化几乎无损。
- **`UD-Q8_K_XL.gguf`**（25.7 GiB）：32–64 GB 显存/内存高画质档；仓库同时提供无损 `BF16` GGUF 与 `imatrix` 文件方便按需自切其他档位。
- **视觉头**：日常配 `mmproj-BF16.gguf`（CUDA）或 `mmproj-F16.gguf`（macOS Metal，约 1.1 GiB），无需加载 2.2 GiB 的 `F32` 版。

## 2. 推荐离线启动命令（Win / Linux / macOS `llama.cpp`）
```bash
llama-server \
  -m "/path/to/ai-vault/gemma-4-26B-A4B-it-GGUF/gemma-4-26B-A4B-it-UD-Q4_K_XL.gguf" \
  --mmproj "/path/to/ai-vault/gemma-4-26B-A4B-it-GGUF/mmproj-BF16.gguf" \
  -ngl 99 -c 32768 --jinja --temp 1.0 --top-p 0.95 \
  --host 127.0.0.1 --port 8080
```

## 3. 官方核实参数与避坑
- **16 GB 显存防溢出**：若 16 GB 显存同时开 32K 上下文吃紧，可将 `-c` 调为 `8192–16384` 或设 `-ngl 25`（仅激活 4B 参数，部分专家驻留内存依然极快）。
