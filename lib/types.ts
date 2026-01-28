// Core types for the AI Chatbot Testing System

export interface Intent {
  id: string
  name: string
  patterns: string[]
  responses: string[]
  createdAt: Date
  updatedAt: Date
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  intent?: string
  confidence?: number
  responseTime?: number
  isError?: boolean
}

export interface TestCase {
  id: string
  query: string
  expectedIntent: string
  expectedResponse?: string
  createdAt: Date
}

export interface TestResult {
  id: string
  testCaseId: string
  query: string
  expectedIntent: string
  actualIntent: string
  expectedResponse?: string
  actualResponse: string
  responseTime: number
  passed: boolean
  errorMessage?: string
  timestamp: Date
  testType: 'functional' | 'performance' | 'regression'
}

export interface BaselineResponse {
  id: string
  intent: string
  query: string
  response: string
  createdAt: Date
}

export interface PerformanceMetric {
  timestamp: Date
  responseTime: number
  intent: string
  success: boolean
}

export interface TestSummary {
  totalTests: number
  passed: number
  failed: number
  accuracy: number
  avgResponseTime: number
  minResponseTime: number
  maxResponseTime: number
  intentBreakdown: Record<string, { passed: number; failed: number }>
}

export interface ChatbotResponse {
  response: string
  intent: string
  confidence: number
  responseTime: number
  isError: boolean
  errorMessage?: string
}
