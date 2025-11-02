"use client"

import { Badge } from "@/components/ui/badge"

interface Conversation {
  id: string
  participant: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: number
  status: "online" | "offline"
}

interface ConversationListProps {
  conversations: Conversation[]
  selectedId: string
  onSelectConversation: (conversation: Conversation) => void
}

export function ConversationList({ conversations, selectedId, onSelectConversation }: ConversationListProps) {
  return (
    <div className="divide-y divide-border">
      {conversations.map((conversation) => (
        <button
          key={conversation.id}
          onClick={() => onSelectConversation(conversation)}
          className={`w-full text-left p-4 hover:bg-muted/50 smooth-transition ${
            selectedId === conversation.id ? "bg-muted" : ""
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="relative flex-shrink-0">
              <img
                src={conversation.avatar || "/placeholder.svg"}
                alt={conversation.participant}
                className="w-10 h-10 rounded-full bg-muted"
              />
              <div
                className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${
                  conversation.status === "online" ? "bg-green-500" : "bg-gray-400"
                }`}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="font-medium text-foreground truncate">{conversation.participant}</p>
                {conversation.unread > 0 && (
                  <Badge className="ml-2 bg-primary text-primary-foreground text-xs">{conversation.unread}</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
              <p className="text-xs text-muted-foreground mt-1">{conversation.timestamp}</p>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
