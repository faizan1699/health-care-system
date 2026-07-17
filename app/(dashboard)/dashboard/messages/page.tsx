"use client"

import { PageHeader } from "@/components/shared/page-header"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Send } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const conversations = [
  { name: "Dr. Sarah Smith", lastMsg: "Patient report is ready", time: "2m ago", unread: 2 },
  { name: "Dr. Michael Brown", lastMsg: "Can you check the lab results?", time: "1h ago", unread: 0 },
  { name: "Nurse Alice", lastMsg: "Bed 4 needs attention", time: "3h ago", unread: 1 },
]

export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Messages" description="Internal chat and communication" />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="md:col-span-1 p-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search conversations..." className="pl-8" />
          </div>
          <div className="space-y-2">
            {conversations.map((c) => (
              <div key={c.name} className="flex items-center gap-3 rounded-lg p-2 hover:bg-accent cursor-pointer">
                <Avatar className="h-10 w-10">
                  <AvatarFallback>{c.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{c.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{c.lastMsg}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground">{c.time}</span>
                  {c.unread > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                      {c.unread}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="md:col-span-2 p-4 flex flex-col">
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            <p>Select a conversation to start messaging</p>
          </div>
          <div className="flex items-center gap-2 pt-4 border-t">
            <Input placeholder="Type a message..." className="flex-1" />
            <Button size="icon"><Send className="h-4 w-4" /></Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
