import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  kpis,
  revenueData,
  trafficSources,
  weeklyActivity,
} from './data/mockData'
import './App.css'

const PIE_COLORS = ['#6366f1', '#22d3ee', '#a78bfa', '#f472b6']

const currency = (value: number) =>
  `$${value.toLocaleString('en-US')}`

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <img src="/vite.svg" alt="PrathDashboards logo" className="brand__logo" />
          <span className="brand__name">PrathDashboards</span>
        </div>
        <nav className="nav">
          <a className="nav__item nav__item--active" href="#overview">Overview</a>
          <a className="nav__item" href="#revenue">Revenue</a>
          <a className="nav__item" href="#traffic">Traffic</a>
          <a className="nav__item" href="#activity">Activity</a>
        </nav>
        <div className="sidebar__footer">
          <p>Data visualization &amp; analytics</p>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <h1 className="topbar__title">Analytics Overview</h1>
            <p className="topbar__subtitle">Real-time snapshot of your key business metrics</p>
          </div>
          <div className="topbar__badge">Live demo data</div>
        </header>

        <section className="kpi-grid" id="overview">
          {kpis.map((kpi) => {
            const positive = kpi.delta >= 0
            return (
              <article className="card kpi" key={kpi.id}>
                <p className="kpi__label">{kpi.label}</p>
                <p className="kpi__value">{kpi.value}</p>
                <p className={`kpi__delta ${positive ? 'is-up' : 'is-down'}`}>
                  <span aria-hidden>{positive ? '▲' : '▼'}</span>
                  {Math.abs(kpi.delta)}% <span className="kpi__helper">{kpi.helper}</span>
                </p>
              </article>
            )
          })}
        </section>

        <section className="card chart-card" id="revenue">
          <div className="chart-card__head">
            <h2>Revenue vs. Expenses</h2>
            <span className="chart-card__hint">Last 12 months</span>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={revenueData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip formatter={(value: number) => currency(value)} />
              <Legend />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fill="url(#rev)" />
              <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#22d3ee" strokeWidth={2} fill="url(#exp)" />
            </AreaChart>
          </ResponsiveContainer>
        </section>

        <section className="chart-row">
          <div className="card chart-card" id="traffic">
            <div className="chart-card__head">
              <h2>Traffic Sources</h2>
              <span className="chart-card__hint">Share of sessions</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={trafficSources}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={65}
                  outerRadius={100}
                  paddingAngle={3}
                >
                  {trafficSources.map((entry, index) => (
                    <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `${value}%`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="card chart-card" id="activity">
            <div className="chart-card__head">
              <h2>Weekly Active Users</h2>
              <span className="chart-card__hint">This week</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyActivity} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(value: number) => value.toLocaleString('en-US')} />
                <Bar dataKey="users" name="Active users" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <footer className="footer">
          Built with React, Vite &amp; Recharts · PrathDashboards starter
        </footer>
      </main>
    </div>
  )
}

export default App
