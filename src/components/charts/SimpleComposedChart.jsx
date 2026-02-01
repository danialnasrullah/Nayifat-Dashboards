import React from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CHART_COLORS, formatNumber } from '../../data/mockUtils';

const SimpleComposedChart = ({ data, barKeys, lineKeys, colors = CHART_COLORS }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid stroke="#f5f5f5" vertical={false} />
                <XAxis
                    dataKey="name"
                    scale="band"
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
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                    formatter={(value) => formatNumber(value)}
                />
                <Legend wrapperStyle={{ paddingTop: '10px' }} />

                {barKeys.map((key, index) => (
                    <Bar
                        key={key}
                        dataKey={key}
                        barSize={20}
                        fill={colors[index % colors.length]}
                        radius={[4, 4, 0, 0]}
                    />
                ))}

                {lineKeys.map((key, index) => (
                    <Line
                        key={key}
                        type="monotone"
                        dataKey={key}
                        stroke={colors[(barKeys.length + index) % colors.length]}
                        strokeWidth={3}
                        dot={{ r: 4 }}
                    />
                ))}
            </ComposedChart>
        </ResponsiveContainer>
    );
};

export default SimpleComposedChart;
