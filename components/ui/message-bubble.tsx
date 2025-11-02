interface MessageBubbleProps {
  id: string
  sender: string
  avatar?: string
  message: string
  timestamp: string
  isRead?: boolean
  isOutgoing?: boolean
}

export function MessageBubble({
  id,
  sender,
  avatar,
  message,
  timestamp,
  isRead = false,
  isOutgoing = false,
}: MessageBubbleProps) {
  return (
    <div className={`flex ${isOutgoing ? "justify-end" : "justify-start"} mb-4`}>
      <div className={`flex gap-3 max-w-xs ${isOutgoing ? "flex-row-reverse" : ""}`}>
        {avatar && !isOutgoing && (
          <img
            src={avatar || "/placeholder.svg"}
            alt={sender}
            className="w-8 h-8 rounded-full bg-muted flex-shrink-0"
          />
        )}

        <div className={`${isOutgoing ? "items-end" : "items-start"} flex flex-col`}>
          {!isOutgoing && <p className="text-xs font-semibold text-foreground mb-1">{sender}</p>}

          <div
            className={`rounded-lg px-4 py-2 ${
              isOutgoing ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
            }`}
          >
            <p className="text-sm">{message}</p>
          </div>

          <p className="text-xs text-muted-foreground mt-1">
            {timestamp}
            {isOutgoing && !isRead && " ✓"}
            {isOutgoing && isRead && " ✓✓"}
          </p>
        </div>
      </div>
    </div>
  )
}
