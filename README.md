<div align="center">

<img src="./assets/hero-banner.svg" alt="Apocalypse Offline AI Vault" width="100%" />

<br />

[![Live Web Hub](https://img.shields.io/badge/Live_Web_Hub-apocalypse--offline--ai--vault.vercel.app-0b0f19?style=flat-square&logo=vercel&logoColor=white)](https://apocalypse-offline-ai-vault.vercel.app/)
[![Models Indexed](https://img.shields.io/badge/Models_Indexed-49-000000?style=flat-square&logo=huggingface&logoColor=ffd230)](#4-全量-49-款开源模型分类索引总表)
[![Modalities](https://img.shields.io/badge/Modalities-LLM_%C2%B7_Media_%C2%B7_RAG_%C2%B7_Audio-101828?style=flat-square)](#3-按硬件档位-1-分钟速选模型)
[![Weights Hosted](https://img.shields.io/badge/Weights_Hosted-0_Bytes_(Index_Only)-007a55?style=flat-square)](#5-合规版权归属与免责声明)
[![License: MIT](https://img.shields.io/badge/License-MIT-155dfc?style=flat-square)](./LICENSE)

**面向完全断网（Air-Gapped）与本地私有化场景的开源 AI 模型精选清单与紧凑版中文部署手册**

[🌐 在线交互检索站](https://apocalypse-offline-ai-vault.vercel.app/) · [1 分钟硬件速选](#3-按硬件档位-1-分钟速选模型) · [49 款模型总表](#4-全量-49-款开源模型分类索引总表) · [离线工具箱](./docs/ai-tools.md) · [通用自量化手册](./docs/quantization-guide.md) · [裸机断网基建清单](./docs/offline-infra-kit.md) · [ComfyUI 零拷贝配置](./extra_model_paths.yaml)

</div>

---

> [!IMPORTANT]
> **合规、版权归属与免责声明（Disclaimer & Attribution）**
> 1. **纯索引与技术笔记性质**：本仓库**仅作各开源 AI 模型与离线推理工具的官方下载索引及简化版中文部署操作整理，不存储、不托管、不分流任何模型权重或第三方二进制安装包**。
> 2. **原作者权利归属**：清单中所列全部模型、推理框架、名称及商标的著作权、许可证条款与最终解释权**均归各原作者与原发布机构所有**。下载与使用前请务必阅读并遵守对应官方仓库的 License（包括标记为 🔒 `Gated` 的受限许可协议，如 Google Health AI Developer Foundations 条款）。
> 3. **安全与合规使用**：部分收录模型属于社区去审查（Uncensored / Abliterated）研究版本、网络安全评测模型或医疗科研辅助模型，仅供合法合规的本地离线技术研究、安全防御审计与学习参考，医疗模型输出不可替代执业医师临床诊断。

---

## 1. 为什么做这份离线索引库？

绝大多数开源模型的官方文档默认读者**全程联网**——一旦拔掉网线，往往会因为偷偷请求 Hugging Face Hub 校验版本、漏下多模态视觉投影头（`mmproj`）、选错配套 `VAE`、或未关闭默认联网降噪器而直接崩溃。

本仓库将 **49 款经过实战交叉核验的开源模型**（覆盖旗舰/端侧 LLM、文生图/语义改图、音画同步视频、RAG 向量与重排、文档公式 OCR、语音转字幕、3 秒零样本语音克隆与 AI 写歌）浓缩为 **25–45 行/篇的紧凑版中文部署卡片**：
- **只指唯一官方源头**：所有链接 100% 指向 Hugging Face 与 GitHub 官方原始仓库；
- **诚实标注断网就绪等级**：
  - **🟢 开箱断网即用**：仅凭 GGUF / ONNX / Safetensors 权重 + [`离线工具箱`](./docs/ai-tools.md) 中的独立可执行程序（`llama.cpp`、`LM Studio`、`Ollama`、`ComfyUI` 便携包、`stable-diffusion.cpp`、`whisper.cpp`、`sherpa-onnx`）即可零依赖启动；
  - **🟡 需离线运行环境**：需目标机提前备妥 Python Wheelhouse、`vLLM`/`SGLang` 离线容器镜像或 C++ 编译工具链（完整准备方法见 [`裸机断网基建准备清单`](./docs/offline-infra-kit.md)）；
- **保留高精度母本 + 现成量化版双路线**：既收录开箱即跑的 `GGUF` / `INT8` / `FP8`，也保留低 KL 散度 `BF16/FP16` 母本，配合 [`通用离线自量化实战手册`](./docs/quantization-guide.md) 随时按新硬件现切任意精度。

---

## 2. 通用断网防报错配置与目录准备

### 2.1 强制离线环境变量（运行任何 Python / vLLM / SGLang 前必设）
阻止本地推理框架在启动时尝试连接外网拉取元数据：

```bash
# Linux / macOS (bash / zsh)
export HF_HUB_OFFLINE=1
export TRANSFORMERS_OFFLINE=1
export HF_DATASETS_OFFLINE=1
```

```powershell
# Windows (PowerShell)
$env:HF_HUB_OFFLINE = "1"
$env:TRANSFORMERS_OFFLINE = "1"
$env:HF_DATASETS_OFFLINE = "1"
```

> **有网阶段下载加速提示**：所有模型链接均为 `https://huggingface.co/...` 官方地址；若所在网络访问受限，可在使用官方 `huggingface-cli` 下载时自行按需配置标准开源环境变量 `HF_ENDPOINT`。

### 2.2 一键生成标准本地存储目录骨架（配合 `extra_model_paths.yaml` 零拷贝共享）
本库针对 ComfyUI 多仓库同源权重（如 `MiniMax-H3` 与 `H3-Image` 共享 32B 编码器、`Z-Image` 与 `FLUX.2-Klein-4B` 共享 `Qwen3-4B` 编码器）设计了零拷贝挂载模板 [`extra_model_paths.yaml`](./extra_model_paths.yaml)。如需在本地硬盘建立匹配的目录树：

```bash
# Linux / macOS 在你的模型盘根目录执行：
mkdir -p AI-Tools GLM-5.3-CYBERSECURITY-FP8 DeepSeek-V4.1-Flash-1214-Uncensored DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8 DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF Kimi-K3.1-Pro Qwen3-Coder-Next Huihui-GLM-5.3-Flash-abliterated-GGUF Qwen4-35B-A3B-Uncensored Qwen4-35B-A3B-Uncensored-GGUF gemma-4-31B-it gemma-4-26B-A4B-it-GGUF gemma-4-12B-it-qat-q4_0-gguf medgemma-2-26B-A4B-it medgemma-2-E4B-it Qwen3.5-9B-Ultra-Uncensored-Heretic Qwen3.5-4B-heretic-2.0 gemma-4-E4B-it-ultra-uncensored-heretic gemma-4-E2B-it-ultra-uncensored-heretic gpt-oss-20b-heretic-ara-v3 loyal-6gb MiniMax-H3 Comfy-Org-MiniMax-H3 MiniMax-H3-GGUF-Unsloth MiniMax-H3-GGUF-RealRebel Comfy-Org-MiniMax-H3-Image Wan2.2-ComfyUI Qwen-Image-2.1-Uncensored-Omni-Quantized Qwen-Image-2.1-Base-Companion Image-Masters-ZImage-FLUX2Klein Qwen3-Embedding-0.6B Qwen3-Embedding-8B Qwen3-Reranker-0.6B Qwen3-Reranker-8B bge-m3 PaddleOCR-VL-1.8 GLM-OCR DeepSeek-OCR-2 whisper-large-v3-turbo whisper-large-v3 Kokoro-82M chatterbox Qwen3-TTS-12Hz-1.7B-Base Qwen3-TTS-12Hz-1.7B-CustomVoice Qwen3-TTS-12Hz-1.7B-VoiceDesign Qwen3-TTS-Tokenizer-12Hz Fun-CosyVoice3-0.5B-2512 IndexTTS-2.5 VoxCPM2 Ace-Step1.5
```

---

## 3. 按硬件档位 1 分钟速选模型

| 硬件配置档位 | 文本 / 代码 / 多模态对话首选 | 生图 / 改图 / 视频首选 | 语音 / OCR / 离线知识库 RAG 首选 |
| :--- | :--- | :--- | :--- |
| **8 GB 显存 / 16 GB 轻薄本** | [`gemma-4-12B-it-qat-q4_0-gguf`](./models/llm/gemma-4-12B-it-qat-q4_0-gguf.md) (🟢)<br/>[`loyal-6gb`](./models/llm/loyal-6gb.md) (27B 三值)<br/>[`Qwen3.5-4B-heretic-2.0`](./models/llm/Qwen3.5-4B-heretic-2.0.md)<br/>[`gemma-4-E2B-heretic`](./models/llm/gemma-4-E2B-it-ultra-uncensored-heretic.md) | [`Qwen-Image-2.1-Omni`](./models/image-video/Qwen-Image-2.1-Uncensored-Omni-Quantized.md) (`Q4_K_M` 🟢)<br/>[`Z-Image-Turbo & FLUX.2-Klein-4B`](./models/image-video/Image-Masters-ZImage-FLUX2Klein.md) (🟢) | [`whisper-large-v3-turbo`](./models/audio-music/whisper-large-v3-turbo.md) (🟢)<br/>[`Kokoro-82M`](./models/audio-music/Kokoro-82M.md) (`sherpa-onnx` 🟢)<br/>[`PaddleOCR-VL-1.8`](./models/rag-ocr/PaddleOCR-VL-1.8.md) · [`GLM-OCR`](./models/rag-ocr/GLM-OCR.md)<br/>[`Qwen3-Embedding-0.6B`](./models/rag-ocr/Qwen3-Embedding-0.6B.md) + [`Reranker-0.6B`](./models/rag-ocr/Qwen3-Reranker-0.6B.md) |
| **16–24 GB 消费单卡（RTX 4080/4090/5090）** | [`Qwen4-35B-A3B-Uncensored-GGUF`](./models/llm/Qwen4-35B-A3B-Uncensored-GGUF.md) (🟢 主力)<br/>[`gemma-4-26B-A4B-it-GGUF`](./models/llm/gemma-4-26B-A4B-it-GGUF.md) (🟢)<br/>[`gpt-oss-20b-heretic-ara-v3`](./models/llm/gpt-oss-20b-heretic-ara-v3.md)<br/>[`Qwen3.5-9B-Heretic`](./models/llm/Qwen3.5-9B-Ultra-Uncensored-Heretic.md) | [`Wan2.2-ComfyUI`](./models/image-video/Wan2.2-ComfyUI.md) (5B FP16 / 14B FP8 🟢)<br/>[`Comfy-Org-MiniMax-H3`](./models/image-video/Comfy-Org-MiniMax-H3.md) (🟢)<br/>[`MiniMax-H3-GGUF-Unsloth`](./models/image-video/MiniMax-H3-GGUF-Unsloth.md) (🟢)<br/>[`Comfy-Org-MiniMax-H3-Image`](./models/image-video/Comfy-Org-MiniMax-H3-Image.md) (🟢) | [`Qwen3-TTS-1.7B`](./models/audio-music/Qwen3-TTS-12Hz-1.7B-Base.md) 全家桶<br/>[`Fun-CosyVoice3`](./models/audio-music/Fun-CosyVoice3-0.5B-2512.md) · [`IndexTTS-2.5`](./models/audio-music/IndexTTS-2.5.md) · [`VoxCPM2`](./models/audio-music/VoxCPM2.md)<br/>[`Ace-Step1.5`](./models/audio-music/Ace-Step1.5.md) (AI 写歌 🟢)<br/>[`DeepSeek-OCR-2`](./models/rag-ocr/DeepSeek-OCR-2.md) · [`Qwen3-Embedding-8B`](./models/rag-ocr/Qwen3-Embedding-8B.md) |
| **64–128 GB 内存 / Mac Studio / 双卡** | [`Qwen4-35B-A3B-GGUF`](./models/llm/Qwen4-35B-A3B-Uncensored-GGUF.md) (`Q6_K`/`Q8_0` 🟢)<br/>[`Qwen3-Coder-Next`](./models/llm/Qwen3-Coder-Next.md) (配 OpenCode/Cline)<br/>[`gemma-4-31B-it`](./models/llm/gemma-4-31B-it.md) · [`medgemma-2-26B`](./models/llm/medgemma-2-26B-A4B-it.md) | [`Comfy-Org-MiniMax-H3`](./models/image-video/Comfy-Org-MiniMax-H3.md) (`INT8` 满血 🟢)<br/>[`Comfy-Org-MiniMax-H3-Image`](./models/image-video/Comfy-Org-MiniMax-H3-Image.md) (`BF16` 🟢)<br/>[`Wan2.2-ComfyUI`](./models/image-video/Wan2.2-ComfyUI.md) (14B FP16 母本 🟢) | 全套语音 + RAG `8B` 双模型 + OCR 多服务同时常驻 |
| **256 GB+ 大内存 / 4–8 卡 Linux 服务器** | [`DeepSeek-V4.1-Flash-1214-Uncensored`](./models/llm/DeepSeek-V4.1-Flash-1214-Uncensored.md) (FP8)<br/>[`DeepSeek-V4.1-Flash-1214-GSQ-RCO-GGUF`](./models/llm/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF.md) (🟢)<br/>[`Huihui-GLM-5.3-Flash-GGUF`](./models/llm/Huihui-GLM-5.3-Flash-abliterated-GGUF.md) (🟢)<br/>[`GLM-5.3-CYBERSECURITY-FP8`](./models/llm/GLM-5.3-CYBERSECURITY-FP8.md) · [`Kimi-K3.1-Pro`](./models/llm/Kimi-K3.1-Pro.md) | [`MiniMax-H3`](./models/image-video/MiniMax-H3.md) (官方全精度 BF16 集群服务) | 多并发生产级企业离线知识库与多模态集群 |

---

## 4. 全量 49 款开源模型分类索引总表

### A. 文本与多模态大语言模型（LLM & VLM · 20 款）

| 模型索引（点击查看部署手册） | 官方仓库直链 | 格式与参考体积 | 推荐硬件门槛 | 断网状态 | 核心定位 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| [`GLM-5.3-CYBERSECURITY-FP8`](./models/llm/GLM-5.3-CYBERSECURITY-FP8.md) | [`dealignai/GLM-5.3-CYBERSECURITY-FP8`](https://huggingface.co/dealignai/GLM-5.3-CYBERSECURITY-FP8) | Safetensors FP8 (282 分片) · `703.8 GiB` | 8×96 GB / 8×141 GB GPU + 256 GB+ 内存 | 🟡 需离线环境 | 753B 级网络安全与去审查原生 FP8 旗舰母本（1M 上下文），直改权重无需外挂 LoRA。 |
| [`DeepSeek-V4.1-Flash-1214-Uncensored`](./models/llm/DeepSeek-V4.1-Flash-1214-Uncensored.md) | [`OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored`](https://huggingface.co/OpenUncensored/DeepSeek-V4.1-Flash-1214-Uncensored) | Safetensors FP8 (48 分片) · `475.3 GiB` | 4×80 GB GPU + 384 GB+ 内存（开 Engram 卸载）或 8×80 GB GPU | 🟡 需离线环境 | DeepSeek V4.1 Flash 1214 去审查原生 FP8 母本（1M 上下文），支持 203 GB Engram 表卸载至主机内存。 |
| [`DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8`](./models/llm/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8.md) | [`dealignai/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8`](https://huggingface.co/dealignai/DeepSeek-V4.1-Flash-1017-UNCENSORED-FP8) | Safetensors FP8 (48 分片) · `475.3 GiB` | 4×80 GB GPU + 384 GB+ 内存 或 8×80 GB GPU | 🟡 需离线环境 | DeepSeek V4.1 Flash 1017 早期去审查原生 FP8 留档版本（1M 上下文），适合与 1214 版对照评测。 |
| [`DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF`](./models/llm/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF.md) | [`AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF`](https://huggingface.co/AtomicChat/DeepSeek-V4.1-Flash-1214-Uncensored-GSQ-RCO-GGUF) | GGUF (Q2_K-Fast + mmproj + DSpark) · `292.1 GiB` | 320 GB+ 系统内存（或 384/512 GB Mac Studio + 混合 GPU 卸载） | 🟢 开箱即用 | DeepSeek V4.1 Flash 1214 去审查 GGUF（Q2_K-Fast + 视觉头 + DSpark 投机草稿模型），单机大内存即可开箱运行。 |
| [`Kimi-K3.1-Pro`](./models/llm/Kimi-K3.1-Pro.md) | [`moonshotai/Kimi-K3.1-Pro`](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) | Safetensors 原生权重 (96 分片) · `1454.1 GiB` | 2×8 卡 H200 / 8×B200（约 1.6 TB+ 总显存集群） | 🟡 需离线环境 | Moonshot AI 超大规模多模态旗舰母本（1M 上下文，支持图文理解与原生工具调用），集群级终极存档。 |
| [`Qwen3-Coder-Next`](./models/llm/Qwen3-Coder-Next.md) | [`Qwen/Qwen3-Coder-Next`](https://huggingface.co/Qwen/Qwen3-Coder-Next) | Safetensors BF16 (40 分片) · `148.4 GiB` | BF16 需 2×80 GB GPU；自量化 Q4_K_M (~48 GiB) 适配 64 GB Mac / 双 24G 卡 | 🟡 需离线环境 | 阿里旗舰代码与软件工程 Agent 专项母本（256K 上下文），搭配 OpenCode / Cline 打造纯离线编程工作站。 |
| [`Huihui-GLM-5.3-Flash-abliterated-GGUF`](./models/llm/Huihui-GLM-5.3-Flash-abliterated-GGUF.md) | [`huihui-ai/Huihui-GLM-5.3-Flash-abliterated-GGUF`](https://huggingface.co/huihui-ai/Huihui-GLM-5.3-Flash-abliterated-GGUF) | GGUF (UD-Q4_K_XL / UD-Q6_K_XL + mmproj) · `458.9 GiB` | UD-Q4_K_XL 需 192–256 GB 内存；UD-Q6_K_XL 需 384 GB+ 内存 | 🟢 开箱即用 | GLM-5.3-Flash 去审查多模态现成 GGUF（256K 上下文，含 Q4/Q6 动态量化与视觉投影头），大内存工作站与 Mac Studio 开箱即跑。 |
| [`Qwen4-35B-A3B-Uncensored`](./models/llm/Qwen4-35B-A3B-Uncensored.md) | [`OpenUncensored/Qwen4-35B-A3B-Uncensored`](https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored) | Safetensors BF16 (33 分片) · `105.9 GiB` | BF16 原版需 2×80 GB GPU（消费卡请用同款 GGUF 版） | 🟡 需离线环境 | Qwen4 35B-A3B（每 token 仅激活 3B）去审查多模态 MoE 原生 BF16 母本（1M 上下文，含 20B n-gram 表、视觉塔与 MTP 头）。 |
| [`Qwen4-35B-A3B-Uncensored-GGUF`](./models/llm/Qwen4-35B-A3B-Uncensored-GGUF.md) | [`OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF`](https://huggingface.co/OpenUncensored/Qwen4-35B-A3B-Uncensored-GGUF) | GGUF (Q4_K_M / Q6_K / Q8_0 + mmproj + MTP) · `143.8 GiB` | Q4_K_M 仅需 16–24 GB 显存 + 32 GB 内存 | 🟢 开箱即用 | 日常单卡与 Mac 全能主力！仅激活 3B 且 20B n-gram 表默认从 SSD 按需读取，含视觉头与 MTP 投机加速头。 |
| [`gemma-4-31B-it`](./models/llm/gemma-4-31B-it.md) | [`google/gemma-4-31B-it`](https://huggingface.co/google/gemma-4-31B-it) | Safetensors BF16 (2 分片) · `58.3 GiB` | BF16 需 80 GB 显存；自量化 Q4_K_M (~19 GiB) 适配 24 GB 单卡 | 🟡 需离线环境 | Google Gemma 4 31B 稠密多模态旗舰母本（256K 上下文，含 550M 视觉编码器），逻辑推理与长文写作扎实。 |
| [`gemma-4-26B-A4B-it-GGUF`](./models/llm/gemma-4-26B-A4B-it-GGUF.md) | [`unsloth/gemma-4-26B-A4B-it-GGUF`](https://huggingface.co/unsloth/gemma-4-26B-A4B-it-GGUF) | GGUF (UD-Q4_K_XL / UD-Q8_K_XL / BF16 + mmproj + MTP) · `95.5 GiB` | UD-Q4_K_XL (15.8 GiB) 适配 16–24 GB 显存或 24 GB+ Mac | 🟢 开箱即用 | Gemma 4 26B-A4B（仅激活 4B）Unsloth 动态量化多模态 GGUF，单张 24G 显卡或 24–32G Mac 极速图文对话甜点。 |
| [`gemma-4-12B-it-qat-q4_0-gguf`](./models/llm/gemma-4-12B-it-qat-q4_0-gguf.md) | [`google/gemma-4-12B-it-qat-q4_0-gguf`](https://huggingface.co/google/gemma-4-12B-it-qat-q4_0-gguf) | GGUF (Official QAT Q4_0 + mmproj) · `6.7 GiB` | 8 GB 显存 或 12–16 GB 内存轻薄本 / Mac | 🟢 开箱即用 | Google 官方量化感知训练（QAT）直出的 4-bit 多模态 12B 模型（含 167 MiB 视觉头），8G 显存笔记本开箱即跑首选。 |
| [`medgemma-2-26B-A4B-it`](./models/llm/medgemma-2-26B-A4B-it.md) | [`google/medgemma-2-26B-A4B-it`](https://huggingface.co/google/medgemma-2-26B-A4B-it) 🔒 | Safetensors BF16 (2 分片) · `48.1 GiB` | BF16 需 64–80 GB 显存；自量化 Q4_K_M (~16 GiB) 适配 24 GB 单卡 | 🟡 需离线环境 | Google 医疗多模态 MoE 旗舰母本（基于 Gemma 4 架构，支持医学影像与临床文献推理；下载前需在 HF 登录同意协议）。 |
| [`medgemma-2-E4B-it`](./models/llm/medgemma-2-E4B-it.md) | [`google/medgemma-2-E4B-it`](https://huggingface.co/google/medgemma-2-E4B-it) 🔒 | Safetensors BF16 (单文件) · `14.9 GiB` | BF16 需 20–24 GB 显存；自量化 Q4_K_M (~5.1 GiB) 8 GB 显存即跑 | 🟡 需离线环境 | Google 轻量级医疗多模态母本（支持医学图像、音频与临床文本，单卡可跑；首次下载需在 HF 同意协议）。 |
| [`Qwen3.5-9B-Ultra-Uncensored-Heretic`](./models/llm/Qwen3.5-9B-Ultra-Uncensored-Heretic.md) | [`llmfan46/Qwen3.5-9B-ultra-uncensored-heretic`](https://huggingface.co/llmfan46/Qwen3.5-9B-ultra-uncensored-heretic) | Safetensors BF16 (单文件) · `17.6 GiB` | BF16 需 24 GB 显存；自量化 Q4_K_M (~5.6 GiB) 8 GB 显存即跑 | 🟡 需离线环境 | KL 散度仅 0.0241 的极低损 Heretic-ARA 消融 9B 母本（256K 上下文），完整保留原生视觉多模态塔。 |
| [`Qwen3.5-4B-heretic-2.0`](./models/llm/Qwen3.5-4B-heretic-2.0.md) | [`p-e-w/Qwen3.5-4B-heretic-2.0`](https://huggingface.co/p-e-w/Qwen3.5-4B-heretic-2.0) | Safetensors BF16 (2 分片) · `8.5 GiB` | BF16 需 12 GB 显存；自量化 Q4_K_M (~2.7 GiB) / Q8_0 (~4.5 GiB) 轻薄本即跑 | 🟡 需离线环境 | Heretic 原作者 p-e-w 亲制的 4B 2.0 ARA 低损消融母本（KL=0.0285，256K 上下文，完整保留视觉塔）。 |
| [`gemma-4-E4B-it-ultra-uncensored-heretic`](./models/llm/gemma-4-E4B-it-ultra-uncensored-heretic.md) | [`llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic`](https://huggingface.co/llmfan46/gemma-4-E4B-it-ultra-uncensored-heretic) | Safetensors BF16 (单文件) · `14.9 GiB` | BF16 需 20–24 GB 显存；自量化 Q4_K_M (~5.1 GiB) 8 GB 显存即跑 | 🟡 需离线环境 | KL 仅 0.0076 的近零损 Gemma 4 E4B 消融母本（128K 上下文），同时保留文本、图像与音频三模态输入能力。 |
| [`gemma-4-E2B-it-ultra-uncensored-heretic`](./models/llm/gemma-4-E2B-it-ultra-uncensored-heretic.md) | [`llmfan46/gemma-4-E2B-it-ultra-uncensored-heretic`](https://huggingface.co/llmfan46/gemma-4-E2B-it-ultra-uncensored-heretic) | Safetensors BF16 (单文件) · `9.6 GiB` | BF16 需 12 GB 显存；自量化 Q4_K_M (~3.2 GiB) 4 GB 显存 / 纯 CPU 秒跑 | 🟡 需离线环境 | 2.3B 有效参数的超轻量图+音+文全模态 Heretic 消融母本（128K 上下文），老旧笔记本与边缘设备随身利器。 |
| [`gpt-oss-20b-heretic-ara-v3`](./models/llm/gpt-oss-20b-heretic-ara-v3.md) | [`p-e-w/gpt-oss-20b-heretic-ara-v3`](https://huggingface.co/p-e-w/gpt-oss-20b-heretic-ara-v3) | Safetensors MXFP4 (3 分片) · `12.8 GiB` | 16 GB 显存（RTX 4060 Ti 16G / 4080 / 4090 / 24G Mac） | 🟡 需离线环境 | OpenAI gpt-oss-20b（21B 总参 / 激活 3.6B）Heretic 原作者 ARA v3 低损消融版，原生 MXFP4 仅 12.8 GiB，16G 单卡满血飞跑。 |
| [`loyal-6gb`](./models/llm/loyal-6gb.md) | [`LoyalAI/loyal-6gb`](https://huggingface.co/LoyalAI/loyal-6gb) | Ternary GGUF (TQ1_0 + 必需 runtime 补丁) · `5.7 GiB` | 8 GB 显存 或 12–16 GB 内存轻薄本 / Mac（需打补丁编译 llama.cpp） | 🟡 需离线环境 | 将 27B 模型以旋转基三值权重（-1/0/+1）压进 5.74 GiB 的工具调用强模（262K 上下文），需应用随仓补丁编译专用 llama-server。 |

### B. 生图、改图与音画同步视频生成（Image & Video · 9 款）

| 模型索引（点击查看部署手册） | 官方仓库直链 | 格式与参考体积 | 推荐硬件门槛 | 断网状态 | 核心定位 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| [`MiniMax-H3`](./models/image-video/MiniMax-H3.md) | [`MiniMaxAI/MiniMax-H3`](https://huggingface.co/MiniMaxAI/MiniMax-H3) | Diffusers BF16 (FL2VA + Ref2VA 完整原版) · `464.2 GiB` | 原版 BF16 需 ≥2×80 GB GPU（单卡请用 Comfy-Org 或 GGUF 重打包版） | 🟡 需离线环境 | MiniMax H3 音画同步视频生成（15 秒 24FPS + 32kHz 立体声）官方全精度 BF16 母本（含 FL2VA、Ref2VA 与官方提示词手册）。 |
| [`Comfy-Org-MiniMax-H3`](./models/image-video/Comfy-Org-MiniMax-H3.md) | [`Comfy-Org/MiniMax-H3`](https://huggingface.co/Comfy-Org/MiniMax-H3) | ComfyUI Safetensors (Pruned INT8/FP8 + TE/VAE + Turbo LoRA + ControlNet) · `144.6 GiB` | 16–24 GB 显存 + 32–64 GB 系统内存 | 🟢 开箱即用 | ComfyUI 官方重打包的 MiniMax-H3 音画同步视频主力套件（含 Pruned INT8/FP8、共享编码器/VAE、4/8 步 Turbo LoRA 与 ControlNet 2.0）。 |
| [`MiniMax-H3-GGUF-Unsloth`](./models/image-video/MiniMax-H3-GGUF-Unsloth.md) | [`unsloth/MiniMax-H3-GGUF`](https://huggingface.co/unsloth/MiniMax-H3-GGUF) | GGUF (Pruned Q4_K + Q4_K_M Text Encoder) · `38.2 GiB` | 12–16 GB 显存 + 32 GB 内存（支持纯 C++ sd-cli 零 Python 出视频） | 🟢 开箱即用 | Unsloth 剪枝版 MiniMax-H3 Q4 GGUF + 量化文本编码器，12–16G 显存可跑，且支持 stable-diffusion.cpp 纯 C++ 零 Python 生成有声视频。 |
| [`MiniMax-H3-GGUF-RealRebel`](./models/image-video/MiniMax-H3-GGUF-RealRebel.md) | [`realrebelai/MiniMax-H3_GGUFs`](https://huggingface.co/realrebelai/MiniMax-H3_GGUFs) | GGUF (Unpruned Q4_K_M + ComfyUI Workflows) · `50.6 GiB` | 16–24 GB 显存 + 32–48 GB 内存 | 🟢 开箱即用 | 未剪枝（Unpruned）完整权重的 MiniMax-H3 Q4_K_M GGUF（自带 FL2V/REF2V 工作流 JSON），完美兼容基于原版训练的第三方 LoRA。 |
| [`Comfy-Org-MiniMax-H3-Image`](./models/image-video/Comfy-Org-MiniMax-H3-Image.md) | [`Comfy-Org/MiniMax-H3-Image`](https://huggingface.co/Comfy-Org/MiniMax-H3-Image) | ComfyUI Safetensors (BF16 母本 + INT8 + W4A8) & GGUF Q4_K_M · `97.8 GiB` | W4A8 / GGUF Q4_K_M 适配 16–24 GB 显存；BF16 母本需 48 GB+ | 🟢 开箱即用 | MiniMax H3 Image 文生图、语义改图与角色替换全套（6 步极速出图，含 BF16 母本、INT8、W4A8、GGUF 及官方 PE 提示词扩写器）。 |
| [`Wan2.2-ComfyUI`](./models/image-video/Wan2.2-ComfyUI.md) | [`Comfy-Org/Wan-2.2`](https://huggingface.co/Comfy-Org/Wan-2.2) | ComfyUI Safetensors (5B FP16 + 14B FP16 母本 & FP8 + 4-step LoRA) · `192.0 GiB` | TI2V-5B 仅需 12–16 GB 显存；14B FP8 需 16–24 GB 显存 + 32 GB 内存 | 🟢 开箱即用 | Wan 2.2 视频生成完整重打包套件（含 TI2V-5B 轻量全能版、I2V/T2V-A14B 高低噪双专家 FP16 母本与 FP8 及 4 步加速 LoRA）。 |
| [`Qwen-Image-2.1-Uncensored-Omni-Quantized`](./models/image-video/Qwen-Image-2.1-Uncensored-Omni-Quantized.md) | [`chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized`](https://huggingface.co/chatrlabs/Qwen-Image-2.1-Uncensored-Omni-Quantized) | ComfyUI Safetensors (BF16 / INT8 / FP8) & GGUF (Q4~Q8) · `86.8 GiB` | Q4_K_M / Q5_K_M 仅需 8–12 GB 显存；INT8 / FP8 / Q8_0 适配 16–24 GB | 🟢 开箱即用 | Qwen-Image 2.1 去审查文生图与语义改图全精度合集（中英文海报文字渲染极强，8G 显存即可 4/8 步极速出图）。 |
| [`Qwen-Image-2.1-Base-Companion`](./models/image-video/Qwen-Image-2.1-Base-Companion.md) | [`Comfy-Org/Qwen-Image-2.1`](https://huggingface.co/Comfy-Org/Qwen-Image-2.1) | ComfyUI Safetensors (BF16/INT8 TE + VAE + 8-step LoRA + Tokenizer) · `27.6 GiB` | INT8 编码器 (8.7 GiB) 适配 8–16 GB 显存；BF16 编码器 (16.3 GiB) 适配 24 GB+ | 🟢 开箱即用 | 为 Qwen-Image-2.1 配套归档的 Qwen3-VL-8B 文本编码器（BF16/INT8）、专属 VAE、8-step Turbo LoRA 与 Diffusers 分词器。 |
| [`Image-Masters-ZImage-FLUX2Klein`](./models/image-video/Image-Masters-ZImage-FLUX2Klein.md) | [`Comfy-Org/Z-Image`](https://huggingface.co/Comfy-Org/Z-Image) | ComfyUI Safetensors BF16 (共享 Qwen3-4B 编码器) · `45.7 GiB` | 8–12 GB 显存（FLUX.2-Klein-4B 4 步极速 / Z-Image-Turbo 8 步秒出图） | 🟢 开箱即用 | Z-Image (Base/Turbo 6B) 与 FLUX.2-Klein-4B (Base/Distilled 4B) 四款 Apache 2.0 原生 BF16 母本合集，零拷贝共享 Qwen3-4B 编码器。 |

### C. 离线知识库检索重排与文档解析（RAG & OCR · 8 款）

| 模型索引（点击查看部署手册） | 官方仓库直链 | 格式与参考体积 | 推荐硬件门槛 | 断网状态 | 核心定位 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| [`Qwen3-Embedding-0.6B`](./models/rag-ocr/Qwen3-Embedding-0.6B.md) | [`Qwen/Qwen3-Embedding-0.6B`](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) | Safetensors BF16 (1.1 GiB，支持转 GGUF 零 Python 运行) · `1.1 GiB` | 2 GB 显存 或 4 GB 内存纯 CPU 常驻 | 🟡 需离线环境 | 轻量化多语言文本向量模型（32K 上下文，支持 32–1024 维 MRL 自由裁剪），笔记本纯 CPU 毫秒级构建离线知识库首选。 |
| [`Qwen3-Embedding-8B`](./models/rag-ocr/Qwen3-Embedding-8B.md) | [`Qwen/Qwen3-Embedding-8B`](https://huggingface.co/Qwen/Qwen3-Embedding-8B) | Safetensors BF16 (4 分片，最高 4096 维) · `14.1 GiB` | BF16 需 16–20 GB 显存；转 Q8_0 GGUF (~8.5 GiB) 适配 12 GB 显存 / 16G Mac | 🟡 需离线环境 | MTEB 多语言榜单旗舰级向量检索母本（40K 上下文，最高 4096 维 MRL），适合构建高召回率专业技术与跨语种离线知识库。 |
| [`Qwen3-Reranker-0.6B`](./models/rag-ocr/Qwen3-Reranker-0.6B.md) | [`Qwen/Qwen3-Reranker-0.6B`](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B) | Safetensors BF16 (单文件) · `1.1 GiB` | 2 GB 显存 或 4 GB 内存纯 CPU | 🟡 需离线环境 | 1.1 GiB 轻量级跨语言 RAG 重排序模型（40K 上下文），对初筛 Top-20 片段做毫秒级相关性精排，显著降低本地问答幻觉。 |
| [`Qwen3-Reranker-8B`](./models/rag-ocr/Qwen3-Reranker-8B.md) | [`Qwen/Qwen3-Reranker-8B`](https://huggingface.co/Qwen/Qwen3-Reranker-8B) | Safetensors BF16 (5 分片) · `15.3 GiB` | 18–24 GB 显存（单卡 RTX 4090 / 32 GB+ Mac） | 🟡 需离线环境 | 40K 超长上下文多语言重排旗舰母本，为复杂技术文档、法律医疗资料与代码库离线检索提供最高精排准确率。 |
| [`bge-m3`](./models/rag-ocr/bge-m3.md) | [`BAAI/bge-m3`](https://huggingface.co/BAAI/bge-m3) | PyTorch / ONNX (含 sparse & colbert 线性头) · `4.3 GiB` | 2–4 GB 显存 或 4 GB 内存纯 CPU | 🟡 需离线环境 | 智源经典多语混合检索模型（8K 上下文），单次推理同步输出稠密语义向量与稀疏关键词权重，主流知识库软件兼容性第一。 |
| [`PaddleOCR-VL-1.8`](./models/rag-ocr/PaddleOCR-VL-1.8.md) | [`PaddlePaddle/PaddleOCR-VL-1.8`](https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8) | Safetensors BF16 (原生兼容 Hugging Face Transformers，无需装 Paddle) · `1.8 GiB` | 4–6 GB 显存 或 8 GB 内存 CPU / Apple Silicon Mac | 🟡 需离线环境 | 0.9B 轻量文档多模态解析霸主（OmniDocBench 领先），无需安装 Paddle 框架，直接通过 Transformers 精准提取文字、合并表格与 LaTeX 公式。 |
| [`GLM-OCR`](./models/rag-ocr/GLM-OCR.md) | [`zai-org/GLM-OCR`](https://huggingface.co/zai-org/GLM-OCR) | Safetensors BF16 (CogViT + GLM 解码器) · `2.5 GiB` | 4 GB 显存 或 6 GB 内存 CPU / Apple Silicon Mac | 🟡 需离线环境 | 智谱 0.9B 超轻量 OCR 专精模型（128K 上下文），仅占 2.5 GiB，高速批量解析发票、复杂表格、手写笔记与凌乱扫描件。 |
| [`DeepSeek-OCR-2`](./models/rag-ocr/DeepSeek-OCR-2.md) | [`deepseek-ai/DeepSeek-OCR-2`](https://huggingface.co/deepseek-ai/DeepSeek-OCR-2) | Safetensors BF16 (单分片 + 自定义推理代码) · `6.3 GiB` | 8–12 GB 显存（RTX 3060 12G / 4070+ / 16 GB+ Mac） | 🟡 需离线环境 | DeepSeek 第二代光学二维压缩文档 OCR 模型，支持 <|grounding|> 版面坐标定位与双栏学术论文精准还原为结构化 Markdown。 |

### D. 语音识别、零样本语音克隆与音乐生成（ASR / TTS / Music · 12 款）

| 模型索引（点击查看部署手册） | 官方仓库直链 | 格式与参考体积 | 推荐硬件门槛 | 断网状态 | 核心定位 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| [`whisper-large-v3-turbo`](./models/audio-music/whisper-large-v3-turbo.md) | [`openai/whisper-large-v3-turbo`](https://huggingface.co/openai/whisper-large-v3-turbo) | Safetensors FP16 + whisper.cpp 单文件 GGML · `3.0 GiB` | 2–4 GB 显存 或 4 GB 内存纯 CPU 全平台超实时转录 | 🟢 开箱即用 | 比 Large V3 快 4–6 倍的日常离线语音转文字主力，搭配 ggml-large-v3-turbo.bin 与 whisper.cpp 可零 Python 一条命令直出 SRT 字幕。 |
| [`whisper-large-v3`](./models/audio-music/whisper-large-v3.md) | [`openai/whisper-large-v3`](https://huggingface.co/openai/whisper-large-v3) | Safetensors FP16 (2.88 GiB 主权重) · `2.9 GiB (全仓含 FP32/Flax 共 23 GiB)` | 4–6 GB 显存 或 8 GB 内存纯 CPU | 🟡 需离线环境 | OpenAI Whisper Large V3 完整精度原版，擅长重口音、嘈杂录音识别，并独占“任意语种音频直接离线翻译为英文”能力。 |
| [`Kokoro-82M`](./models/audio-music/Kokoro-82M.md) | [`hexgrad/Kokoro-82M`](https://huggingface.co/hexgrad/Kokoro-82M) | PyTorch (.pth + 54 音色) & sherpa-onnx 自包含离线包 · `0.7 GiB` | 纯 CPU 超实时运行（仅占 ~500 MB 内存，零显卡门槛） | 🟢 开箱即用 | 仅 82M 参数却媲美商业播报质量的极速轻量 TTS（Apache 2.0，内置 50+ 音色），配合 sherpa-onnx 归档包可 100% 免 Python 零联网发声。 |
| [`chatterbox`](./models/audio-music/chatterbox.md) | [`ResembleAI/chatterbox`](https://huggingface.co/ResembleAI/chatterbox) | Safetensors (英文原版 + 23 语种 Multilingual V3) · `12.9 GiB` | 4–6 GB 显存（RTX 3060+ / Apple Silicon Mac MPS） | 🟡 需离线环境 | Resemble AI 开源 0.5B 情感语音克隆模型（MIT 协议），支持 23 语种零样本克隆、副语言笑声叹气及情绪夸张度滑块调节。 |
| [`Qwen3-TTS-12Hz-1.7B-Base`](./models/audio-music/Qwen3-TTS-12Hz-1.7B-Base.md) | [`Qwen/Qwen3-TTS-12Hz-1.7B-Base`](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base) | Safetensors BF16 (Apache 2.0) · `4.2 GiB` | 6–8 GB 显存（RTX 3060/4060+ 或 16 GB Apple Silicon Mac） | 🟡 需离线环境 | Qwen3-TTS 1.7B 零样本声音克隆主力（仅需 3 秒参考音频即可高还原克隆中/英/日/韩等 10 语种，首包流式延迟 <100ms）。 |
| [`Qwen3-TTS-12Hz-1.7B-CustomVoice`](./models/audio-music/Qwen3-TTS-12Hz-1.7B-CustomVoice.md) | [`Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice`](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice) | Safetensors BF16 (Apache 2.0) · `4.2 GiB` | 6–8 GB 显存（RTX 3060/4060+ 或 16 GB Apple Silicon Mac） | 🟡 需离线环境 | 无需准备参考录音，开箱直接调用 9 款精调中英日韩与方言音色（如 Vivian、Uncle_Fu、四川话 Eric），支持自然语言控制情绪与语速。 |
| [`Qwen3-TTS-12Hz-1.7B-VoiceDesign`](./models/audio-music/Qwen3-TTS-12Hz-1.7B-VoiceDesign.md) | [`Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign`](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign) | Safetensors BF16 (Apache 2.0) · `4.2 GiB` | 6–8 GB 显存（RTX 3060/4060+ 或 16 GB Apple Silicon Mac） | 🟡 需离线环境 | 零参考音频，直接用文字描述人物性别、年龄、音色质感与情绪设定凭空“捏”出专属虚拟角色声线。 |
| [`Qwen3-TTS-Tokenizer-12Hz`](./models/audio-music/Qwen3-TTS-Tokenizer-12Hz.md) | [`Qwen/Qwen3-TTS-Tokenizer-12Hz`](https://huggingface.co/Qwen/Qwen3-TTS-Tokenizer-12Hz) | Safetensors (独立 Speech Tokenizer) · `0.6 GiB` | 2 GB 显存 或 4 GB 内存纯 CPU | 🟡 需离线环境 | Qwen3-TTS 配套 12Hz 离散语音编解码器，用于音频与离散 Token 互转，或为第三方离线推理引擎提供显式本地 Tokenizer 路径。 |
| [`Fun-CosyVoice3-0.5B-2512`](./models/audio-music/Fun-CosyVoice3-0.5B-2512.md) | [`FunAudioLLM/Fun-CosyVoice3-0.5B-2512`](https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512) | PyTorch / ONNX (含 Base + RL 强化权重与 BlankEN 分词器) · `9.1 GiB` | 4–6 GB 显存（RTX 3060 / 4060+ 或 16 GB Apple Silicon Mac） | 🟡 需离线环境 | 阿里 FunAudioLLM CosyVoice 3.0（2512 版），粤语/川渝/东北/沪语等中文方言、副语言插播与跨语种 3 秒克隆表现极佳。 |
| [`IndexTTS-2.5`](./models/audio-music/IndexTTS-2.5.md) | [`IndexTeam/IndexTTS-2.5`](https://huggingface.co/IndexTeam/IndexTTS-2.5) | PyTorch / Safetensors (含 config.yaml 与全套 2.5 权重) · `5.1 GiB` | 6–8 GB 显存（RTX 3060+ / Apple Silicon Mac） | 🟡 需离线环境 | B 站 IndexTeam 开源工业级零样本 TTS 2.5（支持中/英/日/西/阿），支持独立指定“音色参考音频”与“情绪参考音频”及精准时长控制。 |
| [`VoxCPM2`](./models/audio-music/VoxCPM2.md) | [`openbmb/VoxCPM2`](https://huggingface.co/openbmb/VoxCPM2) | Safetensors + AudioVAE (4.6 GiB) · `4.6 GiB` | 8–10 GB 显存（RTX 3060 12G / 4070+ / 16 GB Mac） | 🟡 需离线环境 | 面壁智能 OpenBMB 无离散 Tokenizer 端到端连续表征 TTS 2.0，呼吸感与自然度极高，支持括号内嵌声线描述与零样本克隆。 |
| [`Ace-Step1.5`](./models/audio-music/Ace-Step1.5.md) | [`ACE-Music/Ace-Step1.5`](https://huggingface.co/ACE-Music/Ace-Step1.5) | Safetensors BF16 (含 Turbo DiT + 5Hz 歌词规划 LM + Audio VAE) · `9.4 GiB` | 8–12 GB 显存（RTX 3060 12G / 4060 Ti+ / 16 GB+ Mac） | 🟢 开箱即用 | 阶跃星辰 × ACE 开源 AI 音乐大模型 1.5，输入曲风标签与结构化歌词，8 步 Turbo 十几秒生成 2–4 分钟带清晰中英人声的完整歌曲。 |

---

## 5. 配套离线工程指南

| 文档 | 内容概要 |
| :--- | :--- |
| [**`docs/ai-tools.md`**](./docs/ai-tools.md) | **离线运行工具箱清单**：`ComfyUI`、`llama.cpp`、`stable-diffusion.cpp`、`LM Studio`、`Strata`、`Basalt`、`Ollama`、`OpenCode`、`Cline`、`whisper.cpp`、`sherpa-onnx` 官方下载源与断网配置 |
| [**`docs/quantization-guide.md`**](./docs/quantization-guide.md) | **通用离线自量化实战手册**：断网将 `BF16/FP16` 母本压制为 `GGUF`（含多模态 `--mmproj` 拆分与低比特 `imatrix` 校准）及 DiT `FP8` |
| [**`docs/offline-infra-kit.md`**](./docs/offline-infra-kit.md) | **裸机断网基建准备清单**：面向全新空白操作系统的运行库（7-Zip / FFmpeg / Python Standalone / uv）、离线 Docker 镜像与 Python Wheelhouse 导出教程 |
| [**`extra_model_paths.yaml`**](./extra_model_paths.yaml) | **ComfyUI 零拷贝共享权重配置**：只改一行 `base_path` 即可跨模型复用共享 Text Encoder、VAE 与加速 LoRA（省去数百 GB 重复拷贝） |

---

## 6. 本地启动交互式 Web 索引站（Next.js + Magic UI）

本仓库同时内置一个直接读取 `models/**/*.md` 与 `docs/*.md` 构建的 **Hugging Face Hub 风格静态模型检索网站**（零独立数据库，修改任意 Markdown 提交后自动同步）：

- **Windows 一键启动**：直接双击根目录 [`start.bat`](./start.bat)（若未安装满足 `>= 20.9.0` 的 Node.js，会自动下载并校验官方便携版至 `.runtime/node/`；依赖与构建产物就绪后直接秒开并弹出浏览器；如需强制重新构建可执行 `start.bat --rebuild`）。

```bash
npm install
npm run build
npm run start
```

将仓库导入 [Vercel](https://vercel.com/) 即可零配置一键部署上线，后续每次 `git push` 自动触发静态重构建。

---

## 7. 合规、版权归属与免责声明

- 本项目仓库内的原创整理文档与网站前端代码基于 [MIT License](./LICENSE) 开源。
- **版权归属**：本仓库仅提供公开模型仓库的名称索引、官方链接跳转与部署命令参考，**不包含任何模型权重文件**。所有被索引模型的权重、配置文件、推理代码与品牌标识，其知识产权、使用限制与最终解释权均归各自原作者或发布机构所有。
