import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CHART_COLORS, formatNumber } from '../../data/mockUtils';

const SimpleAreaChart = ({ data, dataKeys, colors = CHART_COLORS, yAxisDomain = [0, 'auto'] }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                    {dataKeys.map((key, index) => {
                        const gradientId = `gradient-${key.replace(/\s+/g, '')}`;
                        return (
                            <linearGradient key={gradientId} id={gradientId} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={colors[index % colors.length]} stopOpacity={0.6} />
                                <stop offset="95%" stopColor={colors[index % colors.length]} stopOpacity={0} />
                            </linearGradient>
                        );
                    })}
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    dy={10}
                />
                <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    tickFormatter={(value) => formatNumber(value)}
                    domain={yAxisDomain}
                />
                <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                    formatter={(value) => formatNumber(value)}
                />
                <Legend wrapperStyle={{ paddingTop: '10px' }} iconType="circle" />
                {dataKeys.map((key, index) => (
                    <Area
                        key={key}
                        type="monotone"
                        dataKey={key}
                        stroke={colors[index % colors.length]}
                        fillOpacity={1}
                        fill={`url(#gradient-${key.replace(/\s+/g, '')})`}
                        strokeWidth={2}
                    />
                ))}
            </AreaChart>
        </ResponsiveContainer>
    );
};

export default SimpleAreaChart;
