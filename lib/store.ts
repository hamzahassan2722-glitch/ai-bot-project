import type { Intent, TestResult, BaselineResponse, ChatMessage, TestCase } from './types'
import { defaultIntents } from './intents'

// In-memory store for the application
// In a production app, this would be replaced with a database

class AppStore {
  private intents: Intent[] = [...defaultIntents]
  private testResults: TestResult[] = []
  private baselineResponses: BaselineResponse[] = []
  private chatHistory: ChatMessage[] = []
  private testCases: TestCase[] = []

  // Intents
  getIntents(): Intent[] {
    return this.intents
  }

  getIntentById(id: string): Intent | undefined {
    return this.intents.find(i => i.id === id)
  }

  getIntentByName(name: string): Intent | undefined {
    return this.intents.find(i => i.name.toLowerCase() === name.toLowerCase())
  }

  addIntent(intent: Omit<Intent, 'id' | 'createdAt' | 'updatedAt'>): Intent {
    const newIntent: Intent = {
      ...intent,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.intents.push(newIntent)
    return newIntent
  }

  updateIntent(id: string, updates: Partial<Omit<Intent, 'id' | 'createdAt'>>): Intent | null {
    const index = this.intents.findIndex(i => i.id === id)
    if (index === -1) return null
    
    this.intents[index] = {
      ...this.intents[index],
      ...updates,
      updatedAt: new Date(),
    }
    return this.intents[index]
  }

  deleteIntent(id: string): boolean {
    const index = this.intents.findIndex(i => i.id === id)
    if (index === -1) return false
    
    this.intents.splice(index, 1)
    return true
  }

  // Test Results
  getTestResults(): TestResult[] {
    return this.testResults
  }

  addTestResult(result: Omit<TestResult, 'id'>): TestResult {
    const newResult: TestResult = {
      ...result,
      id: crypto.randomUUID(),
    }
    this.testResults.push(newResult)
    return newResult
  }

  clearTestResults(): void {
    this.testResults = []
  }

  // Baseline Responses
  getBaselineResponses(): BaselineResponse[] {
    return this.baselineResponses
  }

  getBaselineByIntent(intent: string): BaselineResponse | undefined {
    return this.baselineResponses.find(b => b.intent === intent)
  }

  addBaselineResponse(baseline: Omit<BaselineResponse, 'id' | 'createdAt'>): BaselineResponse {
    // Remove existing baseline for same intent
    this.baselineResponses = this.baselineResponses.filter(b => b.intent !== baseline.intent)
    
    const newBaseline: BaselineResponse = {
      ...baseline,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }
    this.baselineResponses.push(newBaseline)
    return newBaseline
  }

  // Chat History
  getChatHistory(): ChatMessage[] {
    return this.chatHistory
  }

  addChatMessage(message: Omit<ChatMessage, 'id'>): ChatMessage {
    const newMessage: ChatMessage = {
      ...message,
      id: crypto.randomUUID(),
    }
    this.chatHistory.push(newMessage)
    return newMessage
  }

  clearChatHistory(): void {
    this.chatHistory = []
  }

  // Test Cases
  getTestCases(): TestCase[] {
    return this.testCases
  }

  addTestCase(testCase: Omit<TestCase, 'id' | 'createdAt'>): TestCase {
    const newTestCase: TestCase = {
      ...testCase,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    }
    this.testCases.push(newTestCase)
    return newTestCase
  }

  deleteTestCase(id: string): boolean {
    const index = this.testCases.findIndex(tc => tc.id === id)
    if (index === -1) return false
    
    this.testCases.splice(index, 1)
    return true
  }

  // Reset store
  reset(): void {
    this.intents = [...defaultIntents]
    this.testResults = []
    this.baselineResponses = []
    this.chatHistory = []
    this.testCases = []
  }
}

// Singleton instance
export const store = new AppStore()
