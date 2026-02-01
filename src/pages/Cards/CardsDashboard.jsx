import React, { useState } from 'react';
import TabNavigation from '../../components/dashboard/TabNavigation';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleLineChart from '../../components/charts/SimpleLineChart';
import SimplePieChart from '../../components/charts/SimplePieChart';
import { cardsSpendData, cardsRiskData } from '../../data/cards';

const CardsDashboard = () => {
    const [activeTab, setActiveTab] = useState('spend');

    const tabs = [
        { id: 'spend', label: 'Spend & Usage' },
        { id: 'risk', label: 'Billing & Risk' },
    ];

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Credit Card Performance</h1>
            <p className="text-slate-500 mb-6">Spend volume, usage analytics, and portfolio risk profile.</p>

            <FilterBar />
            <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

            {activeTab === 'spend' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {cardsSpendData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} />
                        ))}
                    </div>
                    <div className="h-[400px]">
                        <ChartCard title="Spend Volume by Category" subtitle="Monthly trend of card usage">
                            <SimpleLineChart
                                data={cardsSpendData.spendTrend}
                                dataKeys={['Retail', 'Travel', 'Online']}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}

            {activeTab === 'risk' && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {cardsRiskData.kpis.map((kpi, index) => (
                            <KPICard key={index} {...kpi} isRisk={true} />
                        ))}
                    </div>
                    <div className="h-[400px] w-full lg:w-1/2">
                        <ChartCard title="Balance Distribution" subtitle="Portfolio by revolver status">
                            <SimplePieChart
                                data={cardsRiskData.balanceDistribution}
                            />
                        </ChartCard>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CardsDashboard;
