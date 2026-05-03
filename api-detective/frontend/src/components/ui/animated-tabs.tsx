"use client"
import * as React from "react"
import { useState, useEffect, useId } from "react"
import { motion } from "framer-motion"

export interface AnimatedTabsProps {
  tabs: { label: string }[]
  value?: string
  onChange?: (label: string) => void
}

export function AnimatedTabs({ tabs, value, onChange }: AnimatedTabsProps) {
  const [internalActiveTab, setInternalActiveTab] = useState(value || tabs[0].label)
  const id = useId()
  
  // Use controlled value if provided, otherwise internal state
  const activeTab = value !== undefined ? value : internalActiveTab

  // Sync internal state when prop changes
  useEffect(() => {
    if (value !== undefined) {
      setInternalActiveTab(value)
    }
  }, [value])

  const handleClick = (label: string) => {
    if (value === undefined) {
      setInternalActiveTab(label)
    }
    onChange?.(label)
  }

  return (
    <div className="relative bg-secondary/20 border border-primary/20 mx-auto
      flex w-fit flex-row items-center rounded-full p-1 shadow-inner">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.label
        return (
          <button
            key={tab.label}
            onClick={() => handleClick(tab.label)}
            className={`relative flex h-8 items-center justify-center rounded-full px-4 text-xs font-semibold tracking-wide transition-colors duration-300 z-10 cursor-pointer ${
              isActive 
                ? "text-white dark:text-[#0b1326]" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId={`activeTabIndicator-${id}`}
                className="absolute inset-0 z-[-1] rounded-full bg-primary glow-primary shadow-lg"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
