'use client'

import { useState } from 'react'
import Link from 'next/link'

interface Message {
  role: 'user' | 'ai'
  text: string
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      text: 'Hi! 👋 I am your AI Shopping Assistant. Ask me about our products, prices, or recommendations!',
    },
  ])

  // AI ke text mein /products/slug ko clickable Next.js Link banane ka function
  function renderMessageWithLinks(text: string) {
    const parts = text.split(/(\/products\/[a-zA-Z0-9-_]+)/g)

    return parts.map((part, index) => {
      if (part.startsWith('/products/')) {
        return (
          <Link
            key={index}
            href={part}
            onClick={() => setIsOpen(false)}
            className="inline-block my-1 px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-400 font-semibold underline hover:bg-amber-500 hover:text-neutral-950 transition"
          >
            View Product →
          </Link>
        )
      }
      return <span key={index}>{part}</span>
    })
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', text: userMessage }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      })
      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: data.reply || data.error || 'Sorry, something went wrong.' },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: 'Network error. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-2xl overflow-hidden flex flex-col">
          <div className="p-4 bg-amber-500 text-neutral-950 font-bold flex items-center justify-between">
            <span>✨ AI Shopping Assistant</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-neutral-950 hover:opacity-70 font-extrabold cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="p-4 h-80 overflow-y-auto space-y-3 text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl max-w-[85%] leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-amber-500 text-neutral-950 ml-auto font-medium'
                    : 'bg-neutral-800 text-neutral-200'
                }`}
              >
                {msg.role === 'ai' ? renderMessageWithLinks(msg.text) : msg.text}
              </div>
            ))}
            {loading && (
              <div className="bg-neutral-800 text-neutral-400 p-3 rounded-xl w-fit text-xs animate-pulse">
                Checking store catalog...
              </div>
            )}
          </div>

          <form onSubmit={sendMessage} className="p-3 border-t border-neutral-800 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products..."
              className="flex-grow px-3 py-2 rounded-lg bg-neutral-950 border border-neutral-700 text-white text-sm focus:border-amber-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold rounded-lg text-sm cursor-pointer disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex items-center gap-2 px-5 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold shadow-lg shadow-amber-500/30 transition cursor-pointer"
      >
        <span>✨ Ask AI Assistant</span>
      </button>
    </div>
  )
}
