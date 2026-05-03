import * as React from "react"
import { useState, useEffect } from "react"
import { AnimatedTabs } from "./ui/animated-tabs"
import { Textarea } from "./ui/textarea"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Button } from "./ui/button"
import { MotionButton } from "./ui/motion-button"
import { Kbd, KbdGroup } from "./ui/kbd"
import { analyzeJson, analyzeUrl } from "../utils/api"
import { analyzeStore } from "../utils/store"
import { useToasts } from "./ui/toast"

import confetti from "canvas-confetti"

export function InputPanel() {
  const [activeInputTab, setActiveInputTab] = useState("Paste JSON")
  const [jsonInput, setJsonInput] = useState("")
  const [urlInput, setUrlInput] = useState("")
  const [headers, setHeaders] = useState([{ key: "", value: "" }])
  const [isValidJson, setIsValidJson] = useState(false)
  const [jsonError, setJsonError] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const toasts = useToasts()

  useEffect(() => {
    const t = setTimeout(() => {
      if (!jsonInput.trim()) {
        setIsValidJson(false)
        setJsonError(null)
        return
      }
      try {
        JSON.parse(jsonInput)
        setIsValidJson(true)
        setJsonError(null)
      } catch (e: any) {
        setIsValidJson(false)
        setJsonError(e.message)
      }
    }, 300)
    return () => clearTimeout(t)
  }, [jsonInput])

  const triggerConfetti = () => {
    const duration = 3 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } })
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } })
    }, 250)
  }

  const handleAnalyze = async () => {
    if (activeInputTab === "Paste JSON") {
      if (!isValidJson) {
        toasts.error("Invalid JSON — check your input")
        return
      }
      setIsAnalyzing(true)
      analyzeStore.setIsLoading(true)
      try {
        const result = await analyzeJson(jsonInput)
        analyzeStore.setResult(result)
        toasts.success("Analysis complete")
        triggerConfetti()
      } catch (e: any) {
        toasts.error(e.message || "Failed to analyze JSON")
      } finally {
        analyzeStore.setIsLoading(false)
        setIsAnalyzing(false)
      }
    } else {
      if (!urlInput.startsWith("http://") && !urlInput.startsWith("https://")) {
        toasts.error("Could not reach URL. Try pasting JSON directly.")
        return
      }
      setIsAnalyzing(true)
      analyzeStore.setIsLoading(true)
      try {
        const result = await analyzeUrl(urlInput, headers)
        analyzeStore.setResult(result)
        toasts.success("Analysis complete")
        triggerConfetti()
      } catch (e: any) {
        toasts.error(e.message || "Failed to analyze URL")
      } finally {
        analyzeStore.setIsLoading(false)
        setIsAnalyzing(false)
      }
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault()
        handleAnalyze()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeInputTab, isValidJson, jsonInput, urlInput, headers])

  const loadSample = () => {
    const sample = {
      user: { id: 1, name: "Alice", email: "alice@example.com" },
      orders: [
        { id: "ORD-001", amount: 49.99, status: "shipped" },
        { id: "ORD-002", amount: 12.50, status: "pending" }
      ]
    }
    setJsonInput(JSON.stringify(sample, null, 2))
  }

  const beautifyJson = () => {
    try {
      const parsed = JSON.parse(jsonInput)
      setJsonInput(JSON.stringify(parsed, null, 2))
      toasts.success("JSON Beautified")
    } catch (e) {
      toasts.error("Cannot beautify invalid JSON")
    }
  }

  return (
    <div className="flex flex-col h-full font-sans">
      <div className="mb-8">
        <AnimatedTabs
          tabs={[{ label: "Paste JSON" }, { label: "Fetch URL" }]}
          onChange={(lbl) => setActiveInputTab(lbl)}
        />
      </div>

      {activeInputTab === "Paste JSON" ? (
        <div className="flex flex-col gap-4 flex-grow">
          <div className="relative flex-grow group">
            <Textarea
              className={`w-full h-full min-h-[320px] font-mono text-sm bg-white/5 border-white/10 rounded-xl p-4 transition-all duration-500 focus:ring-2 focus:ring-primary/20 focus:border-primary/30 placeholder:text-muted-foreground/30 ${isValidJson ? 'border-green-500/30 ring-1 ring-green-500/10' : jsonError ? 'border-red-500/30 ring-1 ring-red-500/10' : ''}`}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="Paste your raw JSON response here..."
            />
            <div className="absolute top-3 right-3 flex gap-2">
               {isValidJson && (
                 <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-500/20 text-green-400 uppercase tracking-wider animate-in fade-in zoom-in">Valid</span>
               )}
            </div>
          </div>
          
          {jsonError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 animate-in slide-in-from-top-2">
              <p className="text-red-400 text-xs font-medium">⚠ {jsonError}</p>
            </div>
          )}

          <div className="flex justify-between items-center py-2">
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" onClick={loadSample} className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all">Sample</Button>
              <Button variant="ghost" size="sm" onClick={beautifyJson} className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:text-tertiary hover:bg-tertiary/5 transition-all">Beautify</Button>
              <Button variant="ghost" size="sm" onClick={() => setJsonInput("")} className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:text-red-400 hover:bg-red-500/5 transition-all">Clear</Button>
            </div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground/40">{jsonInput.length} Characters</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-6 flex-grow">
          <div className="space-y-2">
            <Label className="text-xs font-heading font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Endpoint URL</Label>
            <Input
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://api.example.com/v1/users"
              className={`bg-white/5 border-white/10 rounded-xl h-12 px-4 transition-all focus:ring-2 focus:ring-primary/20 ${urlInput && !urlInput.startsWith("http") ? "border-red-500/50" : ""}`}
            />
          </div>
          <div className="flex-grow flex flex-col">
            <Label className="text-xs font-heading font-bold uppercase tracking-widest text-muted-foreground/60 ml-1 mb-3">Custom Headers</Label>
            <div className="flex-grow max-h-[240px] overflow-y-auto pr-3 space-y-3 custom-scrollbar">
              {headers.map((h, i) => (
                <div key={i} className="flex gap-3 animate-in slide-in-from-left-2" style={{ animationDelay: `${i * 50}ms` }}>
                  <Input 
                    placeholder="Key" 
                    value={h.key} 
                    className="bg-white/5 border-white/10 rounded-lg h-10 text-sm"
                    onChange={(e) => {
                      const newH = [...headers]
                      newH[i].key = e.target.value
                      setHeaders(newH)
                    }} 
                  />
                  <Input 
                    placeholder="Value" 
                    value={h.value} 
                    className="bg-white/5 border-white/10 rounded-lg h-10 text-sm"
                    onChange={(e) => {
                      const newH = [...headers]
                      newH[i].value = e.target.value
                      setHeaders(newH)
                    }} 
                  />
                  <Button variant="ghost" size="icon" className="h-10 w-10 shrink-0 text-muted-foreground hover:text-red-400" onClick={() => {
                    setHeaders(headers.filter((_, idx) => idx !== i))
                  }}>×</Button>
                </div>
              ))}
              <Button variant="ghost" size="sm" className="w-full mt-2 border border-dashed border-white/5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/60 hover:text-primary hover:border-primary/20" onClick={() => {
                if (headers.length < 10) setHeaders([...headers, { key: "", value: "" }])
              }}>+ Add Header Parameter</Button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-10 flex flex-col items-center gap-6">
        <MotionButton 
          label={isAnalyzing ? "Processing..." : "Analyze API"} 
          onClick={handleAnalyze} 
          classes={`w-full h-14 rounded-2xl shadow-xl shadow-primary/10 ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}`} 
        />
        
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <span className="text-muted-foreground text-[10px] font-mono font-bold uppercase tracking-widest">Execute</span>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>↵</Kbd>
            </KbdGroup>
          </div>
          <p className="text-[10px] font-semibold text-white uppercase tracking-[0.2em] flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-green-500/40"></span>
            End-to-End Encrypted Analysis
          </p>
        </div>
      </div>
    </div>
  )
}
