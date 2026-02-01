import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimplePieChart from '../../components/charts/SimplePieChart';
import { crowdfundingCampaignData, crowdfundingRiskData } from '../../data/crowdfunding';

const CrowdfundingDashboard = () => {
    const [activeTab, setActiveTab] = useState('campaigns');

    const tabs = [
        { id: 'campaigns', label: 'Campaign Performance' },
        { id: 'returns', label: 'Returns & Risk' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Crowdfunding Platform</h1>
            <p className="text-slate-500 mb-6">Campaign success metrics, funding volumes, and investor returns.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === 'campaigns' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {crowdfundingCampaignData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Funding Volume Trend" subtitle="Capital raised per month">
                            <SimpleLineChart
                                data={crowdfundingCampaignData.fundingTrend}
                                dataKeys={['Equity', 'Debt']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {activeTab === 'returns' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {crowdfundingRiskData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} isRisk={true} />
                        ))}
                    </div>
                    <div className="h-[400px] w-full lg:w-1/2">
                        <ChartCard title="Investor Mix" subtitle="Composition by investor type">
                            <SimplePieChart
                                data={crowdfundingRiskData.investorMix}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CrowdfundingDashboard;
