---
slug: VoxCPM2
title: VoxCPM2
repo: openbmb/VoxCPM2
officialUrl: https://huggingface.co/openbmb/VoxCPM2
extraUrls:
- https://github.com/OpenBMB/VoxCPM
category: audio-music
subcategory: 无 Tokenizer 端到端高自然度语音 · TTS
format: Safetensors + AudioVAE (4.6 GiB)
size: 4.6 GiB
vramTier: 8gb
vramLabel: 8–10 GB 显存（RTX 3060 12G / 4070+ / 16 GB Mac）
offlineReady: env
gated: false
summary: 面壁智能 OpenBMB 无离散 Tokenizer 端到端连续表征 TTS 2.0，呼吸感与自然度极高，支持括号内嵌声线描述与零样本克隆。
tags:
- TTS
- VoxCPM2
- OpenBMB
- Tokenizer-Free
- Voice Cloning
---

# VoxCPM2 离线部署指南

> **官方下载源**：
> - 模型权重：[https://huggingface.co/openbmb/VoxCPM2](https://huggingface.co/openbmb/VoxCPM2)
> - 官方推理包（`voxcpm`）：[https://github.com/OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)

## 1. 核心规格与括号控声语法
- 内含 `model.safetensors`（4.27 GiB）与 `audiovae.pth`（360 MiB）。无需参考音频时，可直接在句首用括号写入声线设定，如 `"(A young woman, gentle and warm voice)你好，欢迎收听本地离线节目。"`。

## 2. 推荐离线启动命令（⚠️ 断网必加 `load_denoiser=False`）
```python
import os, soundfile as sf
os.environ["HF_HUB_OFFLINE"] = "1"
from voxcpm import VoxCPM

# 关键：默认 load_denoiser=True 会尝试联网拉取外部 zipenhancer 降噪模型，断网必须显式设为 False！
model = VoxCPM.from_pretrained("/path/to/ai-vault/VoxCPM2", load_denoiser=False)

wav = model.generate(
    text="(A calm male narrator, clear studio voice)这是在完全断网环境下由 VoxCPM2 端到端生成的语音。",
    cfg_value=2.0,
    inference_timesteps=10,
)
sf.write("voxcpm2_out.wav", wav, model.tts_model.sample_rate)
```
*(零样本克隆只需在 `generate()` 中追加 `prompt_wav_path="ref.wav", prompt_text="参考音频对应文字"`。)*

## 3. 官方核实参数与避坑
- **头号断网杀手 `load_denoiser=False`**：漏写该参数在拔网线环境下必报连接超时；关闭内置降噪后，做声音克隆时请传入干净无底噪的参考干声，保持 `cfg_value=2.0, inference_timesteps=10`。
