---
slug: IndexTTS-2.5
title: IndexTTS-2.5
repo: IndexTeam/IndexTTS-2.5
officialUrl: https://huggingface.co/IndexTeam/IndexTTS-2.5
extraUrls:
- https://github.com/index-tts/index-tts
category: audio-music
subcategory: 音色与情绪分离控制配音利器 · TTS
format: PyTorch / Safetensors (含 config.yaml 与全套 2.5 权重)
size: 5.1 GiB
vramTier: 8gb
vramLabel: 6–8 GB 显存（RTX 3060+ / Apple Silicon Mac）
offlineReady: env
gated: false
summary: B 站 IndexTeam 开源工业级零样本 TTS 2.5（支持中/英/日/西/阿），支持独立指定“音色参考音频”与“情绪参考音频”及精准时长控制。
tags:
- TTS
- IndexTTS
- Audiobook
- Emotion Control
- Dubbing
---

# IndexTTS-2.5 离线部署指南

> **官方下载源**：
> - 模型权重：[https://huggingface.co/IndexTeam/IndexTTS-2.5](https://huggingface.co/IndexTeam/IndexTTS-2.5)
> - 官方推理源码：[https://github.com/index-tts/index-tts](https://github.com/index-tts/index-tts)

## 1. 核心规格与杀手级特性
- **音色与情绪解耦**：可将播音员的“声纹参考音频（`spk_audio_prompt`）”与另一段戏剧化的“情绪参考音频（`emo_audio_prompt`）”分离组合，中文长句韵律停顿与多音字准确率在有声书场景口碑极高。

## 2. 推荐离线启动命令（Win / Linux / macOS Python）
```python
import os
os.environ["HF_HUB_OFFLINE"] = "1"
from indextts.infer_v2_5 import IndexTTS2

model_dir = "/path/to/ai-vault/IndexTTS-2.5"
tts = IndexTTS2(
    cfg_path=f"{model_dir}/config.yaml",
    model_dir=model_dir,
    use_bf16=True,
    use_qwen_emo=False,  # 断网环境保持 False 可避免触发外部情绪子模型检索
)

tts.infer(
    spk_audio_prompt="speaker_ref.wav",
    text="欢迎来到离线有声书合成测试，标点停顿与呼吸感均在本地实时生成。",
    output_path="indextts_out.wav",
)
```

## 3. 避坑要点
- **防离线联网报错**：默认保持 `use_qwen_emo=False`（需要叠加强烈情绪时直接传本地音频 `emo_audio_prompt="angry_ref.wav", emo_alpha=0.8` 即可 100% 离线工作）；超长文本建议按 150–250 字分句合成。
