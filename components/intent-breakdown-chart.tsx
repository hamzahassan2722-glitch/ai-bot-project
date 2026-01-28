'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import type { TestSummary } from '@/lib/types'

interface IntentBreakdownChartProps {
  summary: TestSummary | null
}

export function IntentBreakdownChart({ summary }: IntentBreakdownChartProps) {
  const breakdown = summary?.intentBreakdown ?? {}

  if (Object.keys(breakdown).length === 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Intent Breakdown</CardTitle>
          <CardDescription>Test results by intent category</CardDescription>
        </CardHeader>
        <CardContent className="flex h-[300px] items-center justify-center">
          <p className="text-muted-foreground">Run tests to see intent breakdown</p>
        </CardContent>
      </Card>
    )
  }

  const data = Object.entries(breakdown).map(([intent, stats]) => ({
    intent,
    passed: stats.passed,
    failed: stats.failed,
  }))

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Intent Breakdown</CardTitle>
        <CardDescription>Test results by intent category</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            passed: { label: 'Passed', color: '#22c55e' },
            failed: { label: 'Failed', color: '#ef4444' },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                type="number"
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis
                type="category"
                dataKey="intent"
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
                width={50}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="passed" name="Passed" stackId="a" fill="#22c55e" radius={[0, 4, 4, 0]} />
              <Bar dataKey="failed" name="Failed" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
