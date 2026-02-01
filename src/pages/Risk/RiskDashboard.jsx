import React, { useState, useMemo } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import useCSVData from '../../hooks/useCSVData';
import { autoTypeNumbers } from '../../utils/csvHelpers';
import { vintageData, ewsData } from '../../data/risk'; // Keep static for Vintage/EWS for now

// Placeholder KPI loader 
const defaultKPIs = [
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat', isRisk: true },
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat', isRisk: true },
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat', isRisk: true },
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat', isRisk: true },
];

const RiskDashboard = () => {
    const [activeTab, setActiveTab] = useState('delinquency');

    // Fetch CSV Data
    const { data: bucketTrendData } = useCSVData('/data/risk/delinquency_trend.csv', autoTypeNumbers);

    // Mock KPIs
    const kpis = defaultKPIs;

    const tabs = [
        { id: 'delinquency', label: 'Delinquency Overview' },
        { id: 'vintage', label: 'Vintage Analysis' },
        { id: 'ews', label: 'Early Warning System' },
    ];

    // Transform Vintage Data: Pivot for Recharts (X-Axis: MOB, Lines: Cohorts)
    const vintageChartData = useMemo(() => {
        // Determine max MOB length
        const maxMob = Math.max(...vintageData.vintageCurves.map(c => c.data.length));
        const data = [];

        for (let i = 0; i < maxMob; i++) {
            const point = { name: `MOB ${i}` };
            vintageData.vintageCurves.forEach(cohort => {
                if (cohort.data[i] !== undefined && cohort.data[i] !== null) {
                    point[cohort.month] = cohort.data[i];
                }
            });
            data.push(point);
        }
        return data;
    }, []);

    const vintageKeys = vintageData.vintageCurves.map(c => c.month);

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Risk & Delinquency Control</h1>
            <p className="text-slate-500 mb-6">Monitoring portfolio quality, vintage performance, and early warnings.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {/* --- Page 1: Delinquency Overview --- */}
            {activeTab === 'delinquency' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} isRisk={true} />
                        ))}
                    </div>

                    <div className="h-[400px]">
                        <ChartCard title="Bucket Movement Trend" subtitle="Flow of delinquent accounts over time">
                            <SimpleLineChart
                                data={bucketTrendData}
                                dataKeys={['30-59 DPD', '60-89 DPD', '90+ DPD']}
                                colors={['#f59e0b', '#f97316', '#ef4444']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {/* --- Page 2: Vintage Analysis --- */}
            {activeTab === 'vintage' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {vintageData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} isRisk={true} />
                        ))}
                    </div>

                    <div className="h-[450px]">
                        <ChartCard title="Cumulative Vintage Loss Curves" subtitle="Loss rate by Months on Book (MOB)">
                            <SimpleLineChart
                                data={vintageChartData}
                                dataKeys={vintageKeys}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {/* --- Page 3: EWS --- */}
            {activeTab === 'ews' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="card">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4">Active Triggers</h3>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500 uppercase font-medium">
                                    <tr>
                                        <th className="px-4 py-3">Account</th>
                                        <th className="px-4 py-3">Alert Type</th>
                                        <th className="px-4 py-3">Severity</th>
                                        <th className="px-4 py-3">Date</th>
                                        <th className="px-4 py-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {ewsData.triggers.map((trigger, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-4 py-3 font-medium text-slate-900">{trigger.account}</td>
                                            <td className="px-4 py-3">{trigger.alert}</td>
                                            <td className="px-4 py-3">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium 
                                        ${trigger.severity === 'High' ? 'bg-red-100 text-red-700' :
                                                        trigger.severity === 'Medium' ? 'bg-amber-100 text-amber-700' :
                                                            'bg-blue-100 text-blue-700'}`}>
                                                    {trigger.severity}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3 text-slate-500">{trigger.date}</td>
                                            <td className="px-4 py-3">
                                                <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">Investigate</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RiskDashboard;
