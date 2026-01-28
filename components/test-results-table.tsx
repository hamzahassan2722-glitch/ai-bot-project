'use client'

import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { TestResult } from '@/lib/types'

interface TestResultsTableProps {
  results: TestResult[]
}

export function TestResultsTable({ results }: TestResultsTableProps) {
  if (results.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Test Results</CardTitle>
          <CardDescription>Detailed results for each test case</CardDescription>
        </CardHeader>
        <CardContent className="flex h-[200px] items-center justify-center">
          <p className="text-muted-foreground">No test results yet. Run some tests to see results here.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Test Results</CardTitle>
        <CardDescription>Detailed results for each test case</CardDescription>
      </CardHeader>
      <CardContent className="overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">Status</TableHead>
              <TableHead>Query</TableHead>
              <TableHead>Expected</TableHead>
              <TableHead>Actual</TableHead>
              <TableHead className="text-right">Time</TableHead>
              <TableHead>Error</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {results.map(result => (
              <TableRow key={result.id} className={result.passed ? '' : 'bg-destructive/5'}>
                <TableCell>
                  {result.passed ? (
                    <CheckCircle2 className="size-5 text-green-600" />
                  ) : (
                    <XCircle className="size-5 text-red-600" />
                  )}
                </TableCell>
                <TableCell className="max-w-[200px] truncate font-medium" title={result.query}>
                  {result.query}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{result.expectedIntent}</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={result.actualIntent === result.expectedIntent ? 'default' : 'destructive'}
                  >
                    {result.actualIntent}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-mono text-sm">
                  {result.responseTime.toFixed(2)}ms
                </TableCell>
                <TableCell className="max-w-[200px]">
                  {result.errorMessage && (
                    <div className="flex items-center gap-1 text-sm text-destructive" title={result.errorMessage}>
                      <AlertCircle className="size-4 shrink-0" />
                      <span className="truncate">{result.errorMessage}</span>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
