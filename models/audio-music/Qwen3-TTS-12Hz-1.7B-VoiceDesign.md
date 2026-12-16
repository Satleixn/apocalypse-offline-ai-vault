---
slug: Qwen3-TTS-12Hz-1.7B-VoiceDesign
title: Qwen3-TTS-12Hz-1.7B-VoiceDesign
repo: Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign
officialUrl: https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign
extraUrls:
- https://github.com/QwenLM/Qwen3-TTS
category: audio-music
subcategory: 纯文本描述凭空创造新音色 · TTS
format: Safetensors BF16 (Apache 2.0)
size: 4.2 GiB
vramTier: 8gb
vramLabel: 6–8 GB 显存（RTX 3060/4060+ 或 16 GB Apple Silicon Mac）
offlineReady: env
gated: false
summary: 零参考音频，直接用文字描述人物性别、年龄、音色质感与情绪设定凭空“捏”出专属虚拟角色声线。
tags:
- TTS
- Voice Design
- Qwen3-TTS
- Creative
- Apache-2.0
---

# Qwen3-TTS-12Hz-1.7B-VoiceDesign 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign)（推理库：[QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)）

## 1. 核心规格与固定音色连招
- **捏声线 + 锁声线连招**：先用本模型凭文字描述生成一段 5 秒最满意的角色干声（如 `captain_ref.wav`），再将该音频作为参考喂给 [`Qwen3-TTS-12Hz-1.7B-Base`](./Qwen3-TTS-12Hz-1.7B-Base.md)，即可在整部有声书或游戏中 100% 锁定同一虚拟角色音色！

## 2. 推荐离线启动命令（Win / Linux / macOS Python）
```python
import os, torch, soundfile as sf
os.environ["HF_HUB_OFFLINE"] = "1"
from qwen_tts import Qwen3TTSModel

device = "cuda:0" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
model = Qwen3TTSModel.from_pretrained(
    "/path/to/ai-vault/Qwen3-TTS-12Hz-1.7B-VoiceDesign",
    device_map=device,
    dtype=torch.bfloat16 if device != "cpu" else torch.float32,
)

wavs, sr = model.generate_voice_design(
    text="各部门注意，备用离线能源系统已完成自检，随时可以接管。",
    language="Chinese",
    instruct="低沉有磁性的中年男性声音，冷静克制、吐字清晰，带有指挥官的威严感。",
)
sf.write("voice_design_out.wav", wavs[0], sr)
```

## 3. 提示词与避坑
- **描述四要素**：在 `instruct` 中同时写明「性别年龄 + 音调质感 + 语速节奏 + 情绪场景」效果最佳；单次生成间音色微幅浮动属正常采样现象，长篇配音请配合 `Base` 模型锁定声纹。
