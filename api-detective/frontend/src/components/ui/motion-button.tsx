'use client'

import React from 'react'
import { ArrowRight } from 'lucide-react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs: any[]) { return twMerge(clsx(inputs)) }

interface Props {
  label: string
  onClick?: () => void
  classes?: string
}

export function MotionButton({ label, onClick, classes }: Props) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'group relative h-14 w-full max-w-sm cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-1 outline-none transition-all duration-300 hover:border-primary/30 hover:bg-white/10',
        classes
      )}
    >
      {/* Background circle that expands */}
      <span
        className='absolute left-1 top-1 bottom-1 w-12 bg-primary rounded-xl duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:w-[calc(100%-8px)]'
        aria-hidden='true'
      />
      
      {/* Icon */}
      <div className='absolute top-1/2 left-5 -translate-y-1/2 z-10 duration-500 group-hover:translate-x-1'>
        <ArrowRight className='text-background size-5 group-hover:text-background' />
      </div>

      {/* Label */}
      <span className='absolute inset-0 flex items-center justify-center z-10 text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-500 text-foreground group-hover:text-background pl-6'>
        {label}
      </span>
    </button>
  )
}
