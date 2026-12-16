---
slug: DeepSeek-OCR-2
title: DeepSeek-OCR-2
repo: deepseek-ai/DeepSeek-OCR-2
officialUrl: https://huggingface.co/deepseek-ai/DeepSeek-OCR-2
extraUrls: []
category: rag-ocr
subcategory: 带版面坐标框的整页文档转 Markdown
format: Safetensors BF16 (单分片 + 自定义推理代码)
size: 6.3 GiB
vramTier: 8gb
vramLabel: 8–12 GB 显存（RTX 3060 12G / 4070+ / 16 GB+ Mac）
offlineReady: env
gated: false
summary: DeepSeek 第二代光学二维压缩文档 OCR 模型，支持 <|grounding|> 版面坐标定位与双栏学术论文精准还原为结构化 Markdown。
tags:
- OCR
- DeepSeek
- Grounding
- Markdown
- PDF
---

# DeepSeek-OCR-2 离线部署指南

> **官方下载源**：[https://huggingface.co/deepseek-ai/DeepSeek-OCR-2](https://huggingface.co/deepseek-ai/DeepSeek-OCR-2)

## 1. 核心规格与官方提示词
- **整页版面理解**：`6.32 GiB` BF16，仓库自带 `modeling_deepseekocr2.py` 与 `deepencoderv2.py`。
- **常用官方指令**：整页带版面结构转 Markdown 用 `"<image>\n<|grounding|>Convert the document to markdown."`；纯文本无框提取用 `"<image>\nFree OCR."`。

## 2. 推荐离线启动命令（Win / Linux / macOS `transformers`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from transformers import AutoTokenizer, AutoModel

model_dir = "/path/to/ai-vault/DeepSeek-OCR-2"
tokenizer = AutoTokenizer.from_pretrained(model_dir, trust_remote_code=True, local_files_only=True)
model = AutoModel.from_pretrained(
    model_dir, trust_remote_code=True, use_safetensors=True,
    torch_dtype=torch.bfloat16, device_map="auto", local_files_only=True
).eval()

prompt = "<image>\n<|grounding|>Convert the document to markdown."
res = model.infer(tokenizer, prompt=prompt, image_file="paper_page.png", output_path="./ocr_out", save_results=True)
print(res)
```
*(Linux 批量服务：`vllm serve /path/to/ai-vault/DeepSeek-OCR-2 --trust-remote-code --port 8003`。)*

## 3. 避坑要点
- **Windows / macOS 勿强开 `flash_attention_2`**：未装 `flash-attn` 时保持上方默认 PyTorch SDPA 注意力即可无缝运行；加载必带 `trust_remote_code=True` 与 `local_files_only=True`。
