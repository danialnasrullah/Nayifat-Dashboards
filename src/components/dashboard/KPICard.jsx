import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const KPICard = ({ title, value, change, trend, source, isNegative = false, isRisk = false }) => {
    // Determine color based on trend and metric type (positive vs risk)
    // Standard: Up is Good (Green), Down is Bad (Red)
    // Risk/Cost: Up is Bad (Red), Down is Good (Green)

    let changeColor = 'text-slate-500';
    let Icon = Minus;

    if (trend === 'up') {
        Icon = ArrowUpRight;
        changeColor = isNegative || isRisk ? 'text-red-600' : 'text-emerald-600';
    } else if (trend === 'down') {
        Icon = ArrowDownRight;
        changeColor = isNegative || isRisk ? 'text-emerald-600' : 'text-red-600';
    }

    return (
        <div className="card hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-medium text-slate-500">{title}</h3>
                {source && <span className="text-[10px] text-slate-400 border border-slate-100 px-1.5 py-0.5 rounded uppercase tracking-wider">{source}</span>}
            </div>

            <div className="flex items-baseline gap-2 mb-1">
                <span className="text-2xl font-bold text-slate-900">{value}</span>
            </div>

            <div className={`flex items-center text-xs font-medium ${changeColor}`}>
                <Icon className="w-3 h-3 mr-1" />
                <span>{change}</span>
                <span className="text-slate-400 ml-1 font-normal">vs last month</span>
            </div>
        </div>
    );
};

export default KPICard;
