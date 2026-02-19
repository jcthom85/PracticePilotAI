import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ANALYTICS_DATASETS } from '../constants';
import { ArrowUpRight, Calendar, DollarSign, Users } from 'lucide-react';

const AnalyticsView: React.FC = () => {
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('week');
  const currentData = ANALYTICS_DATASETS[period];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Practice Pulse</h1>
          <p className="text-slate-500">Financial & Operational Metrics</p>
        </div>
        <select 
            value={period}
            onChange={(e) => setPeriod(e.target.value as 'week' | 'month' | 'year')}
            className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-2 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 transition-all cursor-pointer"
        >
            <option value="week">This Week</option>
            <option value="month">Last Month</option>
            <option value="year">Year to Date</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                      <DollarSign className="w-5 h-5" />
                  </div>
                  <span className="text-slate-500 font-medium text-sm">Gross Production</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 animate-in fade-in slide-in-from-bottom-2 duration-300" key={currentData.kpi.production}>
                  {currentData.kpi.production}
              </p>
              <div className="flex items-center gap-1 text-emerald-600 text-sm font-medium mt-1">
                  <ArrowUpRight className="w-4 h-4" /> {currentData.kpi.productionTrend}
              </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                      <Users className="w-5 h-5" />
                  </div>
                  <span className="text-slate-500 font-medium text-sm">Active Patients</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 animate-in fade-in slide-in-from-bottom-2 duration-300" key={currentData.kpi.patients}>
                  {currentData.kpi.patients}
              </p>
              <div className="flex items-center gap-1 text-slate-500 text-sm font-medium mt-1">
                  Target: {period === 'week' ? '10/week' : period === 'month' ? '40/month' : '500/year'}
              </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
              <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                      <Calendar className="w-5 h-5" />
                  </div>
                  <span className="text-slate-500 font-medium text-sm">Chair Utilization</span>
              </div>
              <p className="text-3xl font-bold text-slate-900 animate-in fade-in slide-in-from-bottom-2 duration-300" key={currentData.kpi.utilization}>
                  {currentData.kpi.utilization}
              </p>
              <div className="flex items-center gap-1 text-rose-600 text-sm font-medium mt-1">
                  <ArrowUpRight className="w-4 h-4 rotate-90" /> 2% below target
              </div>
          </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
              <h3 className="font-bold text-slate-900 mb-6">Revenue vs Target</h3>
              <ResponsiveContainer width="100%" height="85%">
                  <BarChart data={currentData.data} barGap={0} barSize={period === 'year' ? 12 : 20}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} prefix="$" />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{fill: '#f8fafc'}}
                        formatter={(value: any) => [`$${value.toLocaleString()}`, '']}
                      />
                      <Bar dataKey="revenue" fill="#0f766e" radius={[4, 4, 0, 0]} name="Actual" animationDuration={500} />
                      <Bar dataKey="target" fill="#cbd5e1" radius={[4, 4, 0, 0]} name="Target" animationDuration={500} />
                  </BarChart>
              </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-80">
              <h3 className="font-bold text-slate-900 mb-6">Patient Traffic Trend</h3>
              <ResponsiveContainer width="100%" height="85%">
                  <AreaChart data={currentData.data}>
                    <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} 
                        formatter={(value: any) => [`$${value.toLocaleString()}`, 'Revenue']}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" animationDuration={500} />
                  </AreaChart>
              </ResponsiveContainer>
          </div>
      </div>
    </div>
  );
};

export default AnalyticsView;