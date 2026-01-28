'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import type { TestResult } from '@/lib/types'

interface PerformanceChartProps {
  results: TestResult[]
}

export function PerformanceChart({ results }: PerformanceChartProps) {
  if (results.length === 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Response Times</CardTitle>
          <CardDescription>Performance metrics by test case</CardDescription>
        </CardHeader>
        <CardContent className="flex h-[300px] items-center justify-center">
          <p className="text-muted-foreground">Run tests to see performance data</p>
        </CardContent>
      </Card>
    )
  }

  const data = results.map((result, index) => ({
    name: `Test ${index + 1}`,
    responseTime: result.responseTime,
    passed: result.passed,
    query: result.query,
  }))

  const getColor = (passed: boolean) => (passed ? '#22c55e' : '#ef4444')

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Response Times</CardTitle>
        <CardDescription>Performance metrics by test case (ms)</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            responseTime: { label: 'Response Time', color: 'hsl(var(--chart-1))' },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="name"
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
                label={{
                  value: 'ms',
                  angle: -90,
                  position: 'insideLeft',
                  fill: 'hsl(var(--muted-foreground))',
                }}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name, props) => (
                      <div className="flex flex-col gap-1">
                        <span>{props.payload.query}</span>
                        <span className="font-mono">{Number(value).toFixed(2)}ms</span>
                      </div>
                    )}
                  />
                }
              />
              <Bar dataKey="responseTime" radius={[4, 4, 0, 0]}>
                {data.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={getColor(entry.passed)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
