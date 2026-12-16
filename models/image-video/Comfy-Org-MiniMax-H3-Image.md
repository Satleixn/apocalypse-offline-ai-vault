---
slug: Comfy-Org-MiniMax-H3-Image
title: Comfy-Org-MiniMax-H3-Image
repo: Comfy-Org/MiniMax-H3-Image
officialUrl: https://huggingface.co/Comfy-Org/MiniMax-H3-Image
extraUrls:
- https://huggingface.co/unsloth/MiniMax-H3-Image-GGUF
- https://huggingface.co/MiniMaxAI/MiniMax-H3-Image-PE
category: image-video
subcategory: 6 步蒸馏文生图与精准改图 · 全精度套件
format: ComfyUI Safetensors (BF16 母本 + INT8 + W4A8) & GGUF Q4_K_M
size: 97.8 GiB
vramTier: 16-24gb
vramLabel: W4A8 / GGUF Q4_K_M 适配 16–24 GB 显存；BF16 母本需 48 GB+
offlineReady: ready
gated: false
summary: MiniMax H3 Image 文生图、语义改图与角色替换全套（6 步极速出图，含 BF16 母本、INT8、W4A8、GGUF 及官方 PE 提示词扩写器）。
tags:
- Image Generation
- Image Edit
- ComfyUI
- MiniMax
- GGUF
---

# Comfy-Org-MiniMax-H3-Image 离线部署指南

> **官方下载源**：
> - 主库（BF16 / INT8 / W4A8 / VAE / PE）：[https://huggingface.co/Comfy-Org/MiniMax-H3-Image](https://huggingface.co/Comfy-Org/MiniMax-H3-Image)
> - GGUF 补充（`Q4_K_M`）：[https://huggingface.co/unsloth/MiniMax-H3-Image-GGUF](https://huggingface.co/unsloth/MiniMax-H3-Image-GGUF)
> - 官方提示词扩写模板：[https://huggingface.co/MiniMaxAI/MiniMax-H3-Image-PE](https://huggingface.co/MiniMaxAI/MiniMax-H3-Image-PE)

## 1. 核心规格与档位挑选
- **主模型 4 选 1**：16–24 GB 显卡选 `pruned_w4a8`（11.7 GiB）或 `Q4_K_M.gguf`（11.9 GiB，macOS/旧卡兼容最好）；24 GB+ CUDA 13 显卡选 `pruned_int8_convrot`（19.5 GiB）；`pruned_bf16`（37.5 GiB）留作无损母本。
- **共享编码器**：主文本编码器与 [`Comfy-Org-MiniMax-H3`](./Comfy-Org-MiniMax-H3.md) 完全同源（通过 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 直接复用 `qwen3vl_32b_minimax_h3_nvfp4_awq` 或 `Q4_K_M.gguf`）；另附 `qwen3.8_27b_minimax_h3_image_pe_w4a8_gptq` 可选提示词扩写器。

## 2. 推荐离线运行步骤（ComfyUI `v0.49.0+`）
1. 放置 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 启动 ComfyUI，在 **Templates** 中选择 `MiniMax-H3-Image: Text to Image` 或 `Image Edit`。
2. 选用对应显存档位的主模型、共享 `qwen3vl_32b` 编码器与本目录专属 **`minimax_h3_image_vae_fp16.safetensors`**，默认 **6 步 + `CFG = 1.0`** 出图。

## 3. 避坑要点
- **严禁混用视频 VAE**：若误选了视频版的 `minimax_h3_video_vae_fp16` 会导致通道数报错或出图全灰，生图必须选 **`minimax_h3_image_vae_fp16`**！
