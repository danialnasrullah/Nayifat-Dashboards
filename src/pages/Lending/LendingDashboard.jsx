import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import SimpleAreaChart from '../../components/charts/SimpleAreaChart';
import SimpleFunnelChart from '../../components/charts/SimpleFunnelChart';
import useCSVData from '../../hooks/useCSVData';
import { autoTypeNumbers } from '../../utils/csvHelpers';

// Placeholder KPI loader for demonstration (since we didn't create all KPI CSVs)
// In a real app, we would have specific CSVs for each tab's KPIs
const defaultKPIs = [
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat' },
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat' },
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat' },
    { title: 'Metric', value: 'Loading...', change: '0%', trend: 'flat' },
];

const LendingDashboard = () => {
    const [activeTab, setActiveTab] = useState('origination');

    // Fetch CSV Data
    const { data: disbursementData } = useCSVData('/data/lending/disbursement_trend.csv', autoTypeNumbers);
    const { data: funnelData } = useCSVData('/data/lending/funnel.csv', autoTypeNumbers);
    const { data: yieldData } = useCSVData('/data/lending/yield_trend.csv', autoTypeNumbers);
    const { data: cacData } = useCSVData('/data/lending/cac_trend.csv', autoTypeNumbers);

    // Mock KPIs for now to prevent crash, since we only migrated charts
    const kpis = defaultKPIs;

    const tabs = [
        { id: 'origination', label: 'Origination Performance' },
        { id: 'pricing', label: 'Pricing & Yield' },
        { id: 'unit_economics', label: 'Unit Economics' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Lending Business Performance</h1>
            <p className="text-slate-500 mb-6">Operational tracking of loan origination, pricing strategy, and profitability.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {/* --- Page 1: Origination --- */}
            {activeTab === 'origination' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="h-[400px]">
                            <ChartCard title="Disbursement Trends" subtitle="Monthly volume by product">
                                <SimpleAreaChart
                                    data={disbursementData}
                                    dataKeys={['Personal Loans', 'SME Loans']}
                                    colors={['#0ea5e9', '#6366f1']}
                                />
                            </ChartCard>
                        </div>
                        <div className="h-[400px]">
                            <ChartCard title="Origination Funnel" subtitle="Conversion through stages">
                                <SimpleFunnelChart
                                    data={funnelData}
                                    dataKey="value"
                                    nameKey="stage"
                                    colors={['#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6']}
                                />
                            </ChartCard>
                        </div>
                    </div>
                </div>
            )}

            {/* --- Page 2: Pricing --- */}
            {activeTab === 'pricing' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>

                    <div className="h-[400px]">
                        <ChartCard title="Yield vs Cost of Funds" subtitle="Net Interest Margin analysis">
                            <SimpleLineChart
                                data={yieldData}
                                dataKeys={['Portfolio Yield', 'Cost of Funds']}
                                colors={['#10b981', '#f43f5e']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {/* --- Page 3: Unit Economics --- */}
            {activeTab === 'unit_economics' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>

                    <div className="h-[400px]">
                        <ChartCard title="CAC Evolution by Channel" subtitle="Cost of Acquisition Trends">
                            <SimpleLineChart
                                data={cacData}
                                dataKeys={['Digital Channel', 'Direct Sales', 'Branch']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LendingDashboard;
