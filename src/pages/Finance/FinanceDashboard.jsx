import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import SimpleComposedChart from '../../components/charts/SimpleComposedChart';
import { financePLData, budgetData } from '../../data/finance';

const FinanceDashboard = () => {
    const [activeTab, setActiveTab] = useState('pnl');

    const tabs = [
        { id: 'pnl', label: 'P&L & Cost' },
        { id: 'budget', label: 'Budget & Control' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Finance & Profitability</h1>
            <p className="text-slate-500 mb-6">Financial performance, cost management, and budget tracking.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === 'pnl' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {financePLData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Revenue vs Cost Trend" subtitle="Net Income evolution">
                            <SimpleComposedChart
                                data={financePLData.pnlTrend}
                                barKeys={['Revenue', 'Cost']}
                                lineKeys={['Net Income']}
                                colors={['#cbd5e1', '#94a3b8', '#3b82f6']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {activeTab === 'budget' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {budgetData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Budget Variance Analysis" subtitle="Actual vs Budget by Cost Center">
                            <SimpleBarChart
                                data={budgetData.budgetVariance}
                                dataKeys={['budget', 'actual']}
                                colors={['#cbd5e1', '#3b82f6']}
                                xAxisKey="category"
                            />
                        </ChartCard>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FinanceDashboard;
