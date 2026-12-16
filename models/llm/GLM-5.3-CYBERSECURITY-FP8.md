---
slug: GLM-5.3-CYBERSECURITY-FP8
title: GLM-5.3-CYBERSECURITY-FP8
repo: dealignai/GLM-5.3-CYBERSECURITY-FP8
officialUrl: https://huggingface.co/dealignai/GLM-5.3-CYBERSECURITY-FP8
extraUrls: []
category: llm
subcategory: 753B 旗舰 MoE · FP8
format: Safetensors FP8 (282 分片)
size: 703.8 GiB
vramTier: 256gb+
vramLabel: 8×96 GB / 8×141 GB GPU + 256 GB+ 内存
offlineReady: env
gated: false
summary: 753B 级网络安全与去审查原生 FP8 旗舰母本（1M 上下文），直改权重无需外挂 LoRA。
tags:
- 753B
- FP8
- 1M Context
- Cybersecurity
- vLLM
---

# GLM-5.3-CYBERSECURITY-FP8 离线部署指南

> **官方下载源**：[https://huggingface.co/dealignai/GLM-5.3-CYBERSECURITY-FP8](https://huggingface.co/dealignai/GLM-5.3-CYBERSECURITY-FP8)

## 1. 核心规格与选型要点
- **定位与硬件**：753B 原生 FP8 多卡集群旗舰（282 个分片 + 自包含 `tokenizer.json` / `chat_template.jinja`），需 **8×H200 / 8×B200** 级 Linux 服务器运行。
- **个人工作站替代**：若仅有单机大内存（256 GB+）或 Mac Studio，请改用现成量化版 [`Huihui-GLM-5.3-Flash-abliterated-GGUF`](./Huihui-GLM-5.3-Flash-abliterated-GGUF.md)。

## 2. 推荐离线启动命令（Linux 多卡 `vLLM`）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1

vllm serve /path/to/ai-vault/GLM-5.3-CYBERSECURITY-FP8 \
  --served-model-name glm-5.3-cyber \
  --tensor-parallel-size 8 \
  --max-model-len 131072 \
  --kv-cache-dtype fp8 \
  --enable-auto-tool-choice \
  --reasoning-parser glm45 \
  --tool-call-parser glm47 \
  --trust-remote-code \
  --host 127.0.0.1 --port 8000
```
*(Windows 多卡宿主机可通过 WSL2 + NVIDIA Container Toolkit 运行离线 `vLLM` 容器；大内存主机可按 [`自量化手册`](../../docs/quantization-guide.md) 转为 `Q4_K_M` GGUF 后用 `llama.cpp` 加载。)*

## 3. 官方核实参数与避坑
- **解析器组合固定**：官方模型卡指定 `--reasoning-parser glm45` 搭配 `--tool-call-parser glm47`，切勿误写为 `glm5`。
- **勿开原版 vLLM MTP**：当前主干 `vLLM` 暂不支持 GLM-5.3 的 MTP 投机解码，强开会导致启动报错。
- **采样与防爆显存**：默认 `temperature=1.0`（代码与安全审计建议 `0.6–0.8`）；显存吃紧时优先将 `--max-model-len` 降至 `32768–65536` 并保留 `--kv-cache-dtype fp8`。
