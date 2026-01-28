'use client'

import { useState } from 'react'
import { Play, Plus, Trash2, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { TestResult, TestSummary } from '@/lib/types'

interface TestCase {
  id: string
  query: string
  expectedIntent: string
}

interface TestRunnerProps {
  onTestComplete?: (results: TestResult[], summary: TestSummary) => void
}

const defaultTestCases: TestCase[] = [
  { id: '1', query: 'Where is my order?', expectedIntent: 'order_status' },
  { id: '2', query: 'I want a refund', expectedIntent: 'refund' },
  { id: '3', query: 'How do I return this item?', expectedIntent: 'return' },
  { id: '4', query: 'What are the shipping options?', expectedIntent: 'shipping' },
  { id: '5', query: 'Tell me about this product', expectedIntent: 'product_info' },
  { id: '6', query: 'My payment was declined', expectedIntent: 'payment' },
  { id: '7', query: 'I want to cancel my order', expectedIntent: 'cancel_order' },
  { id: '8', query: 'Do you have any discount codes?', expectedIntent: 'discount_promo' },
  { id: '9', query: 'I need to speak to a real person', expectedIntent: 'live_agent' },
  { id: '10', query: 'Hello, I need help', expectedIntent: 'greeting' },
]

export function TestRunner({ onTestComplete }: TestRunnerProps) {
  const [testCases, setTestCases] = useState<TestCase[]>(defaultTestCases)
  const [testType, setTestType] = useState<'functional' | 'performance' | 'regression'>('functional')
  const [isRunning, setIsRunning] = useState(false)
  const [results, setResults] = useState<TestResult[]>([])
  const [newQuery, setNewQuery] = useState('')
  const [newIntent, setNewIntent] = useState('')

  const runTests = async () => {
    setIsRunning(true)
    setResults([])

    try {
      const response = await fetch('/api/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          testType,
          tests: testCases.map(tc => ({
            query: tc.query,
            expectedIntent: tc.expectedIntent,
          })),
        }),
      })

      const data = await response.json()
      setResults(data.results)
      onTestComplete?.(data.results, data.summary)
    } catch (error) {
      console.error('Test run failed:', error)
    } finally {
      setIsRunning(false)
    }
  }

  const addTestCase = () => {
    if (!newQuery.trim() || !newIntent.trim()) return

    const newCase: TestCase = {
      id: crypto.randomUUID(),
      query: newQuery.trim(),
      expectedIntent: newIntent.trim(),
    }

    setTestCases(prev => [...prev, newCase])
    setNewQuery('')
    setNewIntent('')
  }

  const removeTestCase = (id: string) => {
    setTestCases(prev => prev.filter(tc => tc.id !== id))
  }

  const getResultForCase = (caseId: string) => {
    const index = testCases.findIndex(tc => tc.id === caseId)
    return results[index]
  }

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Test Runner</CardTitle>
            <CardDescription>Run automated tests against the chatbot</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Select value={testType} onValueChange={(v: 'functional' | 'performance' | 'regression') => setTestType(v)}>
              <SelectTrigger className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="functional">Functional</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
                <SelectItem value="regression">Regression</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={runTests} disabled={isRunning || testCases.length === 0}>
              {isRunning ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <Play className="mr-2 size-4" />
              )}
              Run Tests
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex flex-col gap-4">
          {/* Add new test case */}
          <div className="flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-center">
            <Input
              value={newQuery}
              onChange={e => setNewQuery(e.target.value)}
              placeholder="Test query..."
              className="flex-1"
            />
            <Input
              value={newIntent}
              onChange={e => setNewIntent(e.target.value)}
              placeholder="Expected intent..."
              className="w-full sm:w-40"
            />
            <Button onClick={addTestCase} variant="secondary" disabled={!newQuery.trim() || !newIntent.trim()}>
              <Plus className="mr-2 size-4" />
              Add
            </Button>
          </div>

          {/* Test cases list */}
          <div className="flex flex-col gap-2">
            {testCases.map(testCase => {
              const result = getResultForCase(testCase.id)
              return (
                <div
                  key={testCase.id}
                  className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                    <span className="flex-1 text-sm">{testCase.query}</span>
                    <Badge variant="secondary">{testCase.expectedIntent}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    {result && (
                      <>
                        {result.passed ? (
                          <Badge className="gap-1 bg-green-500/20 text-green-600 hover:bg-green-500/30">
                            <CheckCircle2 className="size-3" />
                            Passed
                          </Badge>
                        ) : (
                          <Badge variant="destructive" className="gap-1">
                            <XCircle className="size-3" />
                            Failed
                          </Badge>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {result.responseTime.toFixed(2)}ms
                        </span>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeTestCase(testCase.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>

          {testCases.length === 0 && (
            <div className="py-8 text-center text-muted-foreground">
              No test cases. Add some test cases to get started.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
