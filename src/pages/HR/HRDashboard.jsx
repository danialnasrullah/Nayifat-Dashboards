import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import SimpleRadarChart from '../../components/charts/SimpleRadarChart';
import { hrWorkforceData, hrProductivityData } from '../../data/hr';

const HRDashboard = () => {
    const [activeTab, setActiveTab] = useState('workforce');

    const tabs = [
        { id: 'workforce', label: 'Workforce Overview' },
        { id: 'productivity', label: 'Productivity' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">HR & Workforce</h1>
            <p className="text-slate-500 mb-6">Talent metrics, attrition tracking, and productivity analysis.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === 'workforce' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {hrWorkforceData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Headcount Evolution" subtitle="Permanent vs Contract staff">
                            <SimpleLineChart
                                data={hrWorkforceData.headcountTrend}
                                dataKeys={['Permanent', 'Contract']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {activeTab === 'productivity' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {hrProductivityData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Department Productivity Method" subtitle="Internal efficiency benchmark">
                            <SimpleRadarChart
                                data={hrProductivityData.productivityScore}
                                dataKey="score"
                                angleKey="dept"
                            />
                        </ChartCard>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HRDashboard;
