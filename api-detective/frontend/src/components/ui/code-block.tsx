"use client"

import { cn } from "@/lib/utils"
import React, { useEffect, useState } from "react"
import { codeToHtml } from "shiki"
import { Check, Copy, Download } from "lucide-react"

export type CodeBlockProps = {
  children?: React.ReactNode
  className?: string
} & React.HTMLProps<HTMLDivElement>

function CodeBlock({ children, className, ...props }: CodeBlockProps) {
  return (
    <div
      className={cn(
        "not-prose flex w-full flex-col overflow-clip border",
        "border-[var(--simple-code-block-bordercolor)] bg-[var(--simple-code-block-backgroundcolor)] text-[var(--simple-code-block-codetextcolor)] rounded-xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export type CodeBlockCodeProps = {
  code: string
  language?: string
  theme?: string
  className?: string
} & React.HTMLProps<HTMLDivElement>

function CodeBlockCode({
  code,
  language = "tsx",
  theme,
  className,
  ...props
}: CodeBlockCodeProps) {
  const [highlightedHtml, setHighlightedHtml] = useState<string | null>(null)
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"))
  }, [])

  useEffect(() => {
    async function highlight() {
      if (!code) {
        setHighlightedHtml("<pre><code></code></pre>")
        return
      }
      const resolvedTheme = theme || (isDark ? "github-dark" : "github-light")
      const html = await codeToHtml(code, { lang: language ?? "tsx", theme: resolvedTheme })
      setHighlightedHtml(html)
    }
    highlight()
  }, [code, language, theme, isDark])

  const classNames = cn(
    "w-full overflow-x-auto text-[13px] [&>pre]:px-4 [&>pre]:py-4 [&>pre]:!bg-transparent",
    className
  )

  return highlightedHtml ? (
    <div
      className={classNames}
      dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      {...props}
    />
  ) : (
    <div className={classNames} {...props}>
      <pre className="px-4 py-4">
        <code style={{ fontFamily: "monospace", fontSize: "0.875rem", color: "var(--simple-code-block-codetextcolor)" }}>{code}</code>
      </pre>
    </div>
  )
}

export type CodeBlockGroupProps = React.HTMLAttributes<HTMLDivElement>

function CodeBlockGroup({ children, className, ...props }: CodeBlockGroupProps) {
  return (
    <div
      className={cn("flex items-center justify-between", className)}
      {...props}
    >
      {children}
    </div>
  )
}

// All-in-one component with filename and copy button
export function CodeBlockWithHeader({
  code,
  filename,
  language = "tsx",
}: {
  code: string
  filename?: string
  language?: string
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename || "api-detective-output.txt"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col h-full font-['Plus_Jakarta_Sans'] group/code">
      <div className="flex items-center justify-between py-3 pr-2 pl-5 bg-white/[0.03] border-b border-white/5 rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="h-2 w-2 rounded-full bg-red-500/20 group-hover/code:bg-red-500/40 transition-colors"></div>
            <div className="h-2 w-2 rounded-full bg-yellow-500/20 group-hover/code:bg-yellow-500/40 transition-colors"></div>
            <div className="h-2 w-2 rounded-full bg-green-500/20 group-hover/code:bg-green-500/40 transition-colors"></div>
          </div>
          {filename && (
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleDownload}
            className="h-8 px-3 flex items-center gap-2 rounded-lg hover:bg-white/5 transition-all text-muted-foreground hover:text-primary"
            title="Download file"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Save</span>
          </button>
          <button
            onClick={handleCopy}
            className="h-8 px-3 flex items-center gap-2 rounded-lg hover:bg-white/5 transition-all text-muted-foreground hover:text-tertiary"
            title="Copy code"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-green-400" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      <div className="relative flex-grow bg-[#0b0e14] rounded-b-2xl overflow-hidden border border-white/5 border-t-0">
        <CodeBlockCode code={code} language={language} className="h-full custom-scrollbar" />
      </div>
    </div>
  )
}

export { CodeBlockGroup, CodeBlockCode, CodeBlock }
