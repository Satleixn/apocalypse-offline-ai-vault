---
slug: gemma-4-E4B-it-ultra-uncensored-heretic
title: gemma-4-E4B-it-ultra-uncensored-heretic
repo: llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic
officialUrl: https://huggingface.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic
extraUrls: []
category: llm
subcategory: 图+音+文全模态端侧 · BF16 母本
format: Safetensors BF16 (单文件)
size: 14.9 GiB
vramTier: 16-24gb
vramLabel: BF16 需 20–24 GB 显存；自量化 Q4_K_M (~5.1 GiB) 8 GB 显存即跑
offlineReady: env
gated: false
summary: KL 仅 0.0076 的近零损 Gemma 4 E4B 消融母本（128K 上下文），同时保留文本、图像与音频三模态输入能力。
tags:
- Gemma-4
- Heretic
- Omni-Modal
- Audio
- Vision
---

# gemma-4-E4B-it-ultra-uncensored-heretic 离线部署指南

> **官方下载源**：[https://huggingface.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic](https://huggingface.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic)

## 1. 核心规格与选型要点
- **近零损全模态**：`KL = 0.0076`，完整保留 `vision_config` 与 `audio_config` 双编码器（4.5B 有效推理参数 + 多模态词表嵌入共 ~8B 总参数，故 BF16 为 14.9 GiB）。
- **消费卡跑法**：24 GB 卡可用 `transformers >= 5.10` / `vLLM` 直跑 BF16；8–12 GB 卡按 [`自量化手册`](../../docs/quantization-guide.md) 转 `Q4_K_M`（~5.1 GiB）或 `Q8_0`（~8.5 GiB）+ `--mmproj`。

## 2. 推荐离线启动命令（Win / Linux / macOS `transformers >= 5.10`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from transformers import AutoProcessor, AutoModelForMultimodalLM

model_dir = "/path/to/ai-vault/gemma-4-E4B-it-ultra-uncensored-heretic"
processor = AutoProcessor.from_pretrained(model_dir, local_files_only=True)
model = AutoModelForMultimodalLM.from_pretrained(model_dir, dtype=torch.bfloat16, device_map="auto", local_files_only=True)

messages = [{"role": "user", "content": [{"type": "text", "text": "简明解释端到端加密的密钥交换原理。"}]}]
inputs = processor.apply_chat_template(messages, tokenize=True, add_generation_prompt=True, return_dict=True, return_tensors="pt").to(model.device)
out = model.generate(**inputs, max_new_tokens=512, temperature=1.0, top_p=0.95)
print(processor.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True))
```

## 3. 官方核实参数与避坑
- **官方采样**：`temperature=1.0`、`top_p=0.95`（128K 上下文）；传入本地音频时离线 Python 环境需安装 `librosa`。
