---
title: "通用离线自量化实战手册"
description: "断网环境下将 BF16/FP16 高精度母本自主转换为 GGUF（含 mmproj / imatrix）或 FP8 的标准流程"
order: 2
---

# 通用离线自量化实战手册（BF16/FP16 母本 → GGUF / FP8）

保留高精度 BF16/FP16 母本的核心价值在于：**不依赖他人现成量化档位**——无论是配 8–16 GB 显卡压成 `Q4_K_M`，还是在 64–128 GB 内存工作站压成近无损 `Q8_0`，断网环境下均可随时按需转换。

---

## 1. 量化体积与显存速算表

按模型总参数量 `P`（十亿 / Billion）估算权重体积（实际运行需再预留 **2–6 GB** 上下文 KV Cache）：

| 量化档位 | 体积估算公式 | 9B 模型约占 | 35B 模型约占 | 推荐场景 |
| :--- | :---: | :---: | :---: | :--- |
| **BF16 / FP16（原母本）** | `P × 2.00 GB` | ~18.0 GB | ~70 GB | 长期存档母本 / 最高精度基准 |
| **Q8_0（近乎无损）** | `P × 1.07 GB` | ~9.6 GB | ~37 GB | 显存/内存充裕时的最高质量档 |
| **Q6_K（高画质平衡）** | `P × 0.82 GB` | ~7.4 GB | ~29 GB | 推理与写作细节几乎无损 |
| **Q4_K_M（主力甜点）** | `P × 0.60 GB` | ~5.4 GB | ~21 GB | 消费级单卡性价比首选 |
| **IQ4_XS / Q3_K_M（极限压缩）** | `P × 0.52 / 0.45 GB` | ~4.3 GB | ~16 GB | 小显存救急，务必搭配 `imatrix` |

---

## 2. 文本与多模态 LLM 转 GGUF（基于 `llama.cpp`）

需提前备好 [`llama.cpp`](https://github.com/ggml-org/llama.cpp) 源码（提供 `convert_hf_to_gguf.py`）及预编译二进制（提供 `llama-quantize` 与 `llama-imatrix`），以及包含 `torch`、`safetensors`、`sentencepiece`、`gguf` 的离线 Python 环境。

```bash
export HF_HUB_OFFLINE=1
export TRANSFORMERS_OFFLINE=1

# 1. 将 Hugging Face BF16 母本无损转换为 BF16 GGUF
python /path/to/llama.cpp/convert_hf_to_gguf.py \
  "/path/to/ai-vault/<ModelDir>" \
  --outtype bf16 \
  --outfile "./<model>-BF16.gguf"

# 2. 【多模态模型必做】单独导出视觉/音频投影头（mmproj），否则量化后将丢失看图/听音能力
python /path/to/llama.cpp/convert_hf_to_gguf.py \
  "/path/to/ai-vault/<ModelDir>" \
  --mmproj --outtype bf16 \
  --outfile "./mmproj-<model>-BF16.gguf"

# 3. 量化为目标档位（如 Q4_K_M / Q6_K / Q8_0）
llama-quantize "./<model>-BF16.gguf" "./<model>-Q4_K_M.gguf" Q4_K_M

# 4. 启动验证（确认正常后即可删除中间的 BF16.gguf 释放磁盘）
llama-server -m "./<model>-Q4_K_M.gguf" --mmproj "./mmproj-<model>-BF16.gguf" -ngl 99 -c 16384 --jinja --port 8080
```

### 低比特（`Q3` / `Q2` / `IQ4`）建议配合 `imatrix` 校准
准备一份 100–300 KB 的中英文代表性纯文本 `calibration.txt`：
```bash
llama-imatrix -m "./<model>-BF16.gguf" -f "./calibration.txt" -o "./imatrix.dat" -ngl 99 --chunks 100
llama-quantize --imatrix "./imatrix.dat" "./<model>-BF16.gguf" "./<model>-IQ4_XS.gguf" IQ4_XS
```

---

## 3. 生图与视频 DiT 母本量化（BF16/FP16 → GGUF / FP8）

### 3.1 转换为 ComfyUI GGUF（借助 `ComfyUI-GGUF`）
使用 [`city96/ComfyUI-GGUF`](https://github.com/city96/ComfyUI-GGUF) 仓库自带的 `tools/convert.py`（可直接复用 ComfyUI 便携包内的 `python_embeded`）：
```bash
python ./ComfyUI-GGUF/tools/convert.py \
  --src "/path/to/ai-vault/Image-Masters-ZImage-FLUX2Klein/diffusion_models/z_image_bf16.safetensors" \
  --dst "./z_image-F16.gguf"

llama-quantize "./z_image-F16.gguf" "./z_image-Q4_K_M.gguf" Q4_K_M
```

### 3.2 轻量线性层转 `FP8`（适合 RTX 40 / 50 系显卡减半显存）
仅将 2D 以上线性层转为 `float8_e4m3fn`，保留 `norm` / `bias` / `embed` / `time` 层原始高精度以防画面劣化：
```python
import torch
from safetensors.torch import load_file, save_file

sd = load_file("/path/to/model_fp16.safetensors")
out = {
    k: v.to(torch.float8_e4m3fn)
    if (v.ndim >= 2 and not any(x in k for x in ("norm", "bias", "embed", "time")))
    else v
    for k, v in sd.items()
}
save_file(out, "./model_fp8_e4m3fn.safetensors")
```
