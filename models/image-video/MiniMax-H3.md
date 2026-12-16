---
slug: MiniMax-H3
title: MiniMax-H3
repo: MiniMaxAI/MiniMax-H3
officialUrl: https://huggingface.co/MiniMaxAI/MiniMax-H3
extraUrls: []
category: image-video
subcategory: 音画同步视频生成 · 官方 BF16 母本
format: Diffusers BF16 (FL2VA + Ref2VA 完整原版)
size: 464.2 GiB
vramTier: 256gb+
vramLabel: 原版 BF16 需 ≥2×80 GB GPU（单卡请用 Comfy-Org 或 GGUF 重打包版）
offlineReady: env
gated: false
summary: MiniMax H3 音画同步视频生成（15 秒 24FPS + 32kHz 立体声）官方全精度 BF16 母本（含 FL2VA、Ref2VA 与官方提示词手册）。
tags:
- Video Generation
- Audio-Video
- BF16
- MiniMax-H3
---

# MiniMax-H3（官方原版 BF16 母本）离线部署指南

> **官方下载源**：[https://huggingface.co/MiniMaxAI/MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3)

## 1. 核心规格与选型要点
- **目录定位**：完整未剪枝 Diffusers BF16 母本，含 `FL2VA/`（文生/首尾帧视频）、`Ref2VA/`（多参考图/音色驱动视频）及 `docs/VIDEO_PROMPT_WRITING_GUIDE_*.md` 官方提示词手册。
- **个人单卡选型**：ComfyUI 不直接读取散装 Diffusers 分片；消费级 16–24 GB 显卡请直接使用 [`Comfy-Org-MiniMax-H3`](./Comfy-Org-MiniMax-H3.md)，12–16 GB 显卡或零 Python 路线请用 [`MiniMax-H3-GGUF-Unsloth`](./MiniMax-H3-GGUF-Unsloth.md)。

## 2. 推荐离线启动命令（Linux 多卡 `SGLang` Diffusion 服务）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1

# 启动首尾帧/文生视频服务（跑多参考一致性时将 FL2VA 换为 Ref2VA）
sglang serve --model-path /path/to/ai-vault/MiniMax-H3/FL2VA --host 127.0.0.1 --port 30000
```

## 3. 避坑要点
- **有画面无声音**：确认推理管线同时加载了 `audio_vae`，且宿主机已离线安装 `ffmpeg`（详见 [`裸机断网基建清单`](../../docs/offline-infra-kit.md)）。
