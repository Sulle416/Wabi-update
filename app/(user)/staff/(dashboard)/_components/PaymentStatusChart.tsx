'use client'

import { Card } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { week: 'Week 1', pending: 12, completed: 8, failed: 2 },
  { week: 'Week 2', pending: 10, completed: 12, failed: 1 },
  { week: 'Week 3', pending: 8, completed: 15, failed: 2 },
  { week: 'Week 4', pending: 6, completed: 18, failed: 1 },
  { week: 'Week 5', pending: 4, completed: 20, failed: 1 },
]

export function PaymentStatusChart() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Payment Status Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis stroke="var(--muted-foreground)" />
          <YAxis stroke="var(--muted-foreground)" />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: `1px solid var(--border)`,
              borderRadius: '0.625rem',
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Legend />
          <Line type="monotone" dataKey="pending" stroke="var(--chart-1)" strokeWidth={2} />
          <Line type="monotone" dataKey="completed" stroke="var(--chart-2)" strokeWidth={2} />
          <Line type="monotone" dataKey="failed" stroke="var(--chart-4)" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
