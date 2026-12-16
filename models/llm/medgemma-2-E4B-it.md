---
slug: medgemma-2-E4B-it
title: medgemma-2-E4B-it
repo: google/medgemma-2-E4B-it
officialUrl: https://huggingface.co/google/medgemma-2-E4B-it
extraUrls: []
category: llm
subcategory: 单卡轻量医疗多模态 · BF16 母本
format: Safetensors BF16 (单文件)
size: 14.9 GiB
vramTier: 16-24gb
vramLabel: BF16 需 20–24 GB 显存；自量化 Q4_K_M (~5.1 GiB) 8 GB 显存即跑
offlineReady: env
gated: true
summary: Google 轻量级医疗多模态母本（支持医学图像、音频与临床文本，单卡可跑；首次下载需在 HF 同意协议）。
tags:
- Medical
- Multimodal
- Gemma-4
- Gated
- Edge
---

# medgemma-2-E4B-it 离线部署指南

> **官方下载源**：[https://huggingface.co/google/medgemma-2-E4B-it](https://huggingface.co/google/medgemma-2-E4B-it)（🔒 **Gated 模型**：首次从官方下载需登录 Hugging Face 同意协议；本地归档后可 100% 断网加载。）
> **医疗免责提示**：仅供离线医学知识查询与科研辅助，不可用于实际临床诊疗决策。

## 1. 核心规格与选型要点
- **定位与硬件**：基于 Gemma 4 E4B 全模态架构（14.9 GiB BF16 单文件，含视觉与音频编码器）。24 GB 单卡可直接跑 BF16 原版；8 GB 显存或轻薄本按 [`自量化手册`](../../docs/quantization-guide.md) 转 `Q4_K_M`（~5.1 GiB）+ `--mmproj` 即可用 `llama.cpp` 流畅运行。

## 2. 推荐离线启动命令（Win / Linux / macOS `transformers >= 5.10.1`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from transformers import AutoProcessor, AutoModelForMultimodalLM

model_dir = "/path/to/ai-vault/medgemma-2-E4B-it"
processor = AutoProcessor.from_pretrained(model_dir, local_files_only=True)
model = AutoModelForMultimodalLM.from_pretrained(model_dir, dtype=torch.bfloat16, device_map="auto", local_files_only=True)

messages = [{"role": "user", "content": [{"type": "text", "text": "高血压急症的常见临床表现与初步处理原则有哪些？"}]}]
inputs = processor.apply_chat_template(messages, tokenize=True, add_generation_prompt=True, return_dict=True, return_tensors="pt").to(model.device)
out = model.generate(**inputs, max_new_tokens=1024, temperature=0.3)
print(processor.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True))
```

## 3. 推荐参数与避坑
- **采样与依赖**：建议 `temperature=0.2–0.4`；仅处理音频输入时才需额外安装 `librosa`，图文问答仅需 `torch` + `pillow`。
