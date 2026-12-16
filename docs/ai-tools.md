---
title: "离线 AI 运行工具箱清单（AI-Tools）"
description: "10 款核心离线推理引擎、桌面客户端与 AI 编程工具的官方下载源与断网配置速查"
order: 1
---

# 离线 AI 运行工具箱清单（`AI-Tools`）

所有工具均列出**唯一官方发布源**。建议在有网环境提前下载对应平台的离线安装包或便携压缩包，归档至本地工具目录（如 `/path/to/ai-vault/AI-Tools/`），断网后直接解压或离线安装即可运行。

---

## 1. 任务与工具速选矩阵

| 使用场景 | 推荐离线工具 | 官方发布源 | 支持平台 |
| :--- | :--- | :--- | :--- |
| **零门槛图形界面与超大 MoE 混合推理** | **LM Studio** / **Strata** / **Basalt** | [lmstudio.ai](https://lmstudio.ai/) · [Niko1221/Strata](https://github.com/Niko1221/Strata/releases) · [jesdga95/basalt](https://github.com/jesdga95/basalt/releases) | Win / Linux / macOS |
| **命令行与 OpenAI 兼容 API 服务（最稳、最快支持新架构）** | **llama.cpp** | [ggml-org/llama.cpp Releases](https://github.com/ggml-org/llama.cpp/releases) | Win / Linux / macOS |
| **后台常驻本地模型服务** | **Ollama** | [ollama/ollama Releases](https://github.com/ollama/ollama/releases) | Win / Linux / macOS |
| **生图 / 改图 / 视频 / 音乐节点工作流** | **ComfyUI** + **ComfyUI-GGUF** | [Comfy-Org/ComfyUI Releases](https://github.com/Comfy-Org/ComfyUI/releases) · [city96/ComfyUI-GGUF](https://github.com/city96/ComfyUI-GGUF) | Win / Linux / macOS |
| **纯 C++ 零 Python 跑 GGUF 生图与视频** | **stable-diffusion.cpp** | [leejet/stable-diffusion.cpp Releases](https://github.com/leejet/stable-diffusion.cpp/releases) | Win / Linux / macOS |
| **本地离线 AI 编程 Agent** | **OpenCode** / **Cline (VSIX)** | [anomalyco/opencode Releases](https://github.com/anomalyco/opencode/releases) · [cline/cline Releases](https://github.com/cline/cline/releases) | Win / Linux / macOS |
| **零 Python 离线语音识别与语音合成** | **whisper.cpp** / **sherpa-onnx** | [ggml-org/whisper.cpp](https://github.com/ggml-org/whisper.cpp/releases) · [k2-fsa/sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/releases) | Win / Linux / macOS |
| **本地多会话 Web 聊天面板（推荐离线 Docker 镜像）** | **Open WebUI** | [open-webui/open-webui](https://github.com/open-webui/open-webui) | Docker (Win / Linux / macOS) |

---

## 2. 核心引擎断网配置要点

### 2.1 ComfyUI（便携包 + 零拷贝共享权重）
- **版本建议**：`v0.49.0+`（原生内置 MiniMax-H3、MiniMax-H3-Image、Wan 2.2、Qwen-Image-2.1、Z-Image、FLUX.2、ACE-Step 1.5 工作流模板）。NVIDIA RTX 显卡优先下载 **`cu130` 便携包**（`int8_convrot` 量化权重必需）；旧显卡驱动可备一份 `cu126` 便携包（改用 `fp8_scaled` 或 `GGUF`）。
- **离线接入步骤**：
  1. 解压 ComfyUI 便携包，并将 [`ComfyUI-GGUF`](https://github.com/city96/ComfyUI-GGUF) 解压至 `ComfyUI/custom_nodes/ComfyUI-GGUF/`。
  2. 将本仓库根目录的 [`extra_model_paths.yaml`](../extra_model_paths.yaml) 复制到 `ComfyUI/extra_model_paths.yaml`，仅需将 `base_path:` 改为你的本地模型库根目录（例如 `C:/ai-vault/` 或 `/opt/ai-vault/`）。
  3. 启动时附加防联网环境变量（`HF_HUB_OFFLINE=1`），打开 `http://127.0.0.1:8188` 即可直接加载全部模型。

### 2.2 `llama.cpp`（GGUF 主力推理服务）
- **Windows 注意事项**：下载 `llama-*-bin-win-cuda-*.zip` 时，必须同步下载同版本的 **`cudart-llama-bin-win-cuda-*.zip`** 并解压进**同一个文件夹**；A 卡/核显选 `vulkan` 版；Apple Silicon Mac 选 `macos-arm64`（原生启用 Metal 加速）。
- **一行启动内置网页与 OpenAI API**：
  ```bash
  llama-server -m "/path/to/ai-vault/gemma-4-12B-it-qat-q4_0-gguf/gemma-4-12b-it-qat-q4_0.gguf" \
    --mmproj "/path/to/ai-vault/gemma-4-12B-it-qat-q4_0-gguf/mmproj-gemma-4-12b-it-qat-q4_0.gguf" \
    -ngl 99 -c 16384 --jinja --host 127.0.0.1 --port 8080
  ```
  浏览器访问 `http://127.0.0.1:8080` 即可图文对话，同时暴露 `http://127.0.0.1:8080/v1` 供编程工具调用。

### 2.3 Ollama / LM Studio / Strata / Basalt（桌面端与超大 MoE 混合卸载）
- **LM Studio**：打开设置将 `Models Directory` 指向本地模型库目录，即可自动扫描离线 GGUF，内置 `http://127.0.0.1:1234/v1` 接口。
- **Strata & Basalt（消费级显卡 + 内存混合跑超大 MoE 利器）**：
  - **[Strata (`Niko1221/Strata`)](https://github.com/Niko1221/Strata/releases)**：跨平台（NVIDIA / AMD / Intel / Apple Silicon）一键式本地推理引擎，擅长将 `Qwen4-35B-A3B`、`GLM-5.3-Flash` 等大容量 MoE 专家层分流至系统内存运行。
  - **[Basalt (`jesdga95/basalt`)](https://github.com/jesdga95/basalt/releases)**（官网 [basaltllm.com](https://basaltllm.com/)）：源自 Strata 生态、专为 **NVIDIA Blackwell 架构（RTX 50 系 `sm_120` / DGX Spark & RTX Spark `sm_121` + R580+ 驱动 + CUDA 13）** 深度特化的极速本地推理引擎，可将超出显存的 MoE 专家层分流至系统内存，支持 `DeepSeek-V4.1-Flash`、`Qwen4-35B-A3B`、`GLM-5.3-Flash`、`Gemma 4` 等并同时暴露内置 Web UI 与 OpenAI / Anthropic 兼容接口：
    - **断网前置注意**：① Basalt 使用专属 `.basalt` 模型包（如 `NVFP4.basalt`，与普通 `.gguf` 不通用，需在有网时提前归档对应 `.basalt` 包并在解压目录执行一次 `uv sync` 固化 `.venv`）；② Windows 运行时需将 CUDA 13 的 `cublas64_13.dll` 与 `cublasLt64_13.dll` 放入 `PATH` 或 `basalt.exe` 同级目录。
    - **离线自检与启动**：
      ```bash
      # 1. 一行自检驱动、GPU、cuBLAS 与离线 Python 依赖
      ./bin/basalt doctor          # Windows: .\bin\basalt.exe doctor

      # 2. 编写 basalt_config.json (指定本地 .basalt 模型路径与端口) 后离线启动
      ./bin/basalt serve --config basalt_config.json
      ```
- **Ollama**（无需联网 `ollama pull`）：新建单行文本文件 `Modelfile`，写入 `FROM /path/to/model.gguf`，执行：
  ```bash
  ollama create local-llm -f Modelfile
  ollama run local-llm
  ```

### 2.4 OpenCode & Cline（断网 AI 写代码）
- **Cline 离线安装**：从官方 Releases 下载 `.vsix` 文件，在 VS Code 执行 `code --install-extension cline-*.vsix`（或扩展面板右上角 `Install from VSIX...`）。
- **接入本地模型**：将 API Provider 设为 `OpenAI Compatible`，Base URL 填 `http://127.0.0.1:8080/v1`（`llama-server`）或 `http://127.0.0.1:11434/v1`（Ollama），API Key 随意填写非空字符串即可完全离线编程。
