---
slug: Kokoro-82M
title: Kokoro-82M
repo: hexgrad/Kokoro-82M
officialUrl: https://huggingface.co/hexgrad/Kokoro-82M
extraUrls:
- https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
category: audio-music
subcategory: 82M 超轻 CPU 极速语音合成 · TTS
format: PyTorch (.pth + 54 音色) & sherpa-onnx 自包含离线包
size: 0.7 GiB
vramTier: 8gb
vramLabel: 纯 CPU 超实时运行（仅占 ~500 MB 内存，零显卡门槛）
offlineReady: ready
gated: false
summary: 仅 82M 参数却媲美商业播报质量的极速轻量 TTS（Apache 2.0，内置 50+ 音色），配合 sherpa-onnx 归档包可 100% 免 Python 零联网发声。
tags:
- TTS
- 82M
- CPU Friendly
- sherpa-onnx
- Apache-2.0
---

# Kokoro-82M 离线部署指南

> **官方下载源**：
> - Hugging Face PyTorch 原版：[https://huggingface.co/hexgrad/Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M)
> - 断网免依赖推荐包（`kokoro-multi-lang-v1_1.tar.bz2`）：[k2-fsa/sherpa-onnx TTS Models Releases](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models)

## 1. 断网最稳路线说明（⚠️ 避开 `misaki` / `spacy` 联网拉词典坑）
- PyTorch 原版 `kokoro` 运行时依赖 `misaki`、`spacy`（`en_core_web_sm`）与系统 `espeak-ng`，断网裸机极易报错；**强烈建议同步保存 `sherpa-onnx` 可执行程序与 `kokoro-multi-lang-v1_1.tar.bz2`（348 MiB，已内嵌 ONNX 权重、103 个中英音色、词典与 `espeak-ng-data`）**，纯 CPU 一条命令即跑。

## 2. 推荐离线启动命令（Win / Linux / macOS `sherpa-onnx`）
```bash
# --sid 0~102 切换不同英文/中文男女音色
sherpa-onnx-offline-tts \
  --kokoro-model=./kokoro-multi-lang-v1_1/model.onnx \
  --kokoro-voices=./kokoro-multi-lang-v1_1/voices.bin \
  --kokoro-tokens=./kokoro-multi-lang-v1_1/tokens.txt \
  --kokoro-data-dir=./kokoro-multi-lang-v1_1/espeak-ng-data \
  --kokoro-dict-dir=./kokoro-multi-lang-v1_1/dict \
  --kokoro-lexicon=./kokoro-multi-lang-v1_1/lexicon-us-en.txt,./kokoro-multi-lang-v1_1/lexicon-zh.txt \
  --sid=0 --output-filename=./kokoro_out.wav \
  "Hello! Kokoro is running completely offline. 你好，离线语音合成正常。"
```

## 3. PyTorch 原版离线调用避坑
- 若在已有完整离线 Python 环境中调用原版 `.pth`，初始化 `KModel(config=..., model=...)` 与 `voice=.../af_heart.pt` 时**必须显式传入本地文件路径**，切勿只传音色短名触发联网下载。
