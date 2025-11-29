"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', value: 2400 },
    { name: 'Feb', value: 1398 },
    { name: 'Mar', value: 9800 },
    { name: 'Apr', value: 3908 },
    { name: 'May', value: 4800 },
    { name: 'Jun', value: 3800 },
    { name: 'Jul', value: 4300 },
];

export default function AnalyticsChart() {
    return (
        <div className="bg-card border border-border rounded-2xl p-6 h-[400px]">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Revenue Analytics</h3>
                <select className="bg-background border border-border text-sm text-muted rounded-lg px-3 py-1 outline-none focus:border-primary">
                    <option>This Year</option>
                    <option>Last Year</option>
                </select>
            </div>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#7f5af0" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#7f5af0" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#2b2c37" vertical={false} />
                        <XAxis dataKey="name" stroke="#94a1b2" tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a1b2" tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#16161e', borderColor: '#2b2c37', borderRadius: '8px', color: '#fff' }}
                            itemStyle={{ color: '#7f5af0' }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#7f5af0" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}
