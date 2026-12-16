---
slug: Qwen3-Coder-Next
title: Qwen3-Coder-Next
repo: Qwen/Qwen3-Coder-Next
officialUrl: https://huggingface.co/Qwen/Qwen3-Coder-Next
extraUrls: []
category: llm
subcategory: 代码与 Agent 专项 · BF16 母本
format: Safetensors BF16 (40 分片)
size: 148.4 GiB
vramTier: 64-128gb
vramLabel: BF16 需 2×80 GB GPU；自量化 Q4_K_M (~48 GiB) 适配 64 GB Mac / 双 24G 卡
offlineReady: env
gated: false
summary: 阿里旗舰代码与软件工程 Agent 专项母本（256K 上下文），搭配 OpenCode / Cline 打造纯离线编程工作站。
tags:
- Coding
- Agent
- 256K Context
- BF16
- Qwen3
---

# Qwen3-Coder-Next 离线部署指南

> **官方下载源**：[https://huggingface.co/Qwen/Qwen3-Coder-Next](https://huggingface.co/Qwen/Qwen3-Coder-Next)

## 1. 核心规格与选型要点
- **定位与硬件**：40 个 BF16 分片（256K 上下文），仓库自带官方工具调用解析插件 `qwen3_coder_detector_sgl.py` 与 `qwen3coder_tool_parser_vllm.py`。
- **个人工作站跑法**：单机 64 GB 内存 / Apple Silicon Mac / 双 24 GB 显卡建议先按 [`自量化手册`](../../docs/quantization-guide.md) 转为 `Q4_K_M` GGUF（约 48 GiB），再用 `llama-server --jinja` 配合 [`OpenCode / Cline`](../../docs/ai-tools.md) 离线写代码。

## 2. 推荐离线启动命令（Linux `SGLang >= v0.5.8` / `vLLM`）
```bash
export HF_HUB_OFFLINE=1 TRANSFORMERS_OFFLINE=1 HF_DATASETS_OFFLINE=1

# 路线 A：SGLang
python3 -m sglang.launch_server \
  --model /path/to/ai-vault/Qwen3-Coder-Next \
  --served-model-name qwen3-coder-next \
  --tp-size 2 --context-length 131072 \
  --tool-call-parser qwen3_coder \
  --host 127.0.0.1 --port 30000

# 路线 B：vLLM（挂载仓库内自带的工具解析脚本）
vllm serve /path/to/ai-vault/Qwen3-Coder-Next \
  --tensor-parallel-size 2 --max-model-len 131072 \
  --enable-auto-tool-choice \
  --tool-parser-plugin /path/to/ai-vault/Qwen3-Coder-Next/qwen3coder_tool_parser_vllm.py \
  --tool-call-parser qwen3_coder --port 8000
```

## 3. 官方核实参数与避坑
- **Agent 工具调用必检**：漏加 `--tool-call-parser qwen3_coder`（或 GGUF 下漏加 `--jinja`）会导致 Cline / OpenCode 无法触发文件读写工具。
- **采样建议**：默认 `temperature=1.0`，代码重构与严密补全可调至 `0.6–0.7`。
