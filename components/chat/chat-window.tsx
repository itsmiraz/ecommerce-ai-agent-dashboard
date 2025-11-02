"use client"

import type React from "react"

import { useRef, useEffect } from "react"
import { MessageBubble } from "@/components/ui/message-bubble"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Phone, Video, MoreVertical } from "lucide-react"

interface Conversation {
  id: string
  participant: string
  avatar: string
  status: "online" | "offline"
}

interface Message {
  id: string
  sender: string
  message: string
  timestamp: string
  isOutgoing: boolean
  avatar?: string
  isRead?: boolean
}

interface ChatWindowProps {
  conversation: Conversation
  messages: Message[]
  messageInput: string
  onMessageInputChange: (value: string) => void
  onSendMessage: () => void
}

export function ChatWindow({
  conversation,
  messages,
  messageInput,
  onMessageInputChange,
  onSendMessage,
}: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      onSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <img
            src={conversation.avatar || "/placeholder.svg"}
            alt={conversation.participant}
            className="w-10 h-10 rounded-full bg-muted"
          />
          <div>
            <p className="font-semibold text-foreground">{conversation.participant}</p>
            <p className="text-xs text-muted-foreground">
              {conversation.status === "online" ? "Active now" : "Offline"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-muted rounded-lg smooth-transition">
            <Phone size={18} className="text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-muted rounded-lg smooth-transition">
            <Video size={18} className="text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-muted rounded-lg smooth-transition">
            <MoreVertical size={18} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            id={message.id}
            sender={message.sender}
            avatar={message.avatar}
            message={message.message}
            timestamp={message.timestamp}
            isOutgoing={message.isOutgoing}
            isRead={message.isRead}
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex gap-3">
          <Textarea
            placeholder="Type your message... (Ctrl+Enter to send)"
            value={messageInput}
            onChange={(e) => onMessageInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            className="resize-none max-h-32"
            rows={3}
          />
          <Button onClick={onSendMessage} className="flex items-center gap-2 h-fit mt-1">
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  )
}
