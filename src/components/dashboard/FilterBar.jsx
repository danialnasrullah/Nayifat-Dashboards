import React from 'react';
import { Calendar, Filter } from 'lucide-react';

const FilterBar = () => {
    return (
        <div className="flex flex-wrap items-center gap-4 mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-sm text-slate-600 hover:border-slate-300 cursor-pointer transition-colors">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="font-medium">Period:</span>
                <span className="text-slate-900">Last 12 Months (2025-2026)</span>
            </div>

            <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-sm text-slate-600 hover:border-slate-300 cursor-pointer transition-colors">
                <Filter className="w-4 h-4 text-slate-400" />
                <span className="font-medium">Business Line:</span>
                <span className="text-slate-900">All Lines</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded text-sm text-slate-600 hover:border-slate-300 cursor-pointer transition-colors">
                <Filter className="w-4 h-4 text-slate-400" />
                <span className="font-medium">Product:</span>
                <span className="text-slate-900">All Products</span>
            </div>
        </div>
    );
};

export default FilterBar;
