'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { ChatInterface } from '@/components/chat-interface'
import { TestRunner } from '@/components/test-runner'
import { StatsCards } from '@/components/stats-cards'
import { AccuracyChart } from '@/components/accuracy-chart'
import { PerformanceChart } from '@/components/performance-chart'
import { IntentBreakdownChart } from '@/components/intent-breakdown-chart'
import { TestResultsTable } from '@/components/test-results-table'
import { IntentManager } from '@/components/intent-manager'
import { ExportPanel } from '@/components/export-panel'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { TestResult, TestSummary } from '@/lib/types'

export default function Home() {
  const [testResults, setTestResults] = useState<TestResult[]>([])
  const [testSummary, setTestSummary] = useState<TestSummary | null>(null)

  const handleTestComplete = (results: TestResult[], summary: TestSummary) => {
    setTestResults(results)
    setTestSummary(summary)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container mx-auto flex-1 px-4 py-6">
        <Tabs defaultValue="chat" className="flex flex-col gap-6">
          <TabsList className="w-fit">
            <TabsTrigger value="chat">Chat Testing</TabsTrigger>
            <TabsTrigger value="automated">Automated Tests</TabsTrigger>
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="intents">Intents</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-0">
            <div className="grid gap-6 lg:grid-cols-2">
              <ChatInterface />
              <div className="flex flex-col gap-6">
                <StatsCards summary={testSummary} />
                <ExportPanel results={testResults} summary={testSummary} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="automated" className="mt-0">
            <div className="flex flex-col gap-6">
              <TestRunner onTestComplete={handleTestComplete} />
              <div className="grid gap-6 lg:grid-cols-2">
                <AccuracyChart summary={testSummary} />
                <PerformanceChart results={testResults} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="dashboard" className="mt-0">
            <div className="flex flex-col gap-6">
              <StatsCards summary={testSummary} />
              <div className="grid gap-6 lg:grid-cols-2">
                <AccuracyChart summary={testSummary} />
                <IntentBreakdownChart summary={testSummary} />
              </div>
              <PerformanceChart results={testResults} />
              <TestResultsTable results={testResults} />
              <ExportPanel results={testResults} summary={testSummary} />
            </div>
          </TabsContent>

          <TabsContent value="intents" className="mt-0">
            <IntentManager />
          </TabsContent>
        </Tabs>
      </main>
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          AI Chatbot Testing System - Built for validating chatbot responses with accuracy and performance metrics
        </div>
      </footer>
    </div>
  )
}
