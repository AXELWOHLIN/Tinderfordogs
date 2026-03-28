'use client'

export default function ChatBubble({ message }) {
  const isAI = message.role === 'ai'

  return (
    <div className={`flex ${isAI ? 'justify-start' : 'justify-end'} mb-3`}>
      {isAI && (
        <div className="w-8 h-8 rounded-full bg-brand-purple/30 flex items-center justify-center text-sm mr-2 flex-shrink-0 self-end">
          🐾
        </div>
      )}
      <div
        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isAI
            ? 'bg-brand-purple/20 text-gray-200 rounded-bl-sm'
            : 'bg-brand-pink/20 text-gray-200 rounded-br-sm'
        }`}
      >
        {message.text}
      </div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start mb-3">
      <div className="w-8 h-8 rounded-full bg-brand-purple/30 flex items-center justify-center text-sm mr-2 flex-shrink-0 self-end">
        🐾
      </div>
      <div className="bg-brand-purple/20 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1.5">
        <div className="typing-dot w-2 h-2 bg-brand-purple rounded-full" />
        <div className="typing-dot w-2 h-2 bg-brand-purple rounded-full" />
        <div className="typing-dot w-2 h-2 bg-brand-purple rounded-full" />
      </div>
    </div>
  )
}
