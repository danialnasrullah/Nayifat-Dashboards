import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CHART_COLORS, formatNumber } from '../../data/mockUtils';

const SimpleBarChart = ({ data, dataKeys, colors = CHART_COLORS, stacked = false, ...props }) => {
    const { xAxisKey } = props; // Extract xAxisKey from props
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis
                    dataKey={xAxisKey || "name"}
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
                />
                <Tooltip
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                    formatter={(value) => formatNumber(value)}
                />
                <Legend wrapperStyle={{ paddingTop: '10px' }} iconType="circle" />
                {dataKeys.map((key, index) => (
                    <Bar
                        key={key}
                        dataKey={key}
                        stackId={stacked ? 'a' : undefined}
                        fill={colors[index % colors.length]}
                        radius={stacked ? [0, 0, 0, 0] : [4, 4, 0, 0]}
                        maxBarSize={50}
                    />
                ))}
            </BarChart>
        </ResponsiveContainer>
    );
};

export default SimpleBarChart;
