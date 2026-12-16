---
slug: Image-Masters-ZImage-FLUX2Klein
title: Image-Masters-ZImage-FLUX2Klein
repo: Comfy-Org/Z-Image
officialUrl: https://huggingface.co/Comfy-Org/Z-Image
extraUrls:
- https://huggingface.co/Comfy-Org/Z-Image-Turbo
- https://huggingface.co/Comfy-Org/Flux-2-Klein-4B
category: image-video
subcategory: Apache 2.0 轻量高速生图四母本合集 · BF16
format: ComfyUI Safetensors BF16 (共享 Qwen3-4B 编码器)
size: 45.7 GiB
vramTier: 8gb
vramLabel: 8–12 GB 显存（FLUX.2-Klein-4B 4 步极速 / Z-Image-Turbo 8 步秒出图）
offlineReady: ready
gated: false
summary: Z-Image (Base/Turbo 6B) 与 FLUX.2-Klein-4B (Base/Distilled 4B) 四款 Apache 2.0 原生 BF16 母本合集，零拷贝共享 Qwen3-4B 编码器。
tags:
- Z-Image
- FLUX.2
- Apache-2.0
- BF16
- 8GB VRAM
---

# Image-Masters-ZImage-FLUX2Klein 离线部署指南

> **官方下载源**：
> - Z-Image Base：[https://huggingface.co/Comfy-Org/Z-Image](https://huggingface.co/Comfy-Org/Z-Image)
> - Z-Image Turbo：[https://huggingface.co/Comfy-Org/Z-Image-Turbo](https://huggingface.co/Comfy-Org/Z-Image-Turbo)
> - FLUX.2-Klein-4B（含 Base & Distilled）：[https://huggingface.co/Comfy-Org/Flux-2-Klein-4B](https://huggingface.co/Comfy-Org/Flux-2-Klein-4B)

## 1. 四母本配对速查表（共享 `qwen_3_4b.safetensors` 省 15+ GiB）
| 模型定位 | 主模型（`diffusion_models/`） | 共享编码器 | 专属必配 VAE（**勿混用**） | 推荐参数 |
| :--- | :--- | :--- | :--- | :--- |
| **Z-Image-Turbo（8 步中英文字/写实）** | `z_image_turbo_bf16` (11.5 GiB) | `qwen_3_4b` (7.5 GiB) | **`ae.safetensors`** | `Steps=8, CFG=1.0` |
| **Z-Image Base（未蒸馏微调母本）** | `z_image_bf16` (11.5 GiB) | `qwen_3_4b` | **`ae.safetensors`** | `Steps=25–30, CFG=4.0` |
| **FLUX.2-Klein-4B（4 步极速写实）** | `flux-2-klein-4b` (7.2 GiB) | `qwen_3_4b` | **`flux2-vae.safetensors`** | `Steps=4, CFG=1.0` |
| **FLUX.2-Klein-4B Base（未蒸馏母本）** | `flux-2-klein-base-4b` (7.2 GiB) | `qwen_3_4b` | **`flux2-vae.safetensors`** | `Steps=20–30` |

## 2. 推荐离线运行与避坑（Win / Linux / macOS ComfyUI `v0.49.0+`）
- **三平台零门槛兼容**：全套均为标准原生 BF16，无需 CUDA 13，在 Windows/Linux CUDA 及 **macOS Apple Silicon MPS** 上均可打开内置 `Z-Image Turbo` 或 `FLUX.2 Klein 4B` 模板直跑。
- **防错 VAE**：Z-Image 系列配 **`ae.safetensors`**，FLUX.2-Klein 系列配 **`flux2-vae.safetensors`**，混选会导致色彩异常或报错；6–8 GB 小显存还可按 [`自量化手册`](../../docs/quantization-guide.md) 压成 ~3.5 GiB 的 `Q4_K_M` GGUF。
