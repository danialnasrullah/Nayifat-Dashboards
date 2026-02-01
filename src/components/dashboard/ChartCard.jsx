import React from 'react';
import { Info } from 'lucide-react';

const ChartCard = ({ title, subtitle, children }) => {
    return (
        <div className="card flex flex-col h-full bg-white">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-base font-semibold text-slate-800">{title}</h3>
                    {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
                </div>
                <button className="text-slate-300 hover:text-slate-500 transition-colors">
                    <Info className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 w-full min-h-[300px]">
                {children}
            </div>
        </div>
    );
};

export default ChartCard;
