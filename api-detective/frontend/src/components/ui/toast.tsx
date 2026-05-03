"use client"
import * as React from "react"
import { useState, useEffect } from "react"

export function useToasts() {
  const showToast = (type: string, message: string) => {
    const event = new CustomEvent('app-toast', { detail: { type, message } })
    window.dispatchEvent(event)
  }

  return {
    success: (msg: string) => showToast('success', msg),
    error: (msg: string) => showToast('error', msg),
    warning: (msg: string) => showToast('warning', msg),
    message: (options: { text: string }) => showToast('message', options.text)
  }
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Array<{id: number, type: string, message: string}>>([])

  useEffect(() => {
    const handler = (e: any) => {
      const id = Date.now()
      setToasts(prev => [...prev, { id, ...e.detail }])
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 3000)
    }
    window.addEventListener('app-toast', handler)
    return () => window.removeEventListener('app-toast', handler)
  }, [])

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map(t => (
        <div key={t.id} className={`px-4 py-2 rounded-md shadow-lg border text-sm animate-in slide-in-from-bottom-5
          ${t.type === 'error' ? 'bg-red-500 text-white border-red-600' : 
            t.type === 'success' ? 'bg-green-500 text-white border-green-600' : 
            t.type === 'warning' ? 'bg-yellow-500 text-white border-yellow-600' : 
            'bg-zinc-800 text-white border-zinc-700'}
        `}>
          {t.message}
        </div>
      ))}
    </div>
  )
}
