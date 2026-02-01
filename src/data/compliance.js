import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Regulatory Metrics ---
export const complianceData = {
    kpis: [
        { title: 'Open Audit Issues', value: '12', change: '-4', trend: 'down', isNegative: true, source: 'Audit Sys' },
        { title: 'KYC Compliance', value: '99.8%', change: '0%', trend: 'flat', source: 'Core Banking' },
        { title: 'SARs Filed', value: '34', change: '+2', trend: 'up', source: 'AML Sys' },
        { title: 'Reg Reports On-Time', value: '100%', change: '0%', trend: 'flat', source: 'Reg Tech' },
    ],
    auditIssueTrend: months.map((m, i) => ({
        name: m,
        'High Risk': Math.round(Math.random() * 5),
        'Medium Risk': Math.round(Math.random() * 10),
        'Low Risk': Math.round(Math.random() * 15),
    })),
};
