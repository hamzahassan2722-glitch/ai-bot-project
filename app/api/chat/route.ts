import { NextResponse } from 'next/server'
import { store } from '@/lib/store'
import { findIntent, getRandomResponse } from '@/lib/intents'
import type { ChatbotResponse } from '@/lib/types'

export async function POST(request: Request) {
  try {
    const { query } = await request.json()

    if (!query || typeof query !== 'string') {
      return NextResponse.json(
        { error: 'Query is required and must be a string' },
        { status: 400 }
      )
    }

    const startTime = performance.now()

    // Get all intents from the store
    const intents = store.getIntents()

    // Find the matching intent
    const { intent, confidence } = findIntent(query, intents)

    let response: string
    let intentName: string
    let isError = false
    let errorMessage: string | undefined

    if (intent && confidence > 0.2) {
      // We found a matching intent
      response = getRandomResponse(intent)
      intentName = intent.name
    } else {
      // No matching intent found
      isError = true
      intentName = 'unknown'
      errorMessage = 'I\'m not sure how to respond to that. Could you please rephrase your question?'
      response = errorMessage
    }

    const endTime = performance.now()
    const responseTime = endTime - startTime

    // Store the message in chat history
    store.addChatMessage({
      role: 'user',
      content: query,
      timestamp: new Date(),
    })

    store.addChatMessage({
      role: 'assistant',
      content: response,
      timestamp: new Date(),
      intent: intentName,
      confidence,
      responseTime,
      isError,
    })

    const chatbotResponse: ChatbotResponse = {
      response,
      intent: intentName,
      confidence,
      responseTime,
      isError,
      errorMessage,
    }

    return NextResponse.json(chatbotResponse)
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Return chat history
  const history = store.getChatHistory()
  return NextResponse.json(history)
}

export async function DELETE() {
  // Clear chat history
  store.clearChatHistory()
  return NextResponse.json({ success: true })
}
