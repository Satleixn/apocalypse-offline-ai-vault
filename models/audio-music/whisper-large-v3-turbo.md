---
slug: whisper-large-v3-turbo
title: whisper-large-v3-turbo
repo: openai/whisper-large-v3-turbo
officialUrl: https://huggingface.co/openai/whisper-large-v3-turbo
extraUrls:
- https://huggingface.co/ggerganov/whisper.cpp
category: audio-music
subcategory: 日常主力极速语音转字幕 · ASR
format: Safetensors FP16 + whisper.cpp 单文件 GGML
size: 3.0 GiB
vramTier: 8gb
vramLabel: 2–4 GB 显存 或 4 GB 内存纯 CPU 全平台超实时转录
offlineReady: ready
gated: false
summary: 比 Large V3 快 4–6 倍的日常离线语音转文字主力，搭配 ggml-large-v3-turbo.bin 与 whisper.cpp 可零 Python 一条命令直出 SRT 字幕。
tags:
- ASR
- Whisper
- whisper.cpp
- SRT
- Zero-Python
---

# whisper-large-v3-turbo 离线部署指南

> **官方下载源**：
> - Hugging Face 原版：[https://huggingface.co/openai/whisper-large-v3-turbo](https://huggingface.co/openai/whisper-large-v3-turbo)
> - 零 Python 单文件 `ggml-large-v3-turbo.bin`：[https://huggingface.co/ggerganov/whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp)

## 1. 核心规格与双格式建议
- **零 Python 极速路线（推荐）**：下载 `ggml-large-v3-turbo.bin`（1.51 GiB）配合 [`whisper.cpp`](https://github.com/ggml-org/whisper.cpp/releases) 独立二进制，任意电脑秒出 `.srt` 时间轴字幕。
- **Python 管线路线**：使用原仓 `model.safetensors`（1.51 GiB）配合 `transformers` + `ffmpeg` 直接转录 MP3/MP4 长录音。

## 2. 推荐离线启动命令（Win / Linux / macOS `whisper.cpp`）
```bash
# 1. 用离线 ffmpeg 将任意音视频转为 16kHz 单声道 WAV
ffmpeg -i input.mp4 -ar 16000 -ac 1 -c:a pcm_s16le audio.wav

# 2. 一条命令输出 audio.wav.srt 字幕与 audio.wav.txt 纯文本（简体中文引导防繁体）
whisper-cli -m "/path/to/ai-vault/whisper-large-v3-turbo/ggml-large-v3-turbo.bin" \
  -f audio.wav -l zh --prompt "以下是普通话简体中文转录。" -osrt -otxt
```

## 3. 官方核实避坑
- **Turbo 版不做跨语种直译**：`whisper-large-v3-turbo` 精简了解码层，仅用于**原语种语音转文字（`transcribe`）**；若需“中文/日语录音直接翻成英文字幕”，请用完整版 [`whisper-large-v3`](./whisper-large-v3.md)。
