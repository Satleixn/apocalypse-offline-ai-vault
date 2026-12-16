---
slug: medgemma-2-26B-A4B-it
title: medgemma-2-26B-A4B-it
repo: google/medgemma-2-26B-A4B-it
officialUrl: https://huggingface.co/google/medgemma-2-26B-A4B-it
extraUrls: []
category: llm
subcategory: 医疗影像与临床推理 MoE · BF16 母本
format: Safetensors BF16 (2 分片)
size: 48.1 GiB
vramTier: 64-128gb
vramLabel: BF16 需 64–80 GB 显存；自量化 Q4_K_M (~16 GiB) 适配 24 GB 单卡
offlineReady: env
gated: true
summary: Google 医疗多模态 MoE 旗舰母本（基于 Gemma 4 架构，支持医学影像与临床文献推理；下载前需在 HF 登录同意协议）。
tags:
- Medical
- Multimodal
- MoE
- Gemma-4
- Gated
---

# medgemma-2-26B-A4B-it 离线部署指南

> **官方下载源**：[https://huggingface.co/google/medgemma-2-26B-A4B-it](https://huggingface.co/google/medgemma-2-26B-A4B-it)（🔒 **Gated 模型**：首次从官方下载前需登录 Hugging Face 同意 Google Health AI 使用协议；下载落盘后离线运行无需任何账号或联网。）
> **医疗免责提示**：本模型仅供离线医学文献检索与科研学习参考，不可替代执业医师临床诊断。

## 1. 核心规格与选型要点
- **硬件与选型**：48.1 GiB BF16 母本（含医学视觉编码器）。单张 24 GB 显卡建议先按 [`自量化手册`](../../docs/quantization-guide.md) 导出 `Q4_K_M`（~16 GiB）+ `--mmproj` 用 `llama.cpp` 运行；8–16 GB 显存设备可直接选用轻量版 [`medgemma-2-E4B-it`](./medgemma-2-E4B-it.md)。

## 2. 推荐离线启动命令（Python `transformers >= 5.10.1` / `vLLM`）
```python
import os, torch
os.environ["HF_HUB_OFFLINE"] = "1"
from PIL import Image
from transformers import AutoProcessor, AutoModelForMultimodalLM

model_dir = "/path/to/ai-vault/medgemma-2-26B-A4B-it"
processor = AutoProcessor.from_pretrained(model_dir, local_files_only=True)
model = AutoModelForMultimodalLM.from_pretrained(model_dir, dtype=torch.bfloat16, device_map="auto", local_files_only=True)

img = Image.open("medical_scan.png").convert("RGB")
messages = [{"role": "user", "content": [{"type": "image", "image": img}, {"type": "text", "text": "请总结该影像可见特征及常规鉴别要点。"}]}]
inputs = processor.apply_chat_template(messages, tokenize=True, add_generation_prompt=True, return_dict=True, return_tensors="pt").to(model.device)
out = model.generate(**inputs, max_new_tokens=1024, temperature=0.3)
print(processor.decode(out[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True))
```
*(Linux API 服务：`vllm serve /path/to/ai-vault/medgemma-2-26B-A4B-it --max-model-len 16384 --port 8000`。)*

## 3. 推荐参数与避坑
- **严谨采样**：医学知识问答建议将 `temperature` 压低至 `0.2–0.4` 减少发散。
- **离线报 `401 Unauthorized`**：一定是传入了在线仓库名而非本地目录路径，务必传本地路径并加 `local_files_only=True`。
