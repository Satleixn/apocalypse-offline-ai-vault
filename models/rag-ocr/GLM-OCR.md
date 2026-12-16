---
slug: GLM-OCR
title: GLM-OCR
repo: zai-org/GLM-OCR
officialUrl: https://huggingface.co/zai-org/GLM-OCR
extraUrls: []
category: rag-ocr
subcategory: 0.9B 超轻极速票据与文档识别
format: Safetensors BF16 (CogViT + GLM 解码器)
size: 2.5 GiB
vramTier: 8gb
vramLabel: 4 GB 显存 或 6 GB 内存 CPU / Apple Silicon Mac
offlineReady: env
gated: false
summary: 智谱 0.9B 超轻量 OCR 专精模型（128K 上下文），仅占 2.5 GiB，高速批量解析发票、复杂表格、手写笔记与凌乱扫描件。
tags:
- OCR
- GLM
- 0.9B
- Document AI
- Fast
---

# GLM-OCR 离线部署指南

> **官方下载源**：[https://huggingface.co/zai-org/GLM-OCR](https://huggingface.co/zai-org/GLM-OCR)

## 1. 核心规格与任务提示词
- **超轻高吞吐**：`2.47 GiB` BF16（`model_type: glm_ocr`，128K 上下文），支持 `Text Recognition:`、`Table Recognition:`、`Formula Recognition:` 三类标准提示词，批量扫几百页 PDF 比通用视觉大模型快数倍。

## 2. 推荐离线启动命令（Win / Linux / macOS 新版 `transformers` / `vLLM`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from transformers import AutoProcessor, GlmOcrForConditionalGeneration

model_dir = "/path/to/ai-vault/GLM-OCR"
processor = AutoProcessor.from_pretrained(model_dir, local_files_only=True)
model = GlmOcrForConditionalGeneration.from_pretrained(
    model_dir, device_map="auto", torch_dtype=torch.bfloat16, local_files_only=True
).eval()

messages = [{"role": "user", "content": [{"type": "image", "url": "invoice.jpg"}, {"type": "text", "text": "Text Recognition:"}]}]
inputs = processor.apply_chat_template(messages, tokenize=True, add_generation_prompt=True, return_dict=True, return_tensors="pt").to(model.device)
out = model.generate(**inputs, max_new_tokens=2048, do_sample=False)
print(processor.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True))
```
*(Linux API 服务：`vllm serve /path/to/ai-vault/GLM-OCR --served-model-name glm-ocr --port 8003`。)*

## 3. 避坑要点
- **版本与精度兼容**：若报找不到 `GlmOcrForConditionalGeneration`，请升级至 2026 新版 `transformers`；不支持 `bfloat16` 的旧显卡或 CPU 将 `torch_dtype` 改为 `torch.float16` / `torch.float32`，并保持 `do_sample=False`。
