import React from 'react';

const RiskHeatmap = ({ data }) => {
    // Expects data array: [{ sector: 'Retail', rating: 'High', value: 80 }, ...]

    // Matrix definitions
    const yAxis = ['High', 'Med', 'Low']; // Risk Rating
    const xAxis = [...new Set(data.map(d => d.sector))]; // Sectors

    const getValue = (sector, rating) => {
        const item = data.find(d => d.sector === sector && d.rating === rating);
        return item ? item.value : 0;
    };

    const getColor = (value) => {
        if (value > 75) return 'bg-red-500';
        if (value > 50) return 'bg-orange-400';
        if (value > 25) return 'bg-yellow-300';
        return 'bg-emerald-400';
    };

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-4">
            <div className="grid grid-cols-[auto_repeat(3,1fr)] gap-2 w-full max-w-lg">
                {/* Header Row */}
                <div className="h-8"></div>
                {xAxis.map(sector => (
                    <div key={sector} className="flex items-center justify-center text-xs font-semibold text-slate-500">
                        {sector}
                    </div>
                ))}

                {/* Rows */}
                {yAxis.map(rating => (
                    <React.Fragment key={rating}>
                        <div className="h-16 flex items-center justify-end pr-3 text-xs font-semibold text-slate-500">
                            {rating} Risk
                        </div>
                        {xAxis.map(sector => {
                            const val = getValue(sector, rating);
                            return (
                                <div
                                    key={`${sector}-${rating}`}
                                    className={`h-16 rounded-md flex items-center justify-center text-white font-bold text-sm shadow-sm transition-transform hover:scale-105 cursor-pointer ${getColor(val)}`}
                                    title={`${sector} - ${rating}: ${val}`}
                                >
                                    {val > 0 ? val : '-'}
                                </div>
                            );
                        })}
                    </React.Fragment>
                ))}
            </div>
            <div className="mt-4 text-xs text-slate-400">
                * Heatmap density based on risk exposure
            </div>
        </div>
    );
};

export default RiskHeatmap;
