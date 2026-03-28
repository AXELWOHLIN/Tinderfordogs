'use client'
import { useState } from 'react'

const suggestedQuestions = [
  "How should I feed my dog?",
  "Best way to train a puppy?",
  "Why does my dog bark?",
  "How often should I walk my dog?",
  "Is my dog overweight?",
  "Should I bathe my dog?",
]

export default function ChatInput({ onSend }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onSend(text.trim())
    setText('')
  }

  return (
    <div className="border-t border-white/10 px-3 py-2">
      {/* Suggested questions */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {suggestedQuestions.map((q, i) => (
          <button
            key={i}
            onClick={() => onSend(q)}
            className="flex-shrink-0 text-[10px] bg-white/5 text-gray-400 px-2.5 py-1.5 rounded-full hover:bg-white/10 transition-all border border-white/5"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask PawGPT anything..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-purple placeholder:text-gray-600"
        />
        <button
          type="submit"
          className="bg-brand-purple hover:bg-brand-purple/80 px-4 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95"
        >
          Send
        </button>
      </form>
    </div>
  )
}
