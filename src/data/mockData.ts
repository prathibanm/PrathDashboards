export type RevenuePoint = {
  month: string
  revenue: number
  expenses: number
}

export type TrafficSource = {
  name: string
  value: number
}

export type ActivityPoint = {
  day: string
  users: number
}

export type Kpi = {
  id: string
  label: string
  value: string
  delta: number
  helper: string
}

export const kpis: Kpi[] = [
  { id: 'revenue', label: 'Total Revenue', value: '$482,900', delta: 12.4, helper: 'vs. last quarter' },
  { id: 'users', label: 'Active Users', value: '38,214', delta: 8.1, helper: 'vs. last month' },
  { id: 'conversion', label: 'Conversion Rate', value: '4.7%', delta: -1.3, helper: 'vs. last month' },
  { id: 'churn', label: 'Churn Rate', value: '1.9%', delta: -0.6, helper: 'vs. last month' },
]

export const revenueData: RevenuePoint[] = [
  { month: 'Jan', revenue: 42000, expenses: 28000 },
  { month: 'Feb', revenue: 45500, expenses: 30100 },
  { month: 'Mar', revenue: 51200, expenses: 31800 },
  { month: 'Apr', revenue: 48900, expenses: 33200 },
  { month: 'May', revenue: 56100, expenses: 34000 },
  { month: 'Jun', revenue: 61800, expenses: 35600 },
  { month: 'Jul', revenue: 65400, expenses: 37100 },
  { month: 'Aug', revenue: 72300, expenses: 38900 },
  { month: 'Sep', revenue: 69800, expenses: 40200 },
  { month: 'Oct', revenue: 78500, expenses: 41500 },
  { month: 'Nov', revenue: 84200, expenses: 43000 },
  { month: 'Dec', revenue: 92100, expenses: 44800 },
]

export const trafficSources: TrafficSource[] = [
  { name: 'Organic Search', value: 42 },
  { name: 'Direct', value: 26 },
  { name: 'Referral', value: 18 },
  { name: 'Social', value: 14 },
]

export const weeklyActivity: ActivityPoint[] = [
  { day: 'Mon', users: 3200 },
  { day: 'Tue', users: 4100 },
  { day: 'Wed', users: 3800 },
  { day: 'Thu', users: 4600 },
  { day: 'Fri', users: 5200 },
  { day: 'Sat', users: 2900 },
  { day: 'Sun', users: 2400 },
]
