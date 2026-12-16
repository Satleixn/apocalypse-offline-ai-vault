---
slug: Fun-CosyVoice3-0.5B-2512
title: Fun-CosyVoice3-0.5B-2512
repo: FunAudioLLM/Fun-CosyVoice3-0.5B-2512
officialUrl: https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512
extraUrls:
- https://github.com/QwenAudio/CosyVoice
category: audio-music
subcategory: 中文方言与情绪指令克隆标杆 · TTS
format: PyTorch / ONNX (含 Base + RL 强化权重与 BlankEN 分词器)
size: 9.1 GiB
vramTier: 8gb
vramLabel: 4–6 GB 显存（RTX 3060 / 4060+ 或 16 GB Apple Silicon Mac）
offlineReady: env
gated: false
summary: 阿里 FunAudioLLM CosyVoice 3.0（2512 版），粤语/川渝/东北/沪语等中文方言、副语言插播与跨语种 3 秒克隆表现极佳。
tags:
- TTS
- CosyVoice3
- Dialect
- Voice Cloning
- Apache-2.0
---

# Fun-CosyVoice3-0.5B-2512 离线部署指南

> **官方下载源**：
> - 模型权重：[https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512)
> - 官方推理代码（含 `Matcha-TTS` 子模块）：[https://github.com/QwenAudio/CosyVoice](https://github.com/QwenAudio/CosyVoice)

## 1. 核心规格与特长
- 内含标准权重、低错词率 RL 强化权重与内嵌 `CosyVoice-BlankEN/` 分词器，擅长多方言指令合成（粤语、四川话、东北话等）与 3 秒跨语种零样本克隆。

## 2. 推荐离线启动命令（Python 脚本 / 本地 WebUI）
```python
import os, sys, torchaudio
os.environ["HF_HUB_OFFLINE"] = "1"
sys.path.extend(["/path/to/CosyVoice", "/path/to/CosyVoice/third_party/Matcha-TTS"])
from cosyvoice.cli.cosyvoice import AutoModel

cosyvoice = AutoModel(model_dir="/path/to/ai-vault/Fun-CosyVoice3-0.5B-2512")

# 方言 / 语气指令合成（注意必须保留 <|endofprompt|> 分隔符！）
for i, out in enumerate(cosyvoice.inference_instruct2(
    "好少见啊，这家店的火锅味道真是巴适得很！",
    "You are a helpful assistant. 请用四川话开心地说这句话。<|endofprompt|>",
    "ref_prompt.wav", stream=False,
)):
    torchaudio.save(f"cosy3_out_{i}.wav", out["tts_speech"], cosyvoice.sample_rate)
```
*(启动自带网页端：`python webui.py --port 50000 --model_dir /path/to/ai-vault/Fun-CosyVoice3-0.5B-2512`。)*

## 3. 官方核实避坑
- **必带 `<|endofprompt|>`**：CosyVoice 3.0 的 `prompt_text` / `instruct_text` 必须以 `You are a helpful assistant....<|endofprompt|>` 结尾，否则模型会把指令文本本身朗读出来！
- **子模块完整性**：归档 `CosyVoice` 仓库时切勿遗漏 `third_party/Matcha-TTS`（克隆时需加 `--recursive`）。
