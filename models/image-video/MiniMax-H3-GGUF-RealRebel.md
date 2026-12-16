---
slug: MiniMax-H3-GGUF-RealRebel
title: MiniMax-H3-GGUF-RealRebel
repo: realrebelai/MiniMax-H3_GGUFs
officialUrl: https://huggingface.co/realrebelai/MiniMax-H3_GGUFs
extraUrls: []
category: image-video
subcategory: 未剪枝完整版视频 · ComfyUI GGUF
format: GGUF (Unpruned Q4_K_M + ComfyUI Workflows)
size: 50.6 GiB
vramTier: 16-24gb
vramLabel: 16–24 GB 显存 + 32–48 GB 内存
offlineReady: ready
gated: false
summary: 未剪枝（Unpruned）完整权重的 MiniMax-H3 Q4_K_M GGUF（自带 FL2V/REF2V 工作流 JSON），完美兼容基于原版训练的第三方 LoRA。
tags:
- MiniMax-H3
- GGUF
- Unpruned
- ComfyUI
---

# MiniMax-H3-GGUF-RealRebel 离线部署指南

> **官方下载源**：[https://huggingface.co/realrebelai/MiniMax-H3_GGUFs](https://huggingface.co/realrebelai/MiniMax-H3_GGUFs)

## 1. 核心规格与选型差异
- **为什么备未剪枝版**：含 `MiniMax-H3-FL2VA-Q4_K_M.gguf`（18.5 GiB）、`REF2VA-Q4_K_M.gguf`（18.5 GiB）、量化编码器及现成 `FL2V_(WORKFLOW).json` / `REF2V_(WORKFLOW).json`。相比 Unsloth 剪枝版（10.6 GiB），本版完整保留原版全部层键名，专治第三方微调 LoRA 在剪枝版上键名不匹配或失效的问题。
- **共享组件**：复用 [`Comfy-Org-MiniMax-H3`](./Comfy-Org-MiniMax-H3.md) 中的 `video_vae_fp16`、`audio_vae_fp32` 与官方 4/8 步 Turbo LoRA。

## 2. 推荐离线运行步骤（Win / Linux / macOS ComfyUI）
1. 在 `ComfyUI v0.49.0+` 中安装 [`ComfyUI-GGUF`](https://github.com/city96/ComfyUI-GGUF) 插件，并放入配置好 `base_path` 的 [`extra_model_paths.yaml`](../../extra_model_paths.yaml)。
2. 浏览器打开 `http://127.0.0.1:8188`，直接将本目录自带的 `FL2V_(WORKFLOW).json` 拖入画布。
3. 核对 `UnetLoaderGGUF`、`CLIPLoaderGGUF` 及双 VAE 下拉框路径无误后点击 **Run**（建议串联 Turbo LoRA，设 `CFG = 1.0`、4–8 步极速出片）。

## 3. 避坑要点
- **节点标红 `UnetLoaderGGUF not found`**：检查 `ComfyUI/custom_nodes/ComfyUI-GGUF/__init__.py` 层级是否正确并重启 ComfyUI；12 GB 小显存优先选 [`MiniMax-H3-GGUF-Unsloth`](./MiniMax-H3-GGUF-Unsloth.md)。
