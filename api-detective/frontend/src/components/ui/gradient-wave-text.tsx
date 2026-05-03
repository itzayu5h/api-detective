import * as React from "react"

export function GradientWaveText({ 
  children, 
  className, 
  speed, 
  repeat, 
  customColors 
}: { 
  children: React.ReactNode, 
  className?: string,
  speed?: number,
  repeat?: boolean,
  customColors?: string[]
}) {
  const colors = customColors ? customColors.join(", ") : "#6366f1, #8b5cf6, #a78bfa, #818cf8"
  return (
    <span 
      className={className} 
      style={{
        backgroundImage: `linear-gradient(to right, ${colors})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundSize: "200% auto",
        animation: `gradient-wave ${speed || 2}s linear ${repeat ? "infinite" : "1"}`
      }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradient-wave {
          0% { background-position: 0% center; }
          100% { background-position: -200% center; }
        }
      `}} />
      {children}
    </span>
  )
}
