import React from 'react';
import { FunnelChart, Funnel, LabelList, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CHART_COLORS, formatNumber } from '../../data/mockUtils';

const SimpleFunnelChart = ({ data, dataKey = 'value', nameKey = 'stage', colors = CHART_COLORS }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <FunnelChart>
                <Tooltip
                    formatter={(value) => formatNumber(value)}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '6px' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                />
                <Funnel
                    dataKey={dataKey}
                    data={data}
                    isAnimationActive
                >
                    <LabelList position="center" fill="#fff" stroke="none" dataKey={nameKey} className="text-xs font-bold drop-shadow-md" />
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                </Funnel>
            </FunnelChart>
        </ResponsiveContainer>
    );
};

export default SimpleFunnelChart;
