---
slug: Qwen3-TTS-12Hz-1.7B-CustomVoice
title: Qwen3-TTS-12Hz-1.7B-CustomVoice
repo: Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice
officialUrl: https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice
extraUrls:
- https://github.com/QwenLM/Qwen3-TTS
category: audio-music
subcategory: 官方精品音色 + 自然语言语气控制 · TTS
format: Safetensors BF16 (Apache 2.0)
size: 4.2 GiB
vramTier: 8gb
vramLabel: 6–8 GB 显存（RTX 3060/4060+ 或 16 GB Apple Silicon Mac）
offlineReady: env
gated: false
summary: 无需准备参考录音，开箱直接调用 9 款精调中英日韩与方言音色（如 Vivian、Uncle_Fu、四川话 Eric），支持自然语言控制情绪与语速。
tags:
- TTS
- Instruct TTS
- Qwen3-TTS
- Dialect
- Apache-2.0
---

# Qwen3-TTS-12Hz-1.7B-CustomVoice 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice)（推理库：[QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)）

## 1. 核心规格与内置音色
- **免录音直出**：内置中/英/日/韩及方言共 9 大精调角色（`Vivian`、`Serena`、`Uncle_Fu`、四川话 `Eric`、北京话 `Dylan`、英文 `Ryan`/`Aiden`、日语 `Ono_Anna`、韩语 `Sohee`，可通过 `model.get_supported_speakers()` 列出）。

## 2. 推荐离线启动命令（Win / Linux / macOS Python）
```python
import os, torch, soundfile as sf
os.environ["HF_HUB_OFFLINE"] = "1"
from qwen_tts import Qwen3TTSModel

device = "cuda:0" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
model = Qwen3TTSModel.from_pretrained(
    "/path/to/ai-vault/Qwen3-TTS-12Hz-1.7B-CustomVoice",
    device_map=device,
    dtype=torch.bfloat16 if device != "cpu" else torch.float32,
)

wavs, sr = model.generate_custom_voice(
    text="欢迎收听今日离线播客，接下来为你解读关键技术要点。",
    language="Chinese",
    speaker="Vivian",
    instruct="用沉稳亲切、语速适中的播音语气朗读",
)
sf.write("custom_voice_out.wav", wavs[0], sr)
```

## 3. 避坑要点
- **分工提醒**：`CustomVoice` 专注固定音色与情绪指令控制，不含外部音频克隆头；克隆自定义人声请使用 [`Qwen3-TTS-12Hz-1.7B-Base`](./Qwen3-TTS-12Hz-1.7B-Base.md)。
