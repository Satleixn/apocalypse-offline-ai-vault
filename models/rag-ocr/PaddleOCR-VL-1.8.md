---
slug: PaddleOCR-VL-1.8
title: PaddleOCR-VL-1.8
repo: PaddlePaddle/PaddleOCR-VL-1.8
officialUrl: https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8
extraUrls: []
category: rag-ocr
subcategory: 0.9B 扫描文档/表格/公式解析霸主
format: Safetensors BF16 (原生兼容 Hugging Face Transformers，无需装 Paddle)
size: 1.8 GiB
vramTier: 8gb
vramLabel: 4–6 GB 显存 或 8 GB 内存 CPU / Apple Silicon Mac
offlineReady: env
gated: false
summary: 0.9B 轻量文档多模态解析霸主（OmniDocBench 领先），无需安装 Paddle 框架，直接通过 Transformers 精准提取文字、合并表格与 LaTeX 公式。
tags:
- OCR
- Table
- Formula
- Document AI
- 0.9B
---

# PaddleOCR-VL-1.8 离线部署指南

> **官方下载源**：[https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8](https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8)

## 1. 核心规格与四大指令词
- **免装 Paddle 框架**：仅 `1.80 GiB` BF16，原生支持标准 Hugging Face `transformers >= 5.25.0` 或 `vLLM >= 0.19.0`。
- **四大官方任务提示词**：`OCR:`（段落文本）、`Table Recognition:`（复杂表格转结构化）、`Formula Recognition:`（公式转 LaTeX）、`Chart Recognition:`（图表数据提取）。

## 2. 推荐离线启动命令（Win / Linux / macOS `transformers >= 5.25`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from PIL import Image
from transformers import AutoProcessor, AutoModelForImageTextToText

model_dir = "/path/to/ai-vault/PaddleOCR-VL-1.8"
device = "cuda" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
dtype = torch.bfloat16 if device != "cpu" else torch.float32

processor = AutoProcessor.from_pretrained(model_dir, trust_remote_code=True, local_files_only=True)
model = AutoModelForImageTextToText.from_pretrained(model_dir, dtype=dtype, trust_remote_code=True, local_files_only=True).to(device).eval()

img = Image.open("document_page.png").convert("RGB")
messages = [{"role": "user", "content": [{"type": "image", "image": img}, {"type": "text", "text": "OCR:"}]}]
inputs = processor.apply_chat_template(messages, tokenize=True, add_generation_prompt=True, return_dict=True, return_tensors="pt").to(device)
out = model.generate(**inputs, max_new_tokens=2048, do_sample=False)
print(processor.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True))
```

## 3. 避坑要点
- **必关随机采样**：设置 `do_sample=False` 防止票据数字与公式符号产生随机编造；整本 PDF 可先用 `pypdfium2` 按 200 DPI 逐页渲染 PNG 后批量送入。
