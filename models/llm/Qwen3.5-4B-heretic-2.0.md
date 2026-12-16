---
slug: Qwen3.5-4B-heretic-2.0
title: Qwen3.5-4B-heretic-2.0
repo: p-e-w/Qwen3.5-4B-heretic-2.0
officialUrl: https://huggingface.co/p-e-w/Qwen3.5-4B-heretic-2.0
extraUrls: []
category: llm
subcategory: 超轻量多模态 4B · BF16 母本
format: Safetensors BF16 (2 分片)
size: 8.5 GiB
vramTier: 8gb
vramLabel: BF16 需 12 GB 显存；自量化 Q4_K_M (~2.7 GiB) / Q8_0 (~4.5 GiB) 轻薄本即跑
offlineReady: env
gated: false
summary: Heretic 原作者 p-e-w 亲制的 4B 2.0 ARA 低损消融母本（KL=0.0285，256K 上下文，完整保留视觉塔）。
tags:
- Qwen3.5
- Heretic
- 4B
- Multimodal
- Edge
---

# Qwen3.5-4B-heretic-2.0 离线部署指南

> **官方下载源**：[https://huggingface.co/p-e-w/Qwen3.5-4B-heretic-2.0](https://huggingface.co/p-e-w/Qwen3.5-4B-heretic-2.0)

## 1. 核心规格与选型要点
- **定位与硬件**：Heretic 工具原作者 `p-e-w` 制作的 4B 多模态 BF16 母本（`KL = 0.0285`，含视觉塔）。因 4B 参数体量极小，自量化时 **8 GB 显存/内存直接切近无损 `Q8_0`（仅 ~4.5 GiB）最佳**，4 GB 老机器再切 `Q4_K_M`（~2.7 GiB）。

## 2. 推荐离线启动命令（`SGLang` / 自量化后 `llama.cpp`）
```bash
# 路线 A：12GB+ 显卡直跑 BF16
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1
python3 -m sglang.launch_server \
  --model-path /path/to/ai-vault/Qwen3.5-4B-heretic-2.0 \
  --tp-size 1 --context-length 32768 \
  --reasoning-parser qwen3 --tool-call-parser qwen3_coder \
  --host 127.0.0.1 --port 8000

# 路线 B：按 docs/quantization-guide.md 导出 Q8_0 + mmproj 后全平台零依赖运行
llama-server -m "./qwen3.5-4b-heretic-Q8_0.gguf" --mmproj "./mmproj-qwen3.5-4b-BF16.gguf" \
  -ngl 99 -c 32768 --jinja --port 8080
```

## 3. 官方核实参数与避坑
- **防小模型重复**：若长对话出现轻微复述，将客户端 `presence_penalty` 设为 `0.5–1.0` 即可消除；自量化时同样记得附带导出 `--mmproj`。
