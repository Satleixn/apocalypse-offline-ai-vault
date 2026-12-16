---
slug: whisper-large-v3
title: whisper-large-v3
repo: openai/whisper-large-v3
officialUrl: https://huggingface.co/openai/whisper-large-v3
extraUrls: []
category: audio-music
subcategory: 99 语种最高精度转录与跨语直译 · ASR
format: Safetensors FP16 (2.88 GiB 主权重)
size: 2.9 GiB (全仓含 FP32/Flax 共 23 GiB)
vramTier: 8gb
vramLabel: 4–6 GB 显存 或 8 GB 内存纯 CPU
offlineReady: env
gated: false
summary: OpenAI Whisper Large V3 完整精度原版，擅长重口音、嘈杂录音识别，并独占“任意语种音频直接离线翻译为英文”能力。
tags:
- ASR
- Whisper
- Translation
- 99 Languages
---

# whisper-large-v3 离线部署指南

> **官方下载源**：[https://huggingface.co/openai/whisper-large-v3](https://huggingface.co/openai/whisper-large-v3)

## 1. 核心规格与选型要点
- **何时选完整 V3 而非 Turbo**：① 重噪声/强方言口音极限识别；② 需要 `task="translate"` 将外语音频直接离线译为英文文本。若只需拉取精简文件，仅下载 `model.safetensors`（2.88 GiB FP16）与根目录 JSON/分词文件即可，无需拉齐冗余的 `fp32`/`flax` 备份。

## 2. 推荐离线启动命令（Win / Linux / macOS `transformers`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from transformers import AutoModelForSpeechSeq2Seq, AutoProcessor, pipeline

model_dir = "/path/to/ai-vault/whisper-large-v3"
device = "cuda:0" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
dtype = torch.float16 if device != "cpu" else torch.float32

model = AutoModelForSpeechSeq2Seq.from_pretrained(model_dir, torch_dtype=dtype, low_cpu_mem_usage=True, use_safetensors=True, local_files_only=True).to(device)
processor = AutoProcessor.from_pretrained(model_dir, local_files_only=True)
pipe = pipeline("automatic-speech-recognition", model=model, tokenizer=processor.tokenizer,
                feature_extractor=processor.feature_extractor, chunk_length_s=30, batch_size=8,
                torch_dtype=dtype, device=device)

# task 可选 "transcribe"（原语转录）或 "translate"（直译英文）
res = pipe("meeting.mp3", generate_kwargs={"language": "chinese", "task": "transcribe"}, return_timestamps=True)
print(res["text"])
```

## 3. 避坑要点
- **长音频与解码依赖**：读取 `.mp3`/`.m4a`/`.mp4` 需系统已装离线 `ffmpeg`；长录音务必保留 `chunk_length_s=30` 并显式指定 `language` 防止静音段幻觉。
