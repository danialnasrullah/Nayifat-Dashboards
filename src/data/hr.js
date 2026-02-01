import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Workforce Overview ---
export const hrWorkforceData = {
    kpis: [
        { title: 'Total Headcount', value: '1,240', change: '+50', trend: 'up', source: 'HRIS' },
        { title: 'Attrition Rate', value: '12%', change: '-2%', trend: 'down', isNegative: true, source: 'HRIS' },
        { title: 'Open Positions', value: '45', change: '+10', trend: 'up', source: 'Recruit Sys' },
        { title: 'Diversity Ratio', value: '42%', change: '+1%', trend: 'up', source: 'HRIS' },
    ],
    headcountTrend: months.map((m, i) => ({
        name: m,
        'Permanent': generateTrend(1100, 12)[i],
        'Contract': generateTrend(140, 12)[i],
    })),
};

// --- Page 2: Productivity ---
export const hrProductivityData = {
    kpis: [
        { title: 'Rev per Employee', value: '$685K', change: '+5%', trend: 'up', source: 'Finance/HR' },
        { title: 'Avg Tenure', value: '4.2 Yrs', change: '+0.1', trend: 'up', source: 'HRIS' },
    ],
    productivityScore: [
        { dept: 'Sales', score: 92 },
        { dept: 'Tech', score: 88 },
        { dept: 'Ops', score: 85 },
        { dept: 'HR', score: 90 },
    ]
};
