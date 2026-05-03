"use client"
import * as React from "react"

export interface SimpleCodeBlockProps {
  code: string;
  filename?: string;
  codePadding?: string;
  lineNumberXShift?: string;
  filenameColor?: string;
  backgroundColor?: string;
  borderColor?: string;
  lineNumberColor?: string;
  codeTextColor?: string;
  fontFamily?: string;
  codeTextSize?: string;
  codeLineHeight?: string;
  hyperlinkUnderlineColor?: string;
}

export function SimpleCodeBlock({
  code,
  filename,
  codePadding = "16px",
  lineNumberXShift,
  filenameColor,
  backgroundColor,
  borderColor,
  lineNumberColor,
  codeTextColor,
  fontFamily,
  codeTextSize,
  codeLineHeight,
}: SimpleCodeBlockProps) {
  const lines = code.split("\n")
  return (
    <div 
      className="rounded-lg border overflow-hidden" 
      style={{ 
        backgroundColor: backgroundColor || "var(--simple-code-block-backgroundcolor)", 
        borderColor: borderColor || "var(--simple-code-block-bordercolor)" 
      }}
    >
      {filename && (
        <div 
          className="px-4 py-2 text-sm font-mono border-b" 
          style={{ 
            color: filenameColor || "var(--simple-code-block-filenamecolor)",
            borderColor: borderColor || "var(--simple-code-block-bordercolor)"
          }}
        >
          {filename}
        </div>
      )}
      <div className="overflow-x-auto">
        <pre 
          className="p-4"
          style={{ 
            padding: codePadding,
            color: codeTextColor || "var(--simple-code-block-codetextcolor)",
            fontFamily: fontFamily || "monospace",
            fontSize: codeTextSize || "0.9rem",
            lineHeight: codeLineHeight || "1.5rem"
          }}
        >
          {lines.map((line, i) => (
            <div key={i} className="flex gap-4">
              <span 
                className="select-none text-right shrink-0 w-8" 
                style={{ 
                  color: lineNumberColor || "var(--simple-code-block-linenumbercolor)",
                  marginLeft: lineNumberXShift 
                }}
              >
                {i + 1}
              </span>
              <span>{line || " "}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}
