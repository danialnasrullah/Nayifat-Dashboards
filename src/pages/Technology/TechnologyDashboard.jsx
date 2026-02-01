import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimplePieChart from '../../components/charts/SimplePieChart';
import SimpleAreaChart from '../../components/charts/SimpleAreaChart';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import { techHealthData, techGovernanceData } from '../../data/tech';

const TechnologyDashboard = () => {
    const [activeTab, setActiveTab] = useState('health');

    const tabs = [
        { id: 'health', label: 'Platform Health' },
        { id: 'governance', label: 'Usage & Governance' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Technology & Data Health</h1>
            <p className="text-slate-500 mb-6">System uptime, incident tracking, and data governance.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === 'health' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {techHealthData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} isRisk={true} /> // Tech incidents = bad
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="System Availability (Uptime)" subtitle="Core Banking vs Channels">
                            <SimpleAreaChart
                                data={techHealthData.uptimeTrend}
                                dataKeys={['Core', 'Channels']}
                                colors={['#10b981', '#3b82f6']}
                                yAxisDomain={[98, 100.5]}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {activeTab === 'governance' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {techGovernanceData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="h-[400px]">
                            <ChartCard title="IT Infrastructure Cost" subtitle="Cloud migration financial impact">
                                <SimpleBarChart
                                    data={techGovernanceData.costTrend}
                                    dataKeys={['On-Prem Cost', 'Cloud Cost']}
                                    stacked={true}
                                    colors={['#64748b', '#0ea5e9']}
                                />
                            </ChartCard>
                        </div>
                        <div className="h-[400px]">
                            <ChartCard title="API Traffic Volume" subtitle="Integration activity (Calls per month)">
                                <SimpleAreaChart
                                    data={techGovernanceData.apiVolume}
                                    dataKeys={['Internal', 'External']}
                                    colors={['#8b5cf6', '#f59e0b']}
                                />
                            </ChartCard>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TechnologyDashboard;
