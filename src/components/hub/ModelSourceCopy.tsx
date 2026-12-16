"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";

function CopyFieldRow({
  label,
  displayValue,
  copyValue,
  buttonLabel,
  valueClassName = "text-[#101828]",
}: {
  label: string;
  displayValue: string;
  copyValue: string;
  buttonLabel: string;
  valueClassName?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-[7px] bg-[#f9fafb] border border-[#e5e7eb]">
      <div className="min-w-0">
        <div className="text-[11px] text-[#6a7282] leading-tight">{label}</div>
        <div
          title={copyValue}
          className={`font-mono-repo text-[12px] truncate mt-0.5 ${valueClassName}`}
        >
          {displayValue}
        </div>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`复制${label}`}
        className="pressable btn-hf-secondary shrink-0 inline-flex items-center gap-1 h-[26px] px-2 rounded-[6px] text-[11.5px] font-medium cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3 h-3 text-[#007a55]" />
            <span className="text-[#007a55]">已复制</span>
          </>
        ) : (
          <>
            <Copy className="w-3 h-3" />
            <span>{buttonLabel}</span>
          </>
        )}
      </button>
    </div>
  );
}

/**
 * Compact copyable repo & official URL panel for the model detail sidebar,
 * paired with optional extraUrls links.
 */
export function ModelSourceCopy({
  repo,
  officialUrl,
  extraUrls,
}: {
  repo: string;
  officialUrl: string;
  extraUrls: string[];
}) {
  const shortOfficialUrl = officialUrl.replace(/^https:\/\/huggingface\.co\//, "hf.co/");

  return (
    <div className="pt-3 border-t border-[#f3f4f6] space-y-2">
      <div className="text-[12px] font-semibold text-[#6a7282]">
        官方源与快捷复制
      </div>

      <CopyFieldRow
        label="仓库 ID"
        displayValue={repo}
        copyValue={repo}
        buttonLabel="复制"
      />

      <CopyFieldRow
        label="官方源地址"
        displayValue={shortOfficialUrl}
        copyValue={officialUrl}
        buttonLabel="复制 URL"
        valueClassName="text-[#155dfc]"
      />

      {extraUrls.length > 0 && (
        <div className="pt-1.5 space-y-1.5">
          <div className="text-[11.5px] font-semibold text-[#6a7282]">
            配套代码仓 / 关联官方源
          </div>
          {extraUrls.map((u) => (
            <a
              key={u}
              href={u}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-[7px] bg-[#f9fafb] border border-[#e5e7eb] font-mono-repo text-[12px] text-[#364153] hover:text-[#155dfc] hover:border-[#99a1af] break-all"
            >
              <span>{u}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
