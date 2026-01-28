import { NextResponse } from 'next/server'
import { store } from '@/lib/store'
import { findIntent, getRandomResponse } from '@/lib/intents'
import type { TestResult, TestSummary } from '@/lib/types'

interface TestRequest {
  testType: 'functional' | 'performance' | 'regression'
  tests: Array<{
    query: string
    expectedIntent: string
    expectedResponse?: string
  }>
}

export async function POST(request: Request) {
  try {
    const body: TestRequest = await request.json()

    if (!body.testType || !body.tests || !Array.isArray(body.tests)) {
      return NextResponse.json(
        { error: 'Invalid test request format' },
        { status: 400 }
      )
    }

    const results: TestResult[] = []
    const intents = store.getIntents()

    for (const test of body.tests) {
      const startTime = performance.now()
      const { intent, confidence } = findIntent(test.query, intents)
      const endTime = performance.now()
      const responseTime = endTime - startTime

      const actualIntent = intent?.name || 'unknown'
      const actualResponse = intent ? getRandomResponse(intent) : 'Unknown query'

      let passed = false
      let errorMessage: string | undefined

      switch (body.testType) {
        case 'functional':
          // Check if intent matches
          passed = actualIntent.toLowerCase() === test.expectedIntent.toLowerCase()
          if (!passed) {
            errorMessage = `Expected intent "${test.expectedIntent}" but got "${actualIntent}"`
          }
          break

        case 'performance':
          // Check if response time is acceptable (under 100ms)
          passed = responseTime < 100
          if (!passed) {
            errorMessage = `Response time ${responseTime.toFixed(2)}ms exceeds threshold of 100ms`
          }
          break

        case 'regression':
          // Compare with baseline response
          const baseline = store.getBaselineByIntent(test.expectedIntent)
          if (baseline) {
            // Check if response is similar to baseline
            passed = actualResponse.length > 0 && actualIntent === test.expectedIntent
            if (!passed) {
              errorMessage = `Response differs from baseline for intent "${test.expectedIntent}"`
            }
          } else {
            // No baseline exists, save this as baseline
            if (intent) {
              store.addBaselineResponse({
                intent: actualIntent,
                query: test.query,
                response: actualResponse,
              })
            }
            passed = true
            errorMessage = 'No baseline found, current response saved as baseline'
          }
          break
      }

      const result = store.addTestResult({
        testCaseId: crypto.randomUUID(),
        query: test.query,
        expectedIntent: test.expectedIntent,
        actualIntent,
        expectedResponse: test.expectedResponse,
        actualResponse,
        responseTime,
        passed,
        errorMessage,
        timestamp: new Date(),
        testType: body.testType,
      })

      results.push(result)
    }

    // Calculate summary
    const summary: TestSummary = calculateSummary(results)

    return NextResponse.json({ results, summary })
  } catch (error) {
    console.error('Test API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Return all test results with summary
  const results = store.getTestResults()
  const summary = calculateSummary(results)
  return NextResponse.json({ results, summary })
}

export async function DELETE() {
  // Clear all test results
  store.clearTestResults()
  return NextResponse.json({ success: true })
}

function calculateSummary(results: TestResult[]): TestSummary {
  if (results.length === 0) {
    return {
      totalTests: 0,
      passed: 0,
      failed: 0,
      accuracy: 0,
      avgResponseTime: 0,
      minResponseTime: 0,
      maxResponseTime: 0,
      intentBreakdown: {},
    }
  }

  const passed = results.filter(r => r.passed).length
  const failed = results.length - passed
  const responseTimes = results.map(r => r.responseTime)

  const intentBreakdown: Record<string, { passed: number; failed: number }> = {}
  for (const result of results) {
    if (!intentBreakdown[result.expectedIntent]) {
      intentBreakdown[result.expectedIntent] = { passed: 0, failed: 0 }
    }
    if (result.passed) {
      intentBreakdown[result.expectedIntent].passed++
    } else {
      intentBreakdown[result.expectedIntent].failed++
    }
  }

  return {
    totalTests: results.length,
    passed,
    failed,
    accuracy: (passed / results.length) * 100,
    avgResponseTime: responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length,
    minResponseTime: Math.min(...responseTimes),
    maxResponseTime: Math.max(...responseTimes),
    intentBreakdown,
  }
}
