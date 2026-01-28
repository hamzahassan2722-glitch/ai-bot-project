'use client'

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import type { TestSummary } from '@/lib/types'

interface AccuracyChartProps {
  summary: TestSummary | null
}

export function AccuracyChart({ summary }: AccuracyChartProps) {
  const passed = summary?.passed ?? 0
  const failed = summary?.failed ?? 0
  const total = passed + failed

  const data = [
    { name: 'Passed', value: passed },
    { name: 'Failed', value: failed },
  ]

  const COLORS = ['#22c55e', '#ef4444']

  if (total === 0) {
    return (
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Test Accuracy</CardTitle>
          <CardDescription>Pass/fail ratio visualization</CardDescription>
        </CardHeader>
        <CardContent className="flex h-[300px] items-center justify-center">
          <p className="text-muted-foreground">Run tests to see accuracy data</p>
        </CardContent>
      </Card>
    )
  }

  const accuracy = summary?.accuracy ?? 0

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Test Accuracy</CardTitle>
        <CardDescription>
          Overall accuracy: {accuracy.toFixed(1)}%
        </CardDescription>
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
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${entry.name}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
