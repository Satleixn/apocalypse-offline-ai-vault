---
title: "裸机断网基建准备清单"
description: "在全新空白操作系统上实现 100% 拔网线运行 Python / Docker / C++ 编译型模型所需的离线底座清单"
order: 3
---

# 裸机断网基建准备清单（Air-Gapped Infrastructure Kit）

索引中的模型按离线依赖深度分为两级：
- **🟢 开箱断网即用**：仅凭 GGUF / ONNX 权重与 [`AI-Tools`](./ai-tools.md) 中的独立可执行程序（`llama.cpp`、`LM Studio`、`Ollama`、`ComfyUI` 便携包、`stable-diffusion.cpp`、`whisper.cpp`、`sherpa-onnx`）即可零依赖运行。
- **🟡 需离线运行环境**：如原生 PyTorch/Safetensors 模型（TTS 语音克隆、OCR、RAG 向量检索、高精度 BF16 母本）、多卡 FP8 集群推理（vLLM / SGLang）或需打补丁自编译的模型（`loyal-6gb`）。若目标是**全新重装系统的空白裸机也能断网部署**，建议提前按以下三层清单归档底层安装包。

---

## 1. Tier 1 — 系统基础运行库与通用工具（约 1.5–8 GB）

| 组件 | 用途说明 | 官方下载源 |
| :--- | :--- | :--- |
| **7-Zip** | 解压 `.7z` / `.tar.xz` / `.tar.zst` 大体积便携包与模型归档 | [7-zip.org](https://www.7-zip.org/) · [ip7z/7zip Releases](https://github.com/ip7z/7zip/releases) |
| **FFmpeg (GPL Build)** | **所有视频、ASR、TTS 与音乐模型的音视频编解码硬依赖** | [ffmpeg.org](https://ffmpeg.org/download.html) · [FFmpeg-Builds Releases](https://github.com/FFmpeg-Builds/FFmpeg-Builds/releases) |
| **Git** | 离线应用补丁（`git apply`）及本地代码管理 | [git-scm.com](https://git-scm.com/downloads) · [Git for Windows](https://github.com/git-for-windows/git/releases) |
| **Python Standalone (3.12)** | 免安装、零注册表依赖的跨平台便携 Python 3.12 运行时 | [astral-sh/python-build-standalone](https://github.com/astral-sh/python-build-standalone/releases) |
| **uv** | 极速创建离线虚拟环境并从本地目录安装 `.whl` 包 | [astral-sh/uv Releases](https://github.com/astral-sh/uv/releases) |
| **VC++ Redistributable** | Windows 裸机运行 `llama.cpp`、`sd.cpp` 与 PyTorch 必需运行库 | [Microsoft VC++ Redist](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) |
| **显卡离线驱动 & CUDA Toolkit** | 重装系统后的显卡完整驱动包及 `CUDA Toolkit 12.6 / 13.x` 本地安装包 | [NVIDIA Drivers](https://www.nvidia.com/en-us/drivers/) · [CUDA Toolkit Archive](https://developer.nvidia.com/cuda-toolkit-archive) |

---

## 2. Tier 2 — Docker 离线镜像与 Python Wheelhouse 导出

### 2.1 核心推理容器离线归档（适合 Linux 多卡推理与本地 Web 面板）
在有网机器上提前拉取并导出为 `.tar.gz`，断网机器通过 `docker load < xxx.tar.gz` 即可恢复：
```bash
# 1. vLLM 官方推理镜像（适配 GLM-5.3 / Qwen4 / Gemma 4 / MedGemma / GLM-OCR 等）
docker pull vllm/vllm-openai:latest
docker save vllm/vllm-openai:latest | gzip > vllm-openai-latest.tar.gz

# 2. SGLang 官方推理镜像（适配 DeepSeek-V4.1 Engram 卸载 / Kimi-K3.1 / MiniMax-H3 等）
docker pull lmsysorg/sglang:latest
docker save lmsysorg/sglang:latest | gzip > sglang-latest.tar.gz

# 3. Open WebUI 完整前端+后端离线镜像
docker pull ghcr.io/open-webui/open-webui:main
docker save ghcr.io/open-webui/open-webui:main | gzip > open-webui-main.tar.gz
```

### 2.2 Python 离线 Wheelhouse 打包（解锁 TTS / OCR / RAG / 自量化）
在目标同构操作系统（Windows x64 或 Linux x64，Python 3.12）有网时一次性下载全部 `.whl`：
```bash
mkdir -p wheelhouse
pip download -d wheelhouse --extra-index-url https://download.pytorch.org/whl/cu126 \
  torch torchvision torchaudio \
  transformers accelerate safetensors sentencepiece tiktoken protobuf einops \
  diffusers peft pillow soundfile librosa scipy numpy gguf \
  sentence-transformers FlagEmbedding faster-whisper \
  qwen-tts voxcpm chatterbox-tts gradio openai fastapi uvicorn

# 断网环境零联网安装：
pip install --no-index --find-links=./wheelhouse torch transformers sentence-transformers
```

### 2.3 模型配套官方推理代码仓库（建议同步 `git clone` 或归档 `.tar.gz`）
部分语音与音乐模型的推理逻辑位于独立代码仓，需与 Hugging Face 权重配套保存：
- **Qwen3-TTS**：[https://github.com/QwenLM/Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)
- **Fun-CosyVoice3**：[https://github.com/QwenAudio/CosyVoice](https://github.com/QwenAudio/CosyVoice)
- **IndexTTS-2.5**：[https://github.com/index-tts/index-tts](https://github.com/index-tts/index-tts)
- **VoxCPM2**：[https://github.com/OpenBMB/VoxCPM](https://github.com/OpenBMB/VoxCPM)
- **Chatterbox**：[https://github.com/resemble-ai/chatterbox](https://github.com/resemble-ai/chatterbox)
- **ACE-Step 1.5**：[https://github.com/ACE-Music/ACE-Step-1.5](https://github.com/ACE-Music/ACE-Step-1.5)

---

## 3. Tier 3 — 离线 C++ 编译工具链（用于打补丁自编译 `llama.cpp`）

针对需要应用源码补丁再编译的模型（如 [`loyal-6gb`](../models/llm/loyal-6gb.md)）：
- **CMake**：[Kitware/CMake Releases](https://github.com/Kitware/CMake/releases)
- **Ninja**：[ninja-build/ninja Releases](https://github.com/ninja-build/ninja/releases)
- **编译器**：Linux 预备 `build-essential` 离线 deb/rpm 包；macOS 预装 Xcode Command Line Tools；Windows 可通过微软官方引导器导出离线布局：
  ```powershell
  vs_BuildTools.exe --layout C:\vs_buildtools_offline --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended --lang en-US
  ```
