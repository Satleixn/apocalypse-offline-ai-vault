---
slug: Qwen4-35B-A3B-Uncensored-GGUF
title: Qwen4-35B-A3B-Uncensored-GGUF
repo: OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF
officialUrl: https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF
extraUrls: []
category: llm
subcategory: 消费卡全能主力 · GGUF
format: GGUF (Q4_K_M / Q6_K / Q8_0 + mmproj + MTP)
size: 143.8 GiB
vramTier: 16-24gb
vramLabel: Q4_K_M 仅需 16–24 GB 显存 + 32 GB 内存
offlineReady: ready
gated: false
summary: 日常单卡与 Mac 全能主力！仅激活 3B 且 20B n-gram 表默认从 SSD 按需读取，含视觉头与 MTP 投机加速头。
tags:
- Qwen4
- MoE
- GGUF
- Multimodal
- Recommended
---

# Qwen4-35B-A3B-Uncensored-GGUF 离线部署指南

> **官方下载源**：[https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF](https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF)

## 1. 核心规格与档位挑选
- **省内存黑科技**：`llama.cpp` 默认将 Qwen4 内置的 **20B n-gram 嵌入表留在本地磁盘按需读取**，因此 `33.5 GiB` 的 `Q4_K_M` 实际常驻显存远小于文件体积，24 GB 显卡即可极速运行！
- **档位建议**：24 GB 显存 / 32 GB 内存选 `Q4_K_M`（33.5 GiB）；64 GB Mac / 双卡选 `Q6_K`（47.5 GiB）；96 GB+ 选 `Q8_0`（55.3 GiB）；看图挂 `mmproj-...-BF16.gguf`，提速挂 `mtp-...-Q4_K_M.gguf`。

## 2. 推荐离线启动命令（Win / Linux / macOS `llama.cpp`）
```bash
# Windows 将 llama-server 换为 llama-server.exe；macOS 如暂不开 MTP 可去掉 -md 与 --spec-* 参数
llama-server \
  -m "/path/to/ai-vault/Qwen4-35B-A3B-Uncensored-GGUF/Qwen4-35B-A3B-Uncensored-Q4_K_M.gguf" \
  --mmproj "/path/to/ai-vault/Qwen4-35B-A3B-Uncensored-GGUF/mmproj-Qwen4-35B-A3B-Uncensored-BF16.gguf" \
  -md "/path/to/ai-vault/Qwen4-35B-A3B-Uncensored-GGUF/mtp-Qwen4-35B-A3B-Uncensored-Q4_K_M.gguf" \
  --spec-type draft-mtp --spec-draft-n-max 3 \
  -ngl 99 -c 32768 --jinja --temp 1.0 --top-p 0.95 --top-k 20 \
  --host 127.0.0.1 --port 8080
```

## 3. 官方核实参数与避坑
- **思考与直答切换**：默认思考模式用 `--temp 1.0 --top-p 0.95 --top-k 20`；追求秒回可加 `--reasoning off` 并改用 `--temp 0.7 --top-p 0.8 --presence-penalty 1.5`。
- **务必放本机 NVMe SSD**：因 n-gram 表实时随机读盘，放在机械硬盘或低速外置盘会明显拖慢生成速度。
