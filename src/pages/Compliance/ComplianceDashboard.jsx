import React from 'react';
import FilterBar from '../../components/dashboard/FilterBar';
import KPICard from '../../components/dashboard/KPICard';
import ChartCard from '../../components/dashboard/ChartCard';
import SimpleBarChart from '../../components/charts/SimpleBarChart';
import { complianceData } from '../../data/compliance';

const ComplianceDashboard = () => {
    // Only 1 page effectively, so no tab nav needed or keeping it simple
    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Compliance & Audit</h1>
            <p className="text-slate-500 mb-6">Regulatory adherence, audit findings, and risk controls.</p>

            <FilterBar />

            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {complianceData.kpis.map((kpi, index) => (
                        <KPICard key={index} {...kpi} isRisk={true} /> // Compliance bad = risk
                    ))}
                </div>
                <div className="h-[400px]">
                    <ChartCard title="Open Audit Issues Trend" subtitle="Issues by Risk Level">
                        <SimpleBarChart
                            data={complianceData.auditIssueTrend}
                            dataKeys={['High Risk', 'Medium Risk', 'Low Risk']}
                            stacked={true}
                            colors={['#ef4444', '#f59e0b', '#3b82f6']}
                        />
                    </ChartCard>
                </div>
            </div>
        </div>
    );
};

export default ComplianceDashboard;
