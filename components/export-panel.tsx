'use client'

import { Download, FileSpreadsheet, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import type { TestResult, TestSummary } from '@/lib/types'

interface ExportPanelProps {
  results: TestResult[]
  summary: TestSummary | null
}

export function ExportPanel({ results, summary }: ExportPanelProps) {
  const exportAsCSV = () => {
    if (results.length === 0) return

    const headers = [
      'Query',
      'Expected Intent',
      'Actual Intent',
      'Passed',
      'Response Time (ms)',
      'Error Message',
      'Test Type',
      'Timestamp',
    ]

    const rows = results.map(result => [
      `"${result.query.replace(/"/g, '""')}"`,
      result.expectedIntent,
      result.actualIntent,
      result.passed ? 'Yes' : 'No',
      result.responseTime.toFixed(2),
      result.errorMessage ? `"${result.errorMessage.replace(/"/g, '""')}"` : '',
      result.testType,
      new Date(result.timestamp).toISOString(),
    ])

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n')

    downloadFile(csvContent, 'test-results.csv', 'text/csv')
  }

  const exportAsPDF = () => {
    if (results.length === 0) return

    // Create a simple text-based report that can be printed/saved as PDF
    const reportContent = generateReport(results, summary)
    
    // Open in a new window for printing
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Test Results Report</title>
          <style>
            body {
              font-family: system-ui, -apple-system, sans-serif;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
              color: #1a1a1a;
            }
            h1 { color: #0a0a0a; border-bottom: 2px solid #e5e5e5; padding-bottom: 10px; }
            h2 { color: #262626; margin-top: 30px; }
            .summary-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 20px;
              margin: 20px 0;
            }
            .summary-card {
              background: #f5f5f5;
              padding: 15px;
              border-radius: 8px;
              text-align: center;
            }
            .summary-card .value { font-size: 24px; font-weight: bold; }
            .summary-card .label { font-size: 12px; color: #666; }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
              font-size: 14px;
            }
            th, td {
              border: 1px solid #e5e5e5;
              padding: 10px;
              text-align: left;
            }
            th { background: #f5f5f5; font-weight: 600; }
            .passed { color: #16a34a; }
            .failed { color: #dc2626; }
            @media print {
              body { padding: 20px; }
            }
          </style>
        </head>
        <body>
          ${reportContent}
          <script>window.print();</script>
        </body>
        </html>
      `)
      printWindow.document.close()
    }
  }

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const generateReport = (results: TestResult[], summary: TestSummary | null): string => {
    const now = new Date().toLocaleString()
    
    return `
      <h1>AI Chatbot Test Results Report</h1>
      <p>Generated: ${now}</p>
      
      <h2>Summary</h2>
      <div class="summary-grid">
        <div class="summary-card">
          <div class="value">${summary?.totalTests ?? 0}</div>
          <div class="label">Total Tests</div>
        </div>
        <div class="summary-card">
          <div class="value passed">${summary?.passed ?? 0}</div>
          <div class="label">Passed</div>
        </div>
        <div class="summary-card">
          <div class="value failed">${summary?.failed ?? 0}</div>
          <div class="label">Failed</div>
        </div>
        <div class="summary-card">
          <div class="value">${summary?.accuracy.toFixed(1) ?? 0}%</div>
          <div class="label">Accuracy</div>
        </div>
      </div>
      
      <h2>Performance Metrics</h2>
      <table>
        <tr>
          <td><strong>Average Response Time</strong></td>
          <td>${summary?.avgResponseTime.toFixed(2) ?? 0}ms</td>
        </tr>
        <tr>
          <td><strong>Min Response Time</strong></td>
          <td>${summary?.minResponseTime.toFixed(2) ?? 0}ms</td>
        </tr>
        <tr>
          <td><strong>Max Response Time</strong></td>
          <td>${summary?.maxResponseTime.toFixed(2) ?? 0}ms</td>
        </tr>
      </table>
      
      <h2>Detailed Results</h2>
      <table>
        <thead>
          <tr>
            <th>Query</th>
            <th>Expected</th>
            <th>Actual</th>
            <th>Status</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          ${results.map(r => `
            <tr>
              <td>${r.query}</td>
              <td>${r.expectedIntent}</td>
              <td>${r.actualIntent}</td>
              <td class="${r.passed ? 'passed' : 'failed'}">${r.passed ? 'Passed' : 'Failed'}</td>
              <td>${r.responseTime.toFixed(2)}ms</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `
  }

  const hasResults = results.length > 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="size-5" />
          Export Results
        </CardTitle>
        <CardDescription>Download test results in different formats</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={exportAsCSV}
            disabled={!hasResults}
            className="flex-1 sm:flex-none bg-transparent"
          >
            <FileSpreadsheet className="mr-2 size-4" />
            Export as CSV
          </Button>
          <Button
            variant="outline"
            onClick={exportAsPDF}
            disabled={!hasResults}
            className="flex-1 sm:flex-none bg-transparent"
          >
            <FileText className="mr-2 size-4" />
            Export as PDF
          </Button>
        </div>
        {!hasResults && (
          <p className="mt-3 text-sm text-muted-foreground">
            Run some tests first to enable export options.
          </p>
        )}
      </CardContent>
    </Card>
  )
}
