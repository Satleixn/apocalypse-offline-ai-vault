---
slug: MiniMax-H3-GGUF-Unsloth
title: MiniMax-H3-GGUF-Unsloth
repo: unsloth/MiniMax-H3-GGUF
officialUrl: https://huggingface.co/unsloth/MiniMax-H3-GGUF
extraUrls: []
category: image-video
subcategory: 低显存 & 纯 C++ 视频生成 · GGUF
format: GGUF (Pruned Q4_K + Q4_K_M Text Encoder)
size: 38.2 GiB
vramTier: 16-24gb
vramLabel: 12–16 GB 显存 + 32 GB 内存（支持纯 C++ sd-cli 零 Python 出视频）
offlineReady: ready
gated: false
summary: Unsloth 剪枝版 MiniMax-H3 Q4 GGUF + 量化文本编码器，12–16G 显存可跑，且支持 stable-diffusion.cpp 纯 C++ 零 Python 生成有声视频。
tags:
- MiniMax-H3
- GGUF
- stable-diffusion.cpp
- ComfyUI
- Low VRAM
---

# MiniMax-H3-GGUF-Unsloth 离线部署指南

> **官方下载源**：[https://huggingface.co/unsloth/MiniMax-H3-GGUF](https://huggingface.co/unsloth/MiniMax-H3-GGUF)

## 1. 核心规格与共享依赖
- **主文件**：`minimax_h3_fl2va_pruned-Q4_K.gguf`（10.6 GiB）、`minimax_h3_ref2va_pruned-Q4_K.gguf`（10.6 GiB）与 `qwen3vl_32b_minimax_h3-Q4_K_M.gguf`（17.0 GiB 量化编码器）。
- **VAE 复用**：视频与音频 VAE 与 [`Comfy-Org/MiniMax-H3`](https://huggingface.co/Comfy-Org/MiniMax-H3) 逐字节同源（`minimax_h3_video_vae_fp16.safetensors` + `minimax_h3_audio_vae_fp32.safetensors`）。

## 2. 推荐离线启动命令（纯 C++ `stable-diffusion.cpp` 零 Python 路线）
```bash
# Win (sd-cli.exe) / Linux (./sd-cli) 通用；也可在 ComfyUI 中通过 UnetLoaderGGUF + CLIPLoaderGGUF 加载
sd-cli --mode vid_gen \
  --diffusion-model "/path/to/ai-vault/MiniMax-H3-GGUF-Unsloth/minimax_h3_fl2va_pruned-Q4_K.gguf" \
  --llm "/path/to/ai-vault/MiniMax-H3-GGUF-Unsloth/qwen3vl_32b_minimax_h3-Q4_K_M.gguf" \
  --vae "/path/to/ai-vault/Comfy-Org-MiniMax-H3/vae/minimax_h3_video_vae_fp16.safetensors" \
  --audio-vae "/path/to/ai-vault/Comfy-Org-MiniMax-H3/vae/minimax_h3_audio_vae_fp32.safetensors" \
  --prompt "a red fox trotting through falling snow, cinematic lighting" \
  --width 640 --height 384 --video-frames 25 --steps 8 --cfg-scale 1.0 \
  --backend te=cpu --diffusion-fa --offload-to-cpu \
  --output out.webm
```

## 3. 官方核实必填开关与避坑
- **3 个不可省略的 `sd-cli` 参数**：① `--mode vid_gen`（防误入生图模式）；② `--cfg-scale 1.0`（默认 `7.0` 会直接触发 `abort` 退出）；③ `--backend te=cpu`（将 17 GiB 编码器留在内存，避免爆显存）。
