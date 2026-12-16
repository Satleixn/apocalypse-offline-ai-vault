---
slug: Comfy-Org-MiniMax-H3
title: Comfy-Org-MiniMax-H3
repo: Comfy-Org/MiniMax-H3
officialUrl: https://huggingface.co/Comfy-Org/MiniMax-H3
extraUrls: []
category: image-video
subcategory: 音画同步视频主力 · ComfyUI 官方重打包
format: ComfyUI Safetensors (Pruned INT8/FP8 + TE/VAE + Turbo LoRA + ControlNet)
size: 144.6 GiB
vramTier: 16-24gb
vramLabel: 16–24 GB 显存 + 32–64 GB 系统内存
offlineReady: ready
gated: false
summary: ComfyUI 官方重打包的 MiniMax-H3 音画同步视频主力套件（含 Pruned INT8/FP8、共享编码器/VAE、4/8 步 Turbo LoRA 与 ControlNet 2.0）。
tags:
- ComfyUI
- Video Generation
- Audio-Video
- INT8
- FP8
---

# Comfy-Org-MiniMax-H3 离线部署指南

> **官方下载源**：[https://huggingface.co/Comfy-Org/MiniMax-H3](https://huggingface.co/Comfy-Org/MiniMax-H3)

## 1. 核心规格与跨仓共享枢纽
- **主模型（`diffusion_models/`）**：`fl2va`（文生/首尾帧）与 `ref2va`（多参考）各含 `pruned_int8_convrot`（**画质首选，需 PyTorch `cu130`**）与 `pruned_fp8_scaled`（旧驱动 `cu126` 兼容版）。
- **共享组件中心**：本仓的 `text_encoders/`（`qwen3vl_32b_..._nvfp4_awq` 14.6 GiB 消费卡首选，30/40/50 系通吃；及 `int8_convrot`）与 `vae/`（`video_vae_fp16` + `audio_vae_fp32`）通过根目录 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 供 [`H3-Image`](./Comfy-Org-MiniMax-H3-Image.md) 和两个 H3 GGUF 仓零拷贝共享。

## 2. 推荐离线运行步骤（ComfyUI `v0.49.0+`）
1. 将仓库根目录 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 复制至 `ComfyUI/` 并把 `base_path:` 指向本地模型库根目录。
2. 启动 ComfyUI（Windows 跑 `int8_convrot` 需用 `cu130` 便携包；Linux/macOS 设置 `export HF_HUB_OFFLINE=1` 后运行 `python main.py`）。
3. 打开 **Templates** 搜索 `MiniMax H3`，选定主模型、`qwen3vl_32b_minimax_h3_nvfp4_awq`、`video_vae_fp16` 与 `audio_vae_fp32`，串联 `loras/minimax_h3_fl2v_turbo_4step...` 后仅需 **4 步 + `CFG = 1.0`** 即可出片。

## 3. 官方核实参数与避坑
- **`int8_convrot` 报错回退**：若显卡驱动低于 CUDA 13 或在 macOS MPS 上运行，改选 `pruned_fp8_scaled` 或改用 [`MiniMax-H3-GGUF-Unsloth`](./MiniMax-H3-GGUF-Unsloth.md)。
- **24 GB 显存防爆**：文本编码器优先选 14.6 GiB 的 `nvfp4_awq`，ComfyUI 会在编码结束后自动卸载编码器再加载视频 DiT。
