'use client'

import { CheckCircle2, XCircle, Clock, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { TestSummary } from '@/lib/types'

interface StatsCardsProps {
  summary: TestSummary | null
}

export function StatsCards({ summary }: StatsCardsProps) {
  const stats = [
    {
      title: 'Total Tests',
      value: summary?.totalTests ?? 0,
      icon: Target,
      description: 'Test cases executed',
    },
    {
      title: 'Passed',
      value: summary?.passed ?? 0,
      icon: CheckCircle2,
      description: 'Successful tests',
      className: 'text-green-600',
    },
    {
      title: 'Failed',
      value: summary?.failed ?? 0,
      icon: XCircle,
      description: 'Failed tests',
      className: 'text-red-600',
    },
    {
      title: 'Avg Response Time',
      value: summary ? `${summary.avgResponseTime.toFixed(2)}ms` : '0ms',
      icon: Clock,
      description: 'Average latency',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(stat => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`size-4 ${stat.className ?? 'text-muted-foreground'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stat.className ?? ''}`}>
              {stat.value}
            </div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
