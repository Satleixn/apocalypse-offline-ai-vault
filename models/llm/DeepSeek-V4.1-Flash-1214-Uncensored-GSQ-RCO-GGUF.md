---
slug: DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF
title: DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF
repo: AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF
officialUrl: https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF
extraUrls: []
category: llm
subcategory: 大内存单机旗舰 · GGUF
format: GGUF (Q2_K-Fast + mmproj + DSpark)
size: 292.1 GiB
vramTier: 256gb+
vramLabel: 320 GB+ 系统内存（或 384/512 GB Mac Studio + 混合 GPU 卸载）
offlineReady: ready
gated: false
summary: DeepSeek V4.1 Flash 1214 去审查 GGUF（Q2_K-Fast + 视觉头 + DSpark 投机草稿模型），单机大内存即可开箱运行。
tags:
- DeepSeek-V4.1
- GGUF
- Multimodal
- llama.cpp
- Uncensored
---

# DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF 离线部署指南

> **官方下载源**：[https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF](https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF)

## 1. 核心规格与文件构成
- **主权重**：`DeepSeek-V4.1-Flash-1214-GSQ-RCO-Q2_K-Fast-00001-of-00007.gguf`（共 7 分片 ~283 GiB，命令只需传入 `00001` 分片，`llama.cpp` 自动串联）。
- **多模态与加速配件**：`mmproj-DeepSeek-V4.1-Flash-1214-BF16.gguf`（927 MiB 视觉头）+ `DeepSeek-V4.1-Flash-1214-DSpark.gguf`（7.9 GiB 可选投机解码草稿模型）。

## 2. 推荐离线启动命令（Win / Linux / macOS `llama.cpp`）
```bash
# Linux / macOS（Apple Silicon 384G/512G 设 -ngl 99；Windows 单卡+大内存混合卸载建议设 -ngl 15~30）
llama-server \
  -m "/path/to/ai-vault/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF/DeepSeek-V4.1-Flash-1214-GSQ-RCO-Q2_K-Fast-00001-of-00007.gguf" \
  --mmproj "/path/to/ai-vault/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF/mmproj-DeepSeek-V4.1-Flash-1214-BF16.gguf" \
  -ngl 99 -c 16384 --jinja --temp 1.0 --top-p 1.0 \
  --host 127.0.0.1 --port 8080
```
*(如需启用 DSpark 投机解码加速，可追加 `-md "/path/to/.../DeepSeek-V4.1-Flash-1214-DSpark.gguf" -ngld 99`。)*

## 3. 官方核实参数与避坑
- **严禁重复挂载 `lora/` 目录下的 LoRA**：官方注明 `Q2_K-Fast` 主权重**已内置合并去审查 LoRA**（独立 LoRA 仅留给原版基座使用），重复 `--lora` 加载必导致乱码与复读！
- **磁盘要求**：第 3 分片单文件超 100 GiB，务必置于本地高速 NVMe SSD 加载。
