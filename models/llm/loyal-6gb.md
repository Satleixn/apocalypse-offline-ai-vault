---
slug: loyal-6gb
title: loyal-6gb
repo: LoyalAI/loyal-6gb
officialUrl: https://huggingface.co/LoyalAI/loyal-6gb
extraUrls:
- https://github.com/ggml-org/llama.cpp/archive/1f1e6cb26a478c772d8d1c1d456f62ecd1a3be6c.tar.gz
category: llm
subcategory: 27B 三值压缩工具调用神模 · GGUF
format: Ternary GGUF (TQ1_0 + 必需 runtime 补丁)
size: 5.7 GiB
vramTier: 8gb
vramLabel: 8 GB 显存 或 12–16 GB 内存轻薄本 / Mac（需打补丁编译 llama.cpp）
offlineReady: env
gated: false
summary: 将 27B 模型以旋转基三值权重（-1/0/+1）压进 5.74 GiB 的工具调用强模（262K 上下文），需应用随仓补丁编译专用 llama-server。
tags:
- Ternary
- 27B
- Tool Calling
- 8GB VRAM
- GGUF
---

# loyal-6gb 离线部署指南

> **官方下载源**：[https://huggingface.co/LoyalAI/loyal-6gb](https://huggingface.co/LoyalAI/loyal-6gb)
> **配套 `llama.cpp` 基准源码**：[commit `1f1e6cb26a478c772d8d1c1d456f62ecd1a3be6c`](https://github.com/ggml-org/llama.cpp/archive/1f1e6cb26a478c772d8d1c1d456f62ecd1a3be6c.tar.gz)

## 1. 核心规格与必读前提
- **旋转基三值权重警告**：`loyal-6gb.gguf`（5.74 GiB）在旋转基下存储 `-1/0/+1` 三值权重，**直接用未打补丁的普通 `llama.cpp` / Ollama / LM Studio 加载会输出乱码**！必须基于仓库 `runtime/llama-cpp-base-commit.txt` 指定的源码提交应用 `runtime/llama-cpp-explicit-post.patch` 编译一次专用 `llama-server`。

## 2. 离线打补丁编译与启动（Win / Linux / macOS）
```bash
# 1. 解压基准 commit 源码并打补丁编译（NVIDIA GPU 加 -DGGML_CUDA=ON；macOS 自动启用 Metal）
tar -xzf llama.cpp-1f1e6cb26a478c772d8d1c1d456f62ecd1a3be6c.tar.gz
cd llama.cpp-1f1e6cb26a478c772d8d1c1d456f62ecd1a3be6c
patch -p1 < /path/to/ai-vault/loyal-6gb/runtime/llama-cpp-explicit-post.patch
cmake -B build -DGGML_CUDA=ON
cmake --build build --config Release -j --target llama-server

# 2. 按官方核实参数启动（8GB 显存建议先设 --ctx-size 32768）
./build/bin/llama-server \
  --model "/path/to/ai-vault/loyal-6gb/loyal-6gb.gguf" \
  --alias loyal --ctx-size 32768 --gpu-layers 99 --flash-attn on --jinja \
  --reasoning-format deepseek \
  --temp 1.0 --top-p 0.95 --top-k 20 --min-p 0 --presence-penalty 1.5 \
  --host 127.0.0.1 --port 8080
```

## 3. 官方核实参数与避坑
- **防复读关键参数**：工具调用与常规对话官方强制推荐 `--presence-penalty 1.5`；若严苛改代码时出现改动精确标识符的情况，可临时将该项调低至 `0–0.5`。
