import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimplePieChart from '../../components/charts/SimplePieChart';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import RiskHeatmap from '../../components/charts/RiskHeatmap';
import useCSVData from '../../hooks/useCSVData';
import { autoTypeNumbers } from '../../utils/csvHelpers';
import { CHART_COLORS } from '../../data/mockUtils';
import { riskWarningData } from '../../data/executive'; // Keep static for heatmap currently

const ExecutiveDashboard = () => {
    const [activeTab, setActiveTab] = useState('snapshot');

    // Fetch CSV Data
    const { data: kpiData } = useCSVData('/data/executive/kpis.csv');
    const { data: revenueData } = useCSVData('/data/executive/revenue_trend.csv', autoTypeNumbers);
    const { data: portfolioData } = useCSVData('/data/executive/portfolio.csv', autoTypeNumbers);
    const { data: growthData } = useCSVData('/data/executive/growth_trends.csv', autoTypeNumbers);
    const { data: regionalData } = useCSVData('/data/executive/regional_split.csv', autoTypeNumbers);
    const { data: delinquencyData } = useCSVData('/data/executive/delinquency_trend.csv', autoTypeNumbers);

    const tabs = [
        { id: 'snapshot', label: 'Group Snapshot' },
        { id: 'business_mix', label: 'Business Mix & Growth' },
        { id: 'risk_warning', label: 'Risk Early Warning' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Executive Management Dashboard</h1>
            <p className="text-slate-500 mb-8">Strategic overview of group performance, growth, and risk indicators.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {/* --- Page 1: Group Snapshot --- */}
            {activeTab === 'snapshot' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                        {kpiData && kpiData.slice(0, 5).map((kpi, index) => (
                            <KPICard key={index} {...kpi} isRisk={kpi.isRisk === 'true'} isNegative={kpi.isNegative === 'true'} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 h-[400px]">
                            <ChartCard title="Revenue & Expense Trend" subtitle="Monthly performance (Last 12 Months)">
                                <SimpleLineChart data={revenueData} dataKeys={['Revenue', 'Expenses']} />
                            </ChartCard>
                        </div>
                        <div className="h-[400px]">
                            <ChartCard title="Portfolio Composition" subtitle="Current exposure by business line">
                                <SimplePieChart data={portfolioData} />
                            </ChartCard>
                        </div>
                    </div>
                </div>
            )}

            {/* --- Page 2: Business Mix --- */}
            {activeTab === 'business_mix' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* Re-using fake kpis for now or filtering if we had a big kpi csv */}
                        {/* For demo, we might want to create a separate CSV for this page's KPIs or reuse */}
                        {kpiData && kpiData.slice(0, 4).map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="h-[400px]">
                            <ChartCard title="Growth Trends YoY" subtitle="Product line growth trajectory">
                                <SimpleLineChart data={growthData} dataKeys={['PF', 'SME', 'Cards']} />
                            </ChartCard>
                        </div>
                        <div className="h-[400px]">
                            <ChartCard title="Regional Distribution" subtitle="Volume by region">
                                <SimpleBarChart data={regionalData} dataKeys={['value']} colors={['#3b82f6']} />
                            </ChartCard>
                        </div>
                    </div>
                </div>
            )}

            {/* --- Page 3: Risk Warning --- */}
            {activeTab === 'risk_warning' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {kpiData && kpiData.slice(0, 4).map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="h-[400px]">
                            <ChartCard title="Delinquency Trend" subtitle="30+/60+/90+ DPD Evolution">
                                <SimpleLineChart
                                    data={delinquencyData}
                                    dataKeys={['30-60 Days', '60-90 Days', '90+ Days']}
                                    colors={['#f59e0b', '#f97316', '#ef4444']}
                                />
                            </ChartCard>
                        </div>
                        <div className="h-[400px]">
                            <ChartCard title="Risk Concentration Heatmap" subtitle="Sector vs Risk Rating Exposure">
                                <RiskHeatmap data={riskWarningData.riskHeatmap} />
                            </ChartCard>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ExecutiveDashboard;
