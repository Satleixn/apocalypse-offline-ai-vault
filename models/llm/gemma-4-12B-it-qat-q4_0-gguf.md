---
slug: gemma-4-12B-it-qat-q4_0-gguf
title: gemma-4-12B-it-qat-q4_0-gguf
repo: google/gemma-4-12B-it-qat-q4_0-gguf
officialUrl: https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf
extraUrls: []
category: llm
subcategory: 8GB 显存官方 QAT 甜点 · GGUF
format: GGUF (Official QAT Q4_0 + mmproj)
size: 6.7 GiB
vramTier: 8gb
vramLabel: 8 GB 显存 或 12–16 GB 内存轻薄本 / Mac
offlineReady: ready
gated: false
summary: Google 官方量化感知训练（QAT）直出的 4-bit 多模态 12B 模型（含 167 MiB 视觉头），8G 显存笔记本开箱即跑首选。
tags:
- Gemma-4
- QAT
- GGUF
- Multimodal
- 8GB VRAM
---

# gemma-4-12B-it-qat-q4_0-gguf 离线部署指南

> **官方下载源**：[https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf)

## 1. 核心规格与选型要点
- **官方 QAT 优势**：`gemma-4-12b-it-qat-q4_0.gguf`（6.50 GiB）由 Google 训练期量化感知直出，精度显著优于常规后量化 4-bit；搭配 `mmproj-gemma-4-12b-it-qat-q4_0.gguf`（167 MiB）原生支持离线看图问答。

## 2. 推荐离线启动命令（LM Studio / Ollama / `llama.cpp`）
```bash
# Win / Linux / macOS 全平台通用（LM Studio 可直接导入本目录零命令行运行）
llama-server \
  -m "/path/to/ai-vault/gemma-4-12B-it-qat-q4_0-gguf/gemma-4-12b-it-qat-q4_0.gguf" \
  --mmproj "/path/to/ai-vault/gemma-4-12B-it-qat-q4_0-gguf/mmproj-gemma-4-12b-it-qat-q4_0.gguf" \
  -ngl 99 -c 16384 --jinja --temp 1.0 --top-p 0.95 \
  --host 127.0.0.1 --port 8080
```

## 3. 官方核实参数与避坑
- **8 GB 显存稳跑技巧**：若 8 GB 显存被系统桌面占用一部分导致吃紧，将 `-c 16384` 改为 `-c 8192` 并追加 `--cache-type-k q8_0 --cache-type-v q8_0` 即可稳压在 7.5 GB 以内。
- **无法传图排查**：确认启动命令未遗漏 `--mmproj` 参数。
