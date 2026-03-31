import { AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DollarSign, CheckSquare, Clock, MoreVertical } from 'lucide-react';

// Mock data for Earnings Overview
const earningsData = [
  { month: 'Jan', amount: 8000 },
  { month: 'Feb', amount: 10000 },
  { month: 'Mar', amount: 5000 },
  { month: 'Apr', amount: 15000 },
  { month: 'May', amount: 10000 },
  { month: 'Jun', amount: 20000 },
  { month: 'Jul', amount: 15000 },
  { month: 'Aug', amount: 25000 },
];

// Mock data for Revenue Sources
const revenueData = [
  { name: 'Salarios', value: 45, color: '#3b82f6' },
  { name: 'Bonos', value: 25, color: '#06b6d4' },
  { name: 'Horas Extra', value: 30, color: '#10b981' },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Earnings - Salary */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Earnings - Salary</p>
              <p className="text-2xl font-bold text-gray-900">$1,500,000</p>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Earnings - Bonus */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Earnings - Bonus</p>
              <p className="text-2xl font-bold text-gray-900">$500,000</p>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Tasks */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Tasks</p>
              <p className="text-2xl font-bold text-gray-900">50%</p>
              <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                <div className="bg-cyan-500 h-2 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <CheckSquare className="w-6 h-6 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 uppercase tracking-wide mb-2">Pending</p>
              <p className="text-2xl font-bold text-gray-900">18</p>
            </div>
            <div className="p-3 bg-gray-100 rounded-lg">
              <Clock className="w-6 h-6 text-gray-700" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Overview - Takes 2 columns */}
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-cyan-500">Earnings Overview</h2>
            <button className="p-1 hover:bg-gray-100 rounded">
              <MoreVertical className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={earningsData}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="amount" 
                stroke="#06b6d4" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorAmount)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Sources - Takes 1 column */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-cyan-500">Revenue Sources</h2>
            <button className="p-1 hover:bg-gray-100 rounded">
              <MoreVertical className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={revenueData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {revenueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div className="mt-4 space-y-2">
            {revenueData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600">{item.name}</span>
                </div>
                <span className="text-sm font-semibold text-gray-800">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
