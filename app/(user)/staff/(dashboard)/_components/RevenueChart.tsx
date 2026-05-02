'use client'

import { Card } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', revenue: 4000, payments: 2400 },
  { month: 'Feb', revenue: 3000, payments: 1398 },
  { month: 'Mar', revenue: 2000, payments: 9800 },
  { month: 'Apr', revenue: 2780, payments: 3908 },
  { month: 'May', revenue: 1890, payments: 4800 },
  { month: 'Jun', revenue: 2390, payments: 3800 },
]

export function RevenueChart() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Overview</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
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
          <Bar dataKey="revenue" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          <Bar dataKey="payments" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
