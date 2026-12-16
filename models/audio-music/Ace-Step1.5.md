---
slug: Ace-Step1.5
title: Ace-Step1.5
repo: ACE-Music/Ace-Step1.5
officialUrl: https://huggingface.co/ACE-Music/Ace-Step1.5
extraUrls:
- https://github.com/ACE-Music/ACE-Step-1.5
category: audio-music
subcategory: 8 步极速人声与完整编曲写歌大模型 · Music
format: Safetensors BF16 (含 Turbo DiT + 5Hz 歌词规划 LM + Audio VAE)
size: 9.4 GiB
vramTier: 8gb
vramLabel: 8–12 GB 显存（RTX 3060 12G / 4060 Ti+ / 16 GB+ Mac）
offlineReady: ready
gated: false
summary: 阶跃星辰 × ACE 开源 AI 音乐大模型 1.5，输入曲风标签与结构化歌词，8 步 Turbo 十几秒生成 2–4 分钟带清晰中英人声的完整歌曲。
tags:
- Music Generation
- Vocal
- Lyrics
- ComfyUI
- 8-Step Turbo
---

# Ace-Step1.5 离线部署指南

> **官方下载源**：
> - 模型权重：[https://huggingface.co/ACE-Music/Ace-Step1.5](https://huggingface.co/ACE-Music/Ace-Step1.5)
> - 官方代码仓：[https://github.com/ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5)

## 1. 核心规格与双路线支持
- 内置 8 步 Turbo 扩散主模型、音频 VAE 与 `acestep-5Hz-lm` 结构规划 LM，支持 `[verse]`（主歌）、`[chorus]`（副歌）、`[bridge]`（桥段）、`[instrumental]`（纯器乐间奏）标签生成 2–4 分钟完整编曲。
- **开箱即用**：`ComfyUI v0.49.0+` 已原生内置 ACE Music 工作流节点（🟢 零额外环境）；亦可配合官方 Python 仓库运行。

## 2. 推荐离线运行步骤（ComfyUI `v0.49.0+` / Python CLI）
1. **ComfyUI 路线**：配置 [`extra_model_paths.yaml`](../../extra_model_paths.yaml) 后打开 **Templates** 搜索 `ACE`，填入曲风 Tags（如 `Mandopop, warm female vocal, acoustic piano, 88 BPM`）与带 `[verse]` / `[chorus]` 的中文歌词，8 步即可出歌。
2. **Python 命令行路线**：
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
python generate.py --checkpoint_path "/path/to/ai-vault/Ace-Step1.5" \
  --prompt "upbeat lo-fi hip hop with electric piano and warm bass" --duration 90
```

## 3. 避坑要点
- 若 ComfyUI 个别新版模板要求指向子目录内的单个 `.safetensors` 文件，用系统软链接（`mklink` / `ln -s`）映射至对应目录即可，勿拆分破坏原仓文件夹结构；直出 `.mp3` 需系统已装离线 `ffmpeg`（保存 `.wav` 无需）。
