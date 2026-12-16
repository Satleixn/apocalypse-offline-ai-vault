import React from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ModelCategory } from "@/lib/vault";
import { CopyCodeBlock } from "./CopyCodeBlock";

function resolveVaultHref(href: string, currentCategory?: ModelCategory): string {
  if (!href || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("#")) {
    return href;
  }

  const clean = href.split("#")[0];

  if (clean.endsWith("extra_model_paths.yaml")) {
    return "/docs/extra-model-paths";
  }

  const docsMatch = clean.match(/(?:^|\/)docs\/([A-Za-z0-9_.-]+)\.md$/);
  if (docsMatch) {
    return `/docs/${docsMatch[1]}`;
  }

  // Matches ./ai-tools.md when inside a /docs/* page
  if (!currentCategory && /^\.\/([A-Za-z0-9_.-]+)\.md$/.test(clean)) {
    const m = clean.match(/^\.\/([A-Za-z0-9_.-]+)\.md$/);
    if (m) return `/docs/${m[1]}`;
  }

  const modelsMatch = clean.match(/(?:^|\/)models\/(llm|image-video|rag-ocr|audio-music)\/([A-Za-z0-9_.-]+)\.md$/);
  if (modelsMatch) {
    return `/models/${modelsMatch[1]}/${modelsMatch[2]}`;
  }

  const crossCatMatch = clean.match(/^\.\.\/(llm|image-video|rag-ocr|audio-music)\/([A-Za-z0-9_.-]+)\.md$/);
  if (crossCatMatch) {
    return `/models/${crossCatMatch[1]}/${crossCatMatch[2]}`;
  }

  if (currentCategory) {
    const siblingMatch = clean.match(/^\.\/([A-Za-z0-9_.-]+)\.md$/);
    if (siblingMatch) {
      return `/models/${currentCategory}/${siblingMatch[1]}`;
    }
  }

  return href;
}

export function MarkdownView({
  content,
  currentCategory,
}: {
  content: string;
  currentCategory?: ModelCategory;
}) {
  return (
    <div className="text-[15.5px] leading-[1.7] text-[#101828] space-y-4">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-[24px] sm:text-[28px] font-bold text-black tracking-tight pb-2 border-b border-[#f3f4f6]">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-[19px] sm:text-[20px] font-bold text-[#101828] pt-4 pb-1 border-b border-[#f3f4f6]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-[16.5px] font-bold text-[#1e2939] pt-2">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="text-[15px] leading-[1.72] text-[#364153]">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-5 space-y-1.5 text-[15px] text-[#364153]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-5 space-y-1.5 text-[15px] text-[#364153]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-[1.68]">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-semibold text-[#101828]">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="rounded-[8px] bg-[#f9fafb] border border-[#e5e7eb] border-l-4 border-l-[#101828] px-4 py-3 text-[14px] text-[#364153] space-y-1">
              {children}
            </blockquote>
          ),
          a: ({ href = "", children }) => {
            const resolved = resolveVaultHref(href, currentCategory);
            const isExternal =
              resolved.startsWith("http://") || resolved.startsWith("https://");
            if (isExternal) {
              return (
                <a
                  href={resolved}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#155dfc] hover:underline font-medium break-all"
                >
                  {children}
                </a>
              );
            }
            return (
              <Link
                href={resolved}
                className="text-[#155dfc] hover:underline font-medium"
              >
                {children}
              </Link>
            );
          },
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-[8px] border border-[#e5e7eb]">
              <table className="w-full border-collapse text-left text-[13.5px]">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-[#f9fafb] border-b border-[#e5e7eb] text-[#364153] font-semibold">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="px-3.5 py-2.5 font-semibold">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3.5 py-2.5 border-t border-[#f3f4f6] text-[#364153] align-top">
              {children}
            </td>
          ),
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children }) => {
            const raw = String(children).replace(/\n$/, "");
            const langMatch = /language-([\w-]+)/.exec(className || "");
            const isBlock = Boolean(langMatch) || raw.includes("\n");
            if (isBlock) {
              return (
                <CopyCodeBlock
                  code={raw}
                  language={langMatch ? langMatch[1] : undefined}
                />
              );
            }
            return (
              <code className="font-mono-repo text-[13px] px-1.5 py-0.5 rounded-[5px] bg-[#f3f4f6] text-[#101828] border border-[#edeef1]">
                {children}
              </code>
            );
          },
          hr: () => <hr className="my-5 border-[#f3f4f6]" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
