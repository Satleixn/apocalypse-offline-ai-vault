"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyCodeBlock({
  code,
  language,
}: {
  code: string;
  language?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="my-4 rounded-[10px] overflow-hidden border border-[#232730] bg-[#0b0f19] text-[#e5e7eb]">
      <div className="px-3.5 py-2 bg-[#141a29] border-b border-[#232730] flex items-center justify-between gap-2">
        <span className="font-mono-repo text-[11.5px] font-semibold uppercase tracking-wider text-[#99a1af]">
          {language || "shell"}
        </span>
        <button
          type="button"
          onClick={onCopy}
          aria-label="复制代码"
          className="pressable inline-flex items-center gap-1.5 h-[24px] px-2.5 rounded-[6px] bg-[#232730] hover:bg-[#364153] text-[#e5e7eb] text-[12px] font-medium cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#5ee9b5]" />
              <span className="text-[#5ee9b5]">已复制</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>复制</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-[13px] leading-[1.6] font-mono-repo overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}
