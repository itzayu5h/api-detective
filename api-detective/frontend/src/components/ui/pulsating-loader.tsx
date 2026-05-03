"use client"
import * as React from "react"

export function PulsatingDots() {
  return (
    <div className="relative flex items-center justify-center size-20">
      <div className="absolute inset-0 rounded-full border-4 border-indigo-500/20" />
      <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 animate-spin" />
      <div className="absolute inset-4 rounded-full bg-indigo-500/10 animate-pulse" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="size-2 bg-indigo-500 rounded-full animate-bounce" />
      </div>
    </div>
  )
}
