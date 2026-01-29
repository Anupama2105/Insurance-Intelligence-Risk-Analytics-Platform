import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { ShieldAlert, TrendingUp, Users, Activity, ExternalLink, Zap, ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';
import Switch from './Switch';

const mockDailyData = [
    { time: '09:00', claims: 120, fraud: 5 },
    { time: '12:00', claims: 450, fraud: 18 },
    { time: '15:00', claims: 380, fraud: 12 },
    { time: '18:00', claims: 620, fraud: 25 },
    { time: '21:00', claims: 240, fraud: 8 },
    { time: '00:00', claims: 110, fraud: 3 },
];

const clusterData = [
    { name: 'Structural', value: 45, fill: '#0369a1' },
    { name: 'Omission', value: 25, fill: '#0891b2' },
    { name: 'Fabrication', value: 20, fill: '#0ea5e9' },
    { name: 'Internal', value: 10, fill: '#7dd3fc' },
];

const FraudDashboard = () => {
    const [isLive, setIsLive] = useState(true);

    return (
        <div className="space-y-16">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-10">
                <div className="max-w-2xl">
                    <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">Intelligence Monitor</h2>
                    <p className="text-slate-500 text-lg leading-relaxed font-medium">Real-time surveillance of global claim streams with automated heuristic flagging.</p>
                </div>
                <div className="flex bg-white p-2 rounded-[24px] border border-slate-200 shadow-sm self-center md:self-end">
                    <Switch checked={isLive} onChange={setIsLive} label="Live Stream" />
                </div>
            </header>

            {/* Global Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Neural Flagged', value: '142', trend: '+12.4%', up: true, icon: ShieldAlert, color: 'brand' },
                    { label: 'Premium at Risk', value: '$4.2M', trend: '-5.2%', up: false, icon: TrendingUp, color: 'rose' },
                    { label: 'System Uptime', value: '99.9%', trend: '+0.2%', up: true, icon: Activity, color: 'emerald' },
                    { label: 'Active Audits', value: '84', trend: 'Steady', up: true, icon: Users, color: 'indigo' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-8 rounded-[36px] border border-slate-100 shadow-xl shadow-slate-200/40 hover:-translate-y-1 transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-4 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 group-hover:bg-brand-600 group-hover:text-white transition-colors`}>
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${stat.up ? 'text-emerald-500' : 'text-rose-500'}`}>
                                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {stat.trend}
                            </div>
                        </div>
                        <p className="text-[11px] font-black text-slate-400 underline decoration-slate-100 underline-offset-8 uppercase tracking-widest mb-3">{stat.label}</p>
                        <h4 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h4>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
                <div className="xl:col-span-2 bg-white p-10 rounded-[44px] border border-slate-100 shadow-2xl shadow-slate-200/30">
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Claim Volume Analysis</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Daily Frequency Metrics</p>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600 transition-colors"><MoreHorizontal /></button>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockDailyData}>
                                <defs>
                                    <linearGradient id="colorMain" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="time" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={10} fontWeight="black" dy={10} />
                                <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={10} fontWeight="black" dx={-10} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', padding: '16px' }}
                                    itemStyle={{ fontWeight: 'black', fontSize: '13px', color: '#0f172a' }}
                                />
                                <Area type="monotone" dataKey="claims" stroke="#0284c7" strokeWidth={5} fillOpacity={1} fill="url(#colorMain)" animationDuration={2000} />
                                <Area type="monotone" dataKey="fraud" stroke="#f43f5e" strokeWidth={3} fillOpacity={0} animationDuration={3000} strokeDasharray="8 8" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-10 rounded-[44px] border border-slate-100 shadow-2xl shadow-slate-200/30 flex flex-col items-center">
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight text-center">Threat Distribution</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 mb-10 text-center">Tactical Category Weighting</p>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={clusterData}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                    animationBegin={500}
                                    animationDuration={1500}
                                >
                                    {clusterData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} strokeWidth={0} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="w-full mt-6 grid grid-cols-2 gap-4">
                        {clusterData.map((item, i) => (
                            <div key={i} className="flex flex-col gap-1 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">{item.name}</span>
                                </div>
                                <span className="text-sm font-black text-slate-900">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* High Priority TableSection */}
            <div className="bg-white rounded-[44px] border border-slate-100 shadow-2xl shadow-slate-200/40 overflow-hidden">
                <div className="px-10 py-8 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/30">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">Tactical Investigation Queue</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Top priority anomalies awaiting validation</p>
                    </div>
                    <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-brand-600 transition-all shadow-xl shadow-brand-100">
                        Access Full Registry <Zap size={14} fill="currentColor" />
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
                                <th className="px-10 py-6">Incident Reference</th>
                                <th className="px-10 py-6">Policy Struct</th>
                                <th className="px-10 py-6">Valuation</th>
                                <th className="px-10 py-6">Neural Score</th>
                                <th className="px-10 py-6 text-right">Operation</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {[
                                { id: 'CLM_9025', policy: 'GOLD_882', value: '$42,500', score: 92, tagColor: 'rose' },
                                { id: 'CLM_8812', policy: 'SILV_102', value: '$12,200', score: 78, tagColor: 'amber' },
                                { id: 'CLM_9104', policy: 'PLAT_334', value: '$65,000', score: 98, tagColor: 'rose' },
                                { id: 'CLM_7701', policy: 'BRNZ_042', value: '$5,400', score: 84, tagColor: 'amber' },
                            ].map((row, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-10 py-8">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-slate-900 group-hover:text-brand-600 transition-colors tracking-tight">{row.id}</span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase mt-1">Flagged 12m ago</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8">
                                        <span className="text-[11px] font-black text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200">{row.policy}</span>
                                    </td>
                                    <td className="px-10 py-8">
                                        <span className="text-sm font-black text-slate-900">{row.value}</span>
                                    </td>
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-4">
                                            <div className="flex-1 h-2 bg-slate-100 rounded-full min-w-[140px] overflow-hidden">
                                                <div className={`h-full rounded-full bg-${row.tagColor}-500`} style={{ width: `${row.score}%` }} />
                                            </div>
                                            <span className={`text-xs font-black text-${row.tagColor}-600`}>{row.score}%</span>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8 text-right">
                                        <button className="text-slate-400 hover:text-slate-900 transition-colors p-2 rounded-xl">
                                            <ExternalLink size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FraudDashboard;
