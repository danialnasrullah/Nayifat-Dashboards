import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import { collectionsEffectivenessData, recoveryData } from '../../data/collections';

const CollectionsDashboard = () => {
    const [activeTab, setActiveTab] = useState('effectiveness');

    const tabs = [
        { id: 'effectiveness', label: 'Collections Effectiveness' },
        { id: 'recovery', label: 'Recovery Performance' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Collections & Recovery</h1>
            <p className="text-slate-500 mb-6">Tracking collection efficiency, bucket resolution, and agency performance.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === 'effectiveness' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {collectionsEffectivenessData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Bucket Resolution Trends" subtitle="Accounts moving through collection stages">
                            <SimpleLineChart
                                data={collectionsEffectivenessData.bucketResolution}
                                dataKeys={['Cured', 'Stabilized', 'Rolled Forward']}
                                colors={['#10b981', '#f59e0b', '#ef4444']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {activeTab === 'recovery' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {recoveryData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Agency Performance vs Target" subtitle="Recovery Amount by Agency">
                            <SimpleBarChart
                                data={recoveryData.agencyPerformance}
                                dataKeys={['recovered', 'target']}
                                colors={['#0ea5e9', '#cbd5e1']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CollectionsDashboard;
