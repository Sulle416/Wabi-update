'use client'

import { Card } from '@/components/ui/card'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', students: 240, teachers: 24, rooms: 12 },
  { month: 'Feb', students: 280, teachers: 28, rooms: 14 },
  { month: 'Mar', students: 350, teachers: 32, rooms: 16 },
  { month: 'Apr', students: 420, teachers: 38, rooms: 18 },
  { month: 'May', students: 480, teachers: 42, rooms: 20 },
  { month: 'Jun', students: 540, teachers: 48, rooms: 22 },
]

export function EnrollmentChart() {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Enrollment Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorTeachers" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorRooms" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--chart-3)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--chart-3)" stopOpacity={0} />
            </linearGradient>
          </defs>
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
          <Area type="monotone" dataKey="students" stroke="var(--chart-1)" fillOpacity={1} fill="url(#colorStudents)" />
          <Area type="monotone" dataKey="teachers" stroke="var(--chart-2)" fillOpacity={1} fill="url(#colorTeachers)" />
          <Area type="monotone" dataKey="rooms" stroke="var(--chart-3)" fillOpacity={1} fill="url(#colorRooms)" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  )
}
