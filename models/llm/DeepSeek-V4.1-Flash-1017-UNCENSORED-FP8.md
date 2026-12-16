---
slug: DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8
title: DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8
repo: dealignai/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8
officialUrl: https://huggingface.co/dealignai/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8
extraUrls: []
category: llm
subcategory: 旗舰推理 · 原生 FP8
format: Safetensors FP8 (48 分片)
size: 475.3 GiB
vramTier: 256gb+
vramLabel: 4×80 GB GPU + 384 GB+ 内存 或 8×80 GB GPU
offlineReady: env
gated: false
summary: DeepSeek V4.1 Flash 1017 早期去审查原生 FP8 留档版本（1M 上下文），适合与 1214 版对照评测。
tags:
- DeepSeek-V4.1
- FP8
- 1M Context
- SGLang
- Uncensored
---

# DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8 离线部署指南

> **官方下载源**：[https://huggingface.co/dealignai/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8](https://huggingface.co/dealignai/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8)

## 1. 核心规格与选型要点
- **版本说明**：DeepSeek V4.1 Flash `1017` 早期直改去审查 FP8 留档（48 分片，无运行时 hook）；日常新部署建议优先选用更新的 [`1214` 版](./DeepSeek-V4.1-Flash-1214-Uncensored.md)。
- **硬件门槛**：开启 Engram 主机内存卸载后支持 **4×80 GB GPU + ≥384 GB 内存**；全显存模式需 **8×80 GB GPU**。

## 2. 推荐离线启动命令（Linux 多卡 `SGLang`）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1
export SGLANG_ENABLE_DSV41_ENGRAM_HOST_TABLE=1

python3 -m sglang.launch_server \
  --model-path /path/to/ai-vault/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8 \
  --served-model-name deepseek-v4.1-1017 \
  --tp-size 4 \
  --context-length 131072 \
  --reasoning-parser deepseek-v41 \
  --tool-call-parser deepseekv41 \
  --trust-remote-code \
  --host 127.0.0.1 --port 30000
```

## 3. 官方核实参数与避坑
- **官方采样**：`temperature=1.0`、`top_p=1.0`，深度推理建议 `max_tokens >= 8192`。
- **模板兼容提示**：`1017` 仓默认由 `encoding/encoding.py` 定义对话格式；若第三方框架强制要求 `chat_template.jinja`，可直接复用 `1214` 版的同名模板文件。
