---
slug: Qwen-Image-2.1-Base-Companion
title: Qwen-Image-2.1-Base-Companion
repo: Comfy-Org/Qwen-Image-2.1
officialUrl: https://huggingface.co/Comfy-Org/Qwen-Image-2.1
extraUrls:
- https://huggingface.co/Qwen/Qwen-Image-2.1
- https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-LoRA-v0.1
category: image-video
subcategory: Qwen-Image 2.1 必配编码器与 VAE 底座
format: ComfyUI Safetensors (BF16/INT8 TE + VAE + 8-step LoRA + Tokenizer)
size: 27.6 GiB
vramTier: 8gb
vramLabel: INT8 编码器 (8.7 GiB) 适配 8–16 GB 显存；BF16 编码器 (16.3 GiB) 适配 24 GB+
offlineReady: ready
gated: false
summary: 为 Qwen-Image-2.1 配套归档的 Qwen3-VL-8B 文本编码器（BF16/INT8）、专属 VAE、8-step Turbo LoRA 与 Diffusers 分词器。
tags:
- Qwen-Image
- Companion
- Text Encoder
- VAE
- ComfyUI
---

# Qwen-Image-2.1-Base-Companion 离线部署说明

> **官方下载源**：
> - ComfyUI 编码器与 VAE：[https://huggingface.co/Comfy-Org/Qwen-Image-2.1](https://huggingface.co/Comfy-Org/Qwen-Image-2.1)
> - Diffusers 分词与调度器：[https://huggingface.co/Qwen/Qwen-Image-2.1](https://huggingface.co/Qwen/Qwen-Image-2.1)
> - 8-step Turbo LoRA：[https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-LoRA-v0.1](https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-LoRA-v0.1)

## 1. 组件清单与联动职责
- **`text_encoders/`**：`qwen3vl_8b_int8_convrot.safetensors`（8.7 GiB，消费卡省显存主力，需 `cu130`）与 `qwen3vl_8b_bf16.safetensors`（16.3 GiB，无损母本及旧驱动/macOS 兼容版）。
- **`vae/` & `loras/`**：`qwen_image_2.1_vae_bf16.safetensors`（644 MiB）与 `chatrlabs-omni-turbo-8step-fp32.safetensors`（640 MiB）。
- **`diffusers-base/`**：保留官方 `Qwen/Qwen-Image-2.1` 的 `processor/`（含 `tokenizer.json`、`chat_template.jinja`）与 `scheduler/`，供 Python Diffusers 离线管线调用。

## 2. 使用方式与避坑
- **自动挂载无需手拷**：通过仓库根目录 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 即可与 [`Qwen-Image-2.1-Uncensored-Omni-Quantized`](./Qwen-Image-2.1-Uncensored-Omni-Quantized.md) 自动组合出图。
- **旧驱动回退**：若 `cu126` 环境加载 `int8_convrot` 编码器报错，切换至同目录 `qwen3vl_8b_bf16.safetensors` 并给 ComfyUI 加 `--lowvram`（编码后自动释放显存）。
