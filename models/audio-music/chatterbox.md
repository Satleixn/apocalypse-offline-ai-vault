---
slug: chatterbox
title: chatterbox
repo: ResembleAI/chatterbox
officialUrl: https://huggingface.co/ResembleAI/chatterbox
extraUrls:
- https://github.com/resemble-ai/chatterbox
category: audio-music
subcategory: 23 语种高表现力情感语音克隆 · TTS
format: Safetensors (英文原版 + 23 语种 Multilingual V3)
size: 12.9 GiB
vramTier: 8gb
vramLabel: 4–6 GB 显存（RTX 3060+ / Apple Silicon Mac MPS）
offlineReady: env
gated: false
summary: Resemble AI 开源 0.5B 情感语音克隆模型（MIT 协议），支持 23 语种零样本克隆、副语言笑声叹气及情绪夸张度滑块调节。
tags:
- TTS
- Voice Cloning
- Emotion
- 23 Languages
- MIT
---

# chatterbox 离线部署指南

> **官方下载源**：
> - 模型权重：[https://huggingface.co/ResembleAI/chatterbox](https://huggingface.co/ResembleAI/chatterbox)
> - 官方推理源码：[https://github.com/resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)

## 1. 核心规格与离线要点
- **双套权重齐备**：包含英文高表现力原版（`t3_cfg`）与 23 语种多语版（`t3_mtl23ls_v3`、`s3gen_v3`、`ve`、`mtl_tokenizer.json`）。
- **强制本地加载接口**：离线调用**必须使用 `.from_local(local_dir)`**，切勿调用 `.from_pretrained()`（后者会强制请求网络）。

## 2. 推荐离线启动命令（Win / Linux / macOS Python）
```python
import os, torch, torchaudio as ta
os.environ["HF_HUB_OFFLINE"] = "1"
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

device = "cuda" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
mtl = ChatterboxMultilingualTTS.from_local("/path/to/ai-vault/chatterbox", device=device)

wav = mtl.generate(
    "你好，这是 Chatterbox 多语种模型在离线环境下的语音克隆测试。",
    language_id="zh",
    audio_prompt_path="ref_5sec.wav",  # 可选 5~10 秒干声克隆；不传则用默认音色
    exaggeration=0.5,                  # 情绪张力：0.2 平静 ~ 0.8 戏剧化表达
    cfg_weight=0.5,
)
ta.save("chatterbox_out.wav", wav, mtl.sr)
```

## 3. 常见避坑
- **`perth` 水印库缺包绕过**：若极简离线环境未装 `resemble-perth` 报错，将 `chatterbox` 源码中的 `self.watermarker` 替换为 `DummyWatermarker()` 即可无损运行；跨语种克隆时可将 `cfg_weight` 降至 `0.3` 减轻原语口音。
