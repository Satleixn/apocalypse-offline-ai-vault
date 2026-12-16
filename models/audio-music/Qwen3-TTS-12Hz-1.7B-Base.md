---
slug: Qwen3-TTS-12Hz-1.7B-Base
title: Qwen3-TTS-12Hz-1.7B-Base
repo: Qwen/Qwen3-TTS-12Hz-1.7B-Base
officialUrl: https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base
extraUrls:
- https://github.com/QwenLM/Qwen3-TTS
category: audio-music
subcategory: 3 秒极速零样本声音克隆主力 · TTS
format: Safetensors BF16 (Apache 2.0)
size: 4.2 GiB
vramTier: 8gb
vramLabel: 6–8 GB 显存（RTX 3060/4060+ 或 16 GB Apple Silicon Mac）
offlineReady: env
gated: false
summary: Qwen3-TTS 1.7B 零样本声音克隆主力（仅需 3 秒参考音频即可高还原克隆中/英/日/韩等 10 语种，首包流式延迟 <100ms）。
tags:
- TTS
- Voice Cloning
- Qwen3-TTS
- Streaming
- Apache-2.0
---

# Qwen3-TTS-12Hz-1.7B-Base 离线部署指南

> **官方下载源**：
> - 模型权重：[https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base)
> - 官方推理包（`qwen-tts`）：[https://github.com/QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)

## 1. Qwen3-TTS 系列分工
- **`Base`（本模型）**：**3 秒零样本声音克隆主力**；内置精品音色+情绪控制请用 [`CustomVoice`](./Qwen3-TTS-12Hz-1.7B-CustomVoice.md)；纯文本凭空创造新角色声线请用 [`VoiceDesign`](./Qwen3-TTS-12Hz-1.7B-VoiceDesign.md)。

## 2. 推荐离线启动命令（Python 脚本 / 本地 Web 面板）
```python
import os, torch, soundfile as sf
os.environ["HF_HUB_OFFLINE"] = "1"
from qwen_tts import Qwen3TTSModel

device = "cuda:0" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
model = Qwen3TTSModel.from_pretrained(
    "/path/to/ai-vault/Qwen3-TTS-12Hz-1.7B-Base",
    device_map=device,
    dtype=torch.bfloat16 if device != "cpu" else torch.float32,
)

wavs, sr = model.generate_voice_clone(
    text="你好，这是一段完全在本地离线合成的零样本克隆语音。",
    language="Chinese",
    ref_audio="ref_3sec.wav",
    ref_text="参考音频中实际说出的逐字对应文本。",
)
sf.write("clone_out.wav", wavs[0], sr)
```
*(一键启动本地可视化网页：`HF_HUB_OFFLINE=1 qwen-tts-demo /path/to/ai-vault/Qwen3-TTS-12Hz-1.7B-Base --ip 127.0.0.1 --port 8000`。)*

## 3. 官方核实参数与避坑
- **克隆保真关键**：`ref_text` 必须与 3–10 秒干声 `ref_audio` 逐字一致（若无参考文本可传 `x_vector_only_mode=True`）；Windows 未装 `flash-attn` 时切勿传 `attn_implementation="flash_attention_2"`。
