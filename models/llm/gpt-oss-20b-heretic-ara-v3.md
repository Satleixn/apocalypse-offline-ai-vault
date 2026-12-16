---
slug: gpt-oss-20b-heretic-ara-v3
title: gpt-oss-20b-heretic-ara-v3
repo: p-e-w/gpt-oss-20b-heretic-ara-v3
officialUrl: https://huggingface.co/p-e-w/gpt-oss-20b-heretic-ara-v3
extraUrls: []
category: llm
subcategory: OpenAI 开源 MoE · 原生 MXFP4
format: Safetensors MXFP4 (3 分片)
size: 12.8 GiB
vramTier: 16-24gb
vramLabel: 16 GB 显存（RTX 4060 Ti 16G / 4080 / 4090 / 24G Mac）
offlineReady: env
gated: false
summary: OpenAI gpt-oss-20b（21B 总参 / 激活 3.6B）Heretic 原作者 ARA v3 低损消融版，原生 MXFP4 仅 12.8 GiB，16G 单卡满血飞跑。
tags:
- gpt-oss
- MoE
- MXFP4
- Heretic
- 128K Context
---

# gpt-oss-20b-heretic-ara-v3 离线部署指南

> **官方下载源**：[https://huggingface.co/p-e-w/gpt-oss-20b-heretic-ara-v3](https://huggingface.co/p-e-w/gpt-oss-20b-heretic-ara-v3)

## 1. 核心规格与选型要点
- **原生 MXFP4 优势**：OpenAI 发布 `gpt-oss-20b`（21B-A3.6B MoE，128K 上下文）的原生训练精度即为 `MXFP4`，仅占 `12.84 GiB`（`KL = 0.0554`），16 GB 单卡无需二次有损压缩即可满血运行。

## 2. 推荐离线启动命令（`vLLM` 或无损转单文件 GGUF）
```bash
# 路线 A：Linux vLLM 直跑原生 MXFP4
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
vllm serve /path/to/ai-vault/gpt-oss-20b-heretic-ara-v3 \
  --served-model-name gpt-oss-20b-heretic --max-model-len 32768 --port 8000

# 路线 B：Win / macOS / 旧显卡用 llama.cpp 无损重封装为 MXFP4 单文件 GGUF (~12.8 GiB)
python /path/to/llama.cpp/convert_hf_to_gguf.py "/path/to/ai-vault/gpt-oss-20b-heretic-ara-v3" \
  --outtype auto --outfile ./gpt-oss-20b-heretic-MXFP4.gguf
llama-server -m ./gpt-oss-20b-heretic-MXFP4.gguf -ngl 99 -c 32768 --jinja --port 8080
```

## 3. 官方核实参数与避坑
- **三档推理深度**：支持通过 `reasoning_effort`（`low` / `medium` / `high`）调节思考长度；老架构 GPU（如 RTX 20/30 系）若在 `vLLM` 下报 MXFP4 算子不支持，直接走路线 B 转 GGUF 最稳。
