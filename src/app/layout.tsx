import type { Metadata } from "next";
import { IBM_Plex_Mono, Source_Sans_3 } from "next/font/google";
import Link from "next/link";
import { ExternalLink, ShieldAlert } from "lucide-react";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apocalypse-offline-ai-vault.vercel.app"),
  title: "末日离线 AI 模型索引与部署手册 | Apocalypse Offline AI Vault",
  description:
    "收录 49 款全模态开源 AI 模型与 10 款离线推理工具的官方下载直链及紧凑版中文断网部署指南（纯索引与教程，不含模型文件）。",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${sourceSans.variable} ${plexMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-black selection:bg-[#e9f2ff] selection:text-[#1447e6]">
        {/* Hugging Face DESIGN.md 65px Top Navigation with 1px #f3f4f6 bottom rule */}
        <header className="sticky top-0 z-40 h-[65px] bg-white/95 backdrop-blur-sm border-b border-[#f3f4f6]">
          <div className="max-w-[1280px] mx-auto h-full px-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-6 min-w-0">
              <Link
                href="/"
                className="flex items-center gap-2.5 text-[#101828] shrink-0 pressable"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-[8px] bg-[#0b0f19] border border-[#232730] flex items-center justify-center shrink-0 shadow-xs"
                >
                  <svg className="w-6 h-6" viewBox="0 0 32 32" fill="none">
                    <path
                      d="M7.5 6.5H24.5L27.5 11.5V23.5C27.5 24.6 26.6 25.5 25.5 25.5H6.5C5.4 25.5 4.5 24.6 4.5 23.5V11.5L7.5 6.5Z"
                      stroke="#5ee9b5"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 20.5L15.2 10.5L19.4 20.5M12.5 17.5H17.9"
                      stroke="#ffffff"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="22.8" cy="14" r="1.7" fill="#5ee9b5" />
                    <circle cx="22.8" cy="19.5" r="1.7" fill="#ffd230" />
                  </svg>
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-mono-repo text-[10px] font-bold tracking-[0.14em] text-[#6a7282] uppercase mb-0.5">
                    Apocalypse
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-[#101828] font-bold text-[16px] tracking-tight leading-none whitespace-nowrap">
                      Offline AI Vault
                    </span>
                    <span className="badge-hf-pro text-[#0b0f19] font-mono-repo text-[10.5px] font-bold px-1.5 py-0.5 rounded-[5px] border border-[#e5e7eb] leading-none">
                      HUB
                    </span>
                  </span>
                </span>
              </Link>

              <nav aria-label="主导航" className="hidden md:flex items-center gap-1 text-[15px] text-[#364153]">
                <Link
                  href="/#models"
                  className="px-2.5 py-1.5 rounded-[6px] hover:bg-[#f9fafb] hover:text-black transition-colors"
                >
                  模型总库 (49)
                </Link>
                <Link
                  href="/docs/ai-tools"
                  className="px-2.5 py-1.5 rounded-[6px] hover:bg-[#f9fafb] hover:text-black transition-colors"
                >
                  离线工具箱
                </Link>
                <Link
                  href="/docs/quantization-guide"
                  className="px-2.5 py-1.5 rounded-[6px] hover:bg-[#f9fafb] hover:text-black transition-colors"
                >
                  自量化手册
                </Link>
                <Link
                  href="/docs/offline-infra-kit"
                  className="px-2.5 py-1.5 rounded-[6px] hover:bg-[#f9fafb] hover:text-black transition-colors"
                >
                  裸机断网基建
                </Link>
                <Link
                  href="/docs/extra-model-paths"
                  className="px-2.5 py-1.5 rounded-[6px] hover:bg-[#f9fafb] hover:text-black transition-colors font-mono-repo text-[13.5px]"
                >
                  extra_model_paths.yaml
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="https://github.com/Satleixn/apocalypse-offline-ai-vault"
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 h-[32px] px-3.5 rounded-full bg-[#101828] text-white text-[13.5px] font-semibold hover:bg-black"
              >
                <span>GitHub 仓库</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </header>

        {/* Mobile Secondary Quick Nav */}
        <div className="md:hidden border-b border-[#f3f4f6] bg-[#f9fafb] px-4 py-2 overflow-x-auto">
          <div className="flex items-center gap-2 text-[13px] text-[#364153] whitespace-nowrap">
            <Link href="/#models" className="px-2.5 py-1 rounded-[6px] bg-white border border-[#e5e7eb] font-medium">
              49 模型索引
            </Link>
            <Link href="/docs/ai-tools" className="px-2.5 py-1 rounded-[6px] bg-white border border-[#e5e7eb]">
              离线工具箱
            </Link>
            <Link href="/docs/quantization-guide" className="px-2.5 py-1 rounded-[6px] bg-white border border-[#e5e7eb]">
              自量化手册
            </Link>
            <Link href="/docs/offline-infra-kit" className="px-2.5 py-1 rounded-[6px] bg-white border border-[#e5e7eb]">
              裸机基建清单
            </Link>
            <Link href="/docs/extra-model-paths" className="px-2.5 py-1 rounded-[6px] bg-white border border-[#e5e7eb] font-mono-repo text-[12px]">
              extra_model_paths
            </Link>
          </div>
        </div>

        <main className="flex-1">{children}</main>

        {/* Hugging Face DESIGN.md Footer with 1px #f3f4f6 top rule & mandatory attribution disclaimer */}
        <footer className="border-t border-[#f3f4f6] bg-white mt-16">
          <div className="max-w-[1280px] mx-auto px-4 py-8 space-y-4">
            <div className="rounded-[8px] bg-[#f9fafb] border border-[#e5e7eb] p-4 flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-[#4a5565] shrink-0 mt-0.5" />
              <div className="text-[13px] leading-relaxed text-[#4a5565]">
                <strong className="text-[#101828] font-semibold">合规、版权归属与免责声明：</strong>
                本网站及配套 GitHub 仓库仅作开源 AI 模型与离线运行工具的<strong>官方下载索引及简化版中文部署操作整理</strong>，不托管、不存储、不分流任何模型权重或二进制安装包。清单所涉全部模型、源码及商标的著作权、许可条款与最终解释权均归各原作者及原发布机构所有。
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#6a7282]">
              <div className="flex items-center gap-2 font-mono-repo text-[12.5px]">
                <span>Apocalypse Offline AI Vault</span>
                <span>·</span>
                <span>MIT License (Docs &amp; Index UI)</span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/#models" className="hover:text-black">
                  模型索引 (49)
                </Link>
                <Link href="/docs/ai-tools" className="hover:text-black">
                  离线工具箱
                </Link>
                <Link href="/docs/quantization-guide" className="hover:text-black">
                  离线自量化
                </Link>
                <Link href="/docs/offline-infra-kit" className="hover:text-black">
                  裸机基建
                </Link>
                <a
                  href="https://github.com/Satleixn/apocalypse-offline-ai-vault"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-black"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
