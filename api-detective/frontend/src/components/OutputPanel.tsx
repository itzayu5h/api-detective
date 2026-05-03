import * as React from "react"
import { analyzeStore } from "../utils/store"
import { AnimatedTabs } from "./ui/animated-tabs"
import { CodeBlockWithHeader } from "./ui/code-block"
import { PulsatingDots } from "./ui/pulsating-loader"
import { Search } from "lucide-react"
import { JsonMapTab } from "./JsonMapTab"

export function OutputPanel() {
  const [result, setResult] = React.useState<any>(analyzeStore.result)
  const [isLoading, setIsLoading] = React.useState(analyzeStore.isLoading)
  const [activeTab, setActiveTab] = React.useState("TypeScript")

  React.useEffect(() => {
    // Sync initial state just in case it changed between render and effect
    setResult(analyzeStore.result)
    setIsLoading(analyzeStore.isLoading)

    const unsubscribe = analyzeStore.subscribe(() => {
      setResult(analyzeStore.result)
      setIsLoading(analyzeStore.isLoading)
    })
    return unsubscribe
  }, [])

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] gap-8 font-sans">
        <div className="relative">
          <div className="absolute inset-0 blur-2xl bg-primary/20 animate-pulse rounded-full"></div>
          <PulsatingDots />
        </div>
        <div className="space-y-4 text-center">
          <p className="text-xl font-heading font-black text-gradient uppercase tracking-tighter animate-pulse">Scanning Blueprint...</p>
          <p className="text-muted-foreground text-xs font-mono font-bold uppercase tracking-[0.3em] opacity-60">Decrypting API Structure</p>
        </div>
        <div className="flex flex-col gap-4 w-full max-w-md opacity-20">
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-2/3 animate-progress"></div>
          </div>
          <div className="space-y-2">
            <div className="h-3 bg-white/5 rounded animate-pulse w-3/4" />
            <div className="h-3 bg-white/5 rounded animate-pulse w-1/2" />
          </div>
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[500px] text-center font-sans">
        <div className="relative mb-8 group">
          <div className="absolute inset-0 blur-3xl bg-primary/10 group-hover:bg-primary/20 transition-all duration-1000 rounded-full"></div>
          <div className="relative h-24 w-24 flex items-center justify-center rounded-2xl glass-premium micro-border group-hover:scale-110 transition-transform duration-500">
            <Search className="size-10 text-primary/40 group-hover:text-primary transition-colors" />
          </div>
        </div>
        
        <div className="space-y-2 mb-10">
          <h3 className="text-2xl font-heading font-black text-white tracking-tighter">Ready for Investigation</h3>
          <p className="text-muted-foreground text-sm font-medium max-w-[280px] mx-auto opacity-60 leading-relaxed">
            Initialize analysis by providing an endpoint or raw JSON payload.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {["TypeScript", "React Hook", "Documentation", "JSON Map"].map((label) => (
            <span key={label} className="px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.02] text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground/40">
              {label}
            </span>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full gap-8 font-sans animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex items-center justify-between">
        <AnimatedTabs
          tabs={[
            { label: "TypeScript" },
            { label: "React Hook" },
            { label: "Documentation" },
            { label: "JSON Map" }
          ]}
          value={activeTab}
          onChange={(lbl) => setActiveTab(lbl)}
        />
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
          <div className={`h-1.5 w-1.5 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)] ${
            isLoading ? "bg-yellow-500 animate-pulse" : result ? "bg-green-500" : "bg-muted-foreground/30"
          }`}></div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
            {isLoading ? "Analyzing..." : result ? "Analysis Ready" : "System Idle"}
          </span>
        </div>
      </div>

      <div className="flex-grow min-h-0 relative">
        <div className="absolute inset-0 overflow-auto custom-scrollbar">
          {activeTab === "TypeScript" && (
            <CodeBlockWithHeader
              code={result.typescript_types}
              filename="types.ts"
              language="typescript"
            />
          )}
          {activeTab === "React Hook" && (
            <CodeBlockWithHeader
              code={result.react_hook}
              filename="useApi.ts"
              language="typescript"
            />
          )}
          {activeTab === "Documentation" && (
            <CodeBlockWithHeader
              code={result.documentation}
              filename="API_DOCS.md"
              language="markdown"
            />
          )}
          {activeTab === "JSON Map" && (
            <JsonMapTab data={result?.json_map || []} />
          )}
        </div>
      </div>
    </div>
  )
}
