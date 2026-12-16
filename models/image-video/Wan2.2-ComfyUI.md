---
slug: Wan2.2-ComfyUI
title: Wan2.2-ComfyUI
repo: Comfy-Org/Wan-2.2
officialUrl: https://huggingface.co/Comfy-Org/Wan-2.2
extraUrls:
- https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B
- https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B
- https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B
category: image-video
subcategory: 阿里视频生成全家桶 · 5B + 14B MoE
format: ComfyUI Safetensors (5B FP16 + 14B FP16 母本 & FP8 + 4-step LoRA)
size: 192.0 GiB
vramTier: 16-24gb
vramLabel: TI2V-5B 仅需 12–16 GB 显存；14B FP8 需 16–24 GB 显存 + 32 GB 内存
offlineReady: ready
gated: false
summary: Wan 2.2 视频生成完整重打包套件（含 TI2V-5B 轻量全能版、I2V/T2V-A14B 高低噪双专家 FP16 母本与 FP8 及 4 步加速 LoRA）。
tags:
- Wan2.2
- Video Generation
- MoE
- ComfyUI
- FP16/FP8
---

# Wan2.2-ComfyUI 离线部署指南

> **官方下载源**：[https://huggingface.co/Comfy-Org/Wan-2.2](https://huggingface.co/Comfy-Org/Wan-2.2)（上游原版：[TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) · [I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) · [T2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-T2V-A14B)）

## 1. 核心配对规则（⚠️ 防配错 VAE 与高低噪 LoRA）
| 模式 | 主模型（`diffusion_models/`） | 必配专属 VAE（`vae/`） | 4 步加速 LoRA（`loras/`） |
| :--- | :--- | :--- | :--- |
| **TI2V-5B（12–16G 轻量文/图生视频）** | `wan2.2_ti2v_5B_fp16` (9.3 GiB) | **`wan2.2_vae.safetensors`** | 无需（原生极快） |
| **I2V-A14B（图生视频高低噪双专家）** | `wan2.2_i2v_{high,low}_noise_14B_fp8_scaled`（或 `fp16` 母本） | **`wan_2.1_vae.safetensors`** | `wan2.2_i2v_lightx2v_4steps_lora_v1_{high,low}_noise` |
| **T2V-A14B（文生视频高低噪双专家）** | `wan2.2_t2v_{high,low}_noise_14B_fp8_scaled`（或 `fp16` 母本） | **`wan_2.1_vae.safetensors`** | `wan2.2_t2v_lightx2v_4steps_lora_v1.1_{high,low}_noise` |

- **共享文本编码器**：消费卡选 `umt5_xxl_fp8_e4m3fn_scaled`（6.3 GiB），大显存/macOS MPS 选 `umt5_xxl_fp16`（10.6 GiB）。

## 2. 推荐离线运行步骤（ComfyUI `v0.49.0+`）
1. 配置 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 后启动 ComfyUI，在 **Templates** 搜索 `Wan 2.2` 选择 `5B` 或 `14B I2V / T2V` 官方内置双采样模板。
2. 14B 模式下给 High Noise / Low Noise 节点分别挂上对应的 `lightx2v_4steps` LoRA，总步数可从 25 步直降至 **4–8 步（`CFG = 1.0`）**。

## 3. 避坑要点
- **口诀「5B 用 2.2 VAE，14B 用 2.1 VAE」**：选反会直接报维度不匹配或解码全花屏；`i2v`/`t2v` 与 `high`/`low` 的 4 个加速 LoRA 也必须严格一一对应。
