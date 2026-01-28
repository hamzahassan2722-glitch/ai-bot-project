import { NextResponse } from 'next/server'
import { store } from '@/lib/store'

export async function GET() {
  const intents = store.getIntents()
  return NextResponse.json(intents)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (!body.name || !body.patterns || !body.responses) {
      return NextResponse.json(
        { error: 'Name, patterns, and responses are required' },
        { status: 400 }
      )
    }

    // Check if intent with same name already exists
    const existing = store.getIntentByName(body.name)
    if (existing) {
      return NextResponse.json(
        { error: 'Intent with this name already exists' },
        { status: 409 }
      )
    }

    const intent = store.addIntent({
      name: body.name,
      patterns: body.patterns,
      responses: body.responses,
    })

    return NextResponse.json(intent, { status: 201 })
  } catch (error) {
    console.error('Intents API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()

    if (!body.id) {
      return NextResponse.json(
        { error: 'Intent ID is required' },
        { status: 400 }
      )
    }

    const updated = store.updateIntent(body.id, {
      name: body.name,
      patterns: body.patterns,
      responses: body.responses,
    })

    if (!updated) {
      return NextResponse.json(
        { error: 'Intent not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Intents API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Intent ID is required' },
        { status: 400 }
      )
    }

    const deleted = store.deleteIntent(id)

    if (!deleted) {
      return NextResponse.json(
        { error: 'Intent not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Intents API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
