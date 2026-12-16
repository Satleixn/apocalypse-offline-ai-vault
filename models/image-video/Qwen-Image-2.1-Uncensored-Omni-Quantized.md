---
slug: Qwen-Image-2.1-Uncensored-Omni-Quantized
title: Qwen-Image-2.1-Uncensored-Omni-Quantized
repo: chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized
officialUrl: https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized
extraUrls:
- https://huggingface.co/Comfy-Org/Qwen-Image-2.1
category: image-video
subcategory: 中英文字排版与全能改图 · 全量化合集
format: ComfyUI Safetensors (BF16 / INT8 / FP8) & GGUF (Q4~Q8)
size: 86.8 GiB
vramTier: 8gb
vramLabel: Q4_K_M / Q5_K_M 仅需 8–12 GB 显存；INT8 / FP8 / Q8_0 适配 16–24 GB
offlineReady: ready
gated: false
summary: Qwen-Image 2.1 去审查文生图与语义改图全精度合集（中英文海报文字渲染极强，8G 显存即可 4/8 步极速出图）。
tags:
- Qwen-Image
- Text Rendering
- Image Edit
- GGUF
- 8GB VRAM
---

# Qwen-Image-2.1-Uncensored-Omni-Quantized 离线部署指南

> **官方下载源**：[https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized](https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized)（必配编码器与 VAE 见 [`Qwen-Image-2.1-Base-Companion`](./Qwen-Image-2.1-Base-Companion.md)）

## 1. 核心规格与精度选型
- **8–12 GB 显存**：选 `qwen-image-2.1-step90000-Q4_K_M.gguf`（4.2 GiB）或 `Q5_K_M.gguf`（4.9 GiB，配合 `UnetLoaderGGUF`）。
- **16–24 GB 显存（画质首选）**：选 `INT8-ConvRot-comfy.safetensors`（6.8 GiB，需 `cu130`）、`FP8-comfy.safetensors`（6.6 GiB）或 `Q8_0.gguf`（7.2 GiB）；**避开 `NVFP4-comfy`**（上游实测画质劣化明显）。
- **必配底座组件**：本仓仅含 DiT 主权重与 4-step LoRA，必须配合 [`Qwen-Image-2.1-Base-Companion`](./Qwen-Image-2.1-Base-Companion.md) 中的 `qwen3vl_8b` 编码器、`qwen_image_2.1_vae_bf16` 及 `8-step` LoRA。

## 2. 推荐离线运行步骤（ComfyUI `v0.49.0+`）
1. 放置 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 启动 ComfyUI，将本仓 `ComfyUI_workflows/` 中的 `8step-t2i`（文生图）或 `8step-i2i`（改图）JSON 拖入画布。
2. 挂载 `chatrlabs-omni-turbo-8step-fp32`（或 `4step`）LoRA（强度 `1.0`），采样设为 **`Steps = 8`（或 `4`）、`CFG = 1.0`**（不挂加速 LoRA 原速模式为 `Steps = 35, CFG = 5.0`）。

## 3. 官方铁律避坑
- **必须关闭 VAE Tiling！** 上游模型卡明确警告分块解码（`VAEDecodeTiled`）会导致画面出现**明显垂直彩色条纹**，请一律使用标准 `VAEDecode`。
