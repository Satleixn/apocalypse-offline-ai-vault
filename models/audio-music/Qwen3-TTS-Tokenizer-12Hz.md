---
slug: Qwen3-TTS-Tokenizer-12Hz
title: Qwen3-TTS-Tokenizer-12Hz
repo: Qwen/Qwen3-TTS-Tokenizer-12Hz
officialUrl: https://huggingface.co/Qwen/Qwen3-TTS-Tokenizer-12Hz
extraUrls:
- https://github.com/QwenLM/Qwen3-TTS
category: audio-music
subcategory: 12Hz 超低帧率高保真音频编解码器
format: Safetensors (独立 Speech Tokenizer)
size: 0.6 GiB
vramTier: 8gb
vramLabel: 2 GB 显存 或 4 GB 内存纯 CPU
offlineReady: env
gated: false
summary: Qwen3-TTS 配套 12Hz 离散语音编解码器，用于音频与离散 Token 互转，或为第三方离线推理引擎提供显式本地 Tokenizer 路径。
tags:
- Audio Tokenizer
- 12Hz
- Qwen3-TTS
- Codec
---

# Qwen3-TTS-Tokenizer-12Hz 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-TTS-Tokenizer-12Hz](https://huggingface.co/Qwen/Qwen3-TTS-Tokenizer-12Hz)

## 1. 何时需要单独使用本仓库？
- 日常文字转语音直接运行 [`Base`](./Qwen3-TTS-12Hz-1.7B-Base.md) / [`CustomVoice`](./Qwen3-TTS-12Hz-1.7B-CustomVoice.md) / [`VoiceDesign`](./Qwen3-TTS-12Hz-1.7B-VoiceDesign.md) 即可（其权重已内嵌解码器）；本独立仓库用于 ① 离线音频离散化压缩与数据集预处理；② `vLLM-Omni` 等外部引擎要求显式传入本地 `speech_tokenizer` 路径时免联网加载。

## 2. 推荐离线调用示例（Win / Linux / macOS Python）
```python
import os, soundfile as sf
os.environ["HF_HUB_OFFLINE"] = "1"
from qwen_tts import Qwen3TTSTokenizer

tokenizer = Qwen3TTSTokenizer.from_pretrained("/path/to/ai-vault/Qwen3-TTS-Tokenizer-12Hz", device_map="auto")
codes = tokenizer.encode("input.wav")
wavs, sr = tokenizer.decode(codes)
sf.write("reconstructed.wav", wavs[0], sr)
```

## 3. 避坑要点
- 读取非 `.wav` 压缩音频（如 `.mp3` / `.m4a`）需系统已配置离线 `ffmpeg`。
