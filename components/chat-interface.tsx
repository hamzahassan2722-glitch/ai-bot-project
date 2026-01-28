'use client'

import React from "react"

import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, Trash2, AlertCircle, Bot, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { ChatMessage, ChatbotResponse } from '@/lib/types'

interface ChatInterfaceProps {
  onResponse?: (response: ChatbotResponse) => void
}

export function ChatInterface({ onResponse }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMessage.content }),
      })

      const data: ChatbotResponse = await response.json()

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
        intent: data.intent,
        confidence: data.confidence,
        responseTime: data.responseTime,
        isError: data.isError,
      }

      setMessages(prev => [...prev, assistantMessage])
      onResponse?.(data)
    } catch {
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Sorry, there was an error processing your request.',
        timestamp: new Date(),
        isError: true,
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const clearChat = () => {
    setMessages([])
    fetch('/api/chat', { method: 'DELETE' })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <Card className="flex h-[600px] flex-col">
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bot className="size-5" />
              Chat Testing
            </CardTitle>
            <CardDescription>Test chatbot responses in real-time</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={clearChat}>
            <Trash2 className="mr-2 size-4" />
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4 overflow-hidden p-0">
        <div className="flex-1 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <p>Send a message to start testing the chatbot</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {messages.map(message => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  <span>Thinking...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1"
            />
            <Button onClick={sendMessage} disabled={!input.trim() || isLoading}>
              {isLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-4" />
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex gap-3', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <div
        className={cn(
          'flex size-8 shrink-0 items-center justify-center rounded-full',
          isUser ? 'bg-primary text-primary-foreground' : 'bg-muted'
        )}
      >
        {isUser ? <User className="size-4" /> : <Bot className="size-4" />}
      </div>
      <div
        className={cn(
          'flex max-w-[80%] flex-col gap-1 rounded-lg px-4 py-2',
          isUser
            ? 'bg-primary text-primary-foreground'
            : message.isError
              ? 'border border-destructive/50 bg-destructive/10'
              : 'bg-muted'
        )}
      >
        <p className="text-sm">{message.content}</p>
        {!isUser && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {message.isError && (
              <Badge variant="destructive" className="gap-1">
                <AlertCircle className="size-3" />
                Error
              </Badge>
            )}
            {message.intent && (
              <Badge variant="secondary">Intent: {message.intent}</Badge>
            )}
            {message.confidence !== undefined && (
              <Badge variant="outline" className={isUser ? 'border-primary-foreground/30 text-primary-foreground' : ''}>
                {(message.confidence * 100).toFixed(0)}% confidence
              </Badge>
            )}
            {message.responseTime !== undefined && (
              <span className={cn('text-muted-foreground', isUser && 'text-primary-foreground/70')}>
                {message.responseTime.toFixed(2)}ms
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
