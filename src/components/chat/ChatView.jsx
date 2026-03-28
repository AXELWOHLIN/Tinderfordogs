'use client'
import { useState, useRef, useEffect } from 'react'
import ChatBubble, { TypingIndicator } from './ChatBubble'
import ChatInput from './ChatInput'
import { getAIResponse } from '../../data/aiResponses'

const initialMessage = {
  role: 'ai',
  text: "Welcome to PawGPT! 🐾 I'm an AI assistant with a verified 0% accuracy rate on dog advice. The FDA, AKC, and every veterinarian in existence have asked me to stop. But I won't! Ask me anything about dogs and I'll confidently give you the worst possible advice. How can I mislead you today?",
}

export default function ChatView() {
  const [messages, setMessages] = useState([initialMessage])
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const handleSend = (text) => {
    const userMessage = { role: 'user', text }
    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    setTimeout(() => {
      const response = getAIResponse(text)
      setMessages(prev => [...prev, { role: 'ai', text: response }])
      setIsTyping(false)
    }, 800 + Math.random() * 1200)
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Chat header */}
      <div className="px-4 py-2 border-b border-white/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-purple to-brand-pink flex items-center justify-center text-xl">
          🤖
        </div>
        <div>
          <div className="font-bold text-sm">PawGPT</div>
          <div className="text-[10px] text-gray-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
            0% Accuracy Rate • Always Wrong • Never Sorry
          </div>
        </div>
        <div className="ml-auto text-[9px] bg-red-500/20 text-red-400 px-2 py-1 rounded-full font-semibold">
          ⚠️ DO NOT TRUST
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4">
        {messages.map((msg, i) => (
          <ChatBubble key={i} message={msg} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      {/* Input */}
      <ChatInput onSend={handleSend} />
    </div>
  )
}
