"use client"

import { useState } from "react"
import { MainLayout } from "@/components/layout/main-layout"
import { ConversationList } from "@/components/chat/conversation-list"
import { ChatWindow } from "@/components/chat/chat-window"
import { Button } from "@/components/ui/button"
import { Plus, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

const mockConversations = [
  {
    id: "1",
    participant: "Sarah Johnson",
    avatar: "/diverse-avatars.png",
    lastMessage: "Thanks for your help with the order!",
    timestamp: "2 min ago",
    unread: 2,
    status: "online" as const,
  },
  {
    id: "2",
    participant: "Mike Chen",
    avatar: "/diverse-avatars.png",
    lastMessage: "When will the new products be available?",
    timestamp: "1 hour ago",
    unread: 0,
    status: "offline" as const,
  },
  {
    id: "3",
    participant: "Emily Davis",
    avatar: "/diverse-avatars.png",
    lastMessage: "I'd like to return my order",
    timestamp: "3 hours ago",
    unread: 1,
    status: "online" as const,
  },
  {
    id: "4",
    participant: "Alex Kumar",
    avatar: "/diverse-avatars.png",
    lastMessage: "Do you offer bulk discounts?",
    timestamp: "Yesterday",
    unread: 0,
    status: "offline" as const,
  },
]

const mockMessages = [
  {
    id: "m1",
    sender: "Sarah Johnson",
    message: "Hi, I received my order but one item was damaged",
    timestamp: "10:30 AM",
    isOutgoing: false,
    avatar: "/diverse-avatars.png",
  },
  {
    id: "m2",
    sender: "You",
    message: "I'm sorry to hear that! Which item was damaged?",
    timestamp: "10:32 AM",
    isOutgoing: true,
  },
  {
    id: "m3",
    sender: "Sarah Johnson",
    message: "The blue sweater. There's a tear on the sleeve.",
    timestamp: "10:35 AM",
    isOutgoing: false,
    avatar: "/diverse-avatars.png",
  },
  {
    id: "m4",
    sender: "You",
    message: "We'll send you a replacement right away! I'm processing a return for the damaged item as well.",
    timestamp: "10:37 AM",
    isOutgoing: true,
  },
  {
    id: "m5",
    sender: "Sarah Johnson",
    message: "Thank you so much! That's very helpful. I really appreciate your quick response.",
    timestamp: "10:40 AM",
    isOutgoing: false,
    avatar: "/diverse-avatars.png",
  },
  {
    id: "m6",
    sender: "You",
    message: "Thanks for your help with the order!",
    timestamp: "10:42 AM",
    isOutgoing: true,
  },
]

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0])
  const [searchTerm, setSearchTerm] = useState("")
  const [messageInput, setMessageInput] = useState("")

  const filteredConversations = mockConversations.filter((conv) =>
    conv.participant.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      console.log("Sending message:", messageInput)
      setMessageInput("")
    }
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto h-[calc(100vh-120px)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
          {/* Conversation List */}
          <div className="md:col-span-1 bg-card rounded-lg border border-border flex flex-col overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-foreground flex-1">Messages</h2>
                <Button size="sm" variant="outline" className="px-2 bg-transparent">
                  <Plus size={18} />
                </Button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <ConversationList
                conversations={filteredConversations}
                selectedId={selectedConversation.id}
                onSelectConversation={setSelectedConversation}
              />
            </div>
          </div>

          {/* Chat Window */}
          <div className="md:col-span-2 bg-card rounded-lg border border-border flex flex-col overflow-hidden">
            {selectedConversation && (
              <ChatWindow
                conversation={selectedConversation}
                messages={mockMessages}
                messageInput={messageInput}
                onMessageInputChange={setMessageInput}
                onSendMessage={handleSendMessage}
              />
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
