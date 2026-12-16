---
slug: DeepSeek-V4.1-Flash-1214-Uncensored
title: DeepSeek-V4.1-Flash-1214-Uncensored
repo: OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored
officialUrl: https://huggingface.co/OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored
extraUrls: []
category: llm
subcategory: 旗舰推理 · 原生 FP8
format: Safetensors FP8 (48 分片)
size: 475.3 GiB
vramTier: 256gb+
vramLabel: 4×80 GB GPU + 384 GB+ 内存（开 Engram 卸载）或 8×80 GB GPU
offlineReady: env
gated: false
summary: DeepSeek V4.1 Flash 1214 去审查原生 FP8 母本（1M 上下文），支持 203 GB Engram 表卸载至主机内存。
tags:
- DeepSeek-V4.1
- FP8
- 1M Context
- SGLang
- Uncensored
---

# DeepSeek-V4.1-Flash-1214-Uncensored 离线部署指南

> **官方下载源**：[https://huggingface.co/OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored](https://huggingface.co/OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored)

## 1. 核心规格与选型要点
- **定位与硬件**：DeepSeek V4.1 Flash `1214` 主力原生 FP8 母本（48 个分片，自带 `chat_template.jinja`；`edit.safetensors` 已合入主权重无需重复加载）。
- **省显存关键机制**：模型内置 203 GB Engram 查表，通过环境变量卸载到主机内存后，**仅需 4×80 GB GPU + 384 GB 内存**即可启动；单机消费卡/Mac Studio 请改用 [`DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF`](./DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF.md)。

## 2. 推荐离线启动命令（Linux 多卡 `SGLang`）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1
# 将 203 GB Engram 表卸载至系统内存，立省 200+ GB 显存
export SGLANG_ENABLE_DSV41_ENGRAM_HOST_TABLE=1

python3 -m sglang.launch_server \
  --model-path /path/to/ai-vault/DeepSeek-V4.1-Flash-1214-Uncensored \
  --served-model-name deepseek-v4.1-1214 \
  --tp-size 4 \
  --context-length 131072 \
  --reasoning-parser deepseek-v41 \
  --tool-call-parser deepseekv41 \
  --trust-remote-code \
  --host 127.0.0.1 --port 30000
```
*(若具备 8×80 GB+ 充裕显存，可去掉 `SGLANG_ENABLE_DSV41_ENGRAM_HOST_TABLE=1` 并设 `--tp-size 8` 获取全显存吞吐。)*

## 3. 官方核实参数与避坑
- **官方采样**：`temperature=1.0`、`top_p=1.0`，原生最大上下文 `1,048,576`（1M）。
- **解析器名称连字符差异**：SGLang 中推理参数带连字符（`deepseek-v41`），工具解析参数不带连字符（`deepseekv41`），请原样照抄。
