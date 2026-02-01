import { getLast12Months, generateTrend } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Effectiveness ---
export const collectionsEffectivenessData = {
    kpis: [
        { title: 'Collection Efficiency', value: '94%', change: '+1%', trend: 'up', source: 'Collections Sys' },
        { title: 'PTP Success Rate', value: '65%', change: '-2%', trend: 'down', source: 'Collections Sys' },
        { title: 'Kept Promise Ratio', value: '55%', change: '0%', trend: 'flat', source: 'Collections Sys' },
        { title: 'Direct Cost / Collected', value: '4.5%', change: '+0.1%', trend: 'up', source: 'Finance GL' },
    ],
    bucketResolution: months.map((m, i) => ({
        name: m,
        'Cured': generateTrend(500, 12)[i],
        'Stabilized': generateTrend(200, 12)[i],
        'Rolled Forward': generateTrend(100, 12)[i],
    })),
};

// --- Page 2: Recovery Performance ---
export const recoveryData = {
    kpis: [
        { title: 'Total Recovered (WO)', value: '$2.5M', change: '+15%', trend: 'up', source: 'Recovery DB' },
        { title: 'Legal Recovery', value: '$1.1M', change: '+5%', trend: 'up', source: 'Legal Sys' },
        { title: 'Agency Recovery', value: '$1.4M', change: '+22%', trend: 'up', source: 'Agency Portal' },
    ],
    agencyPerformance: [
        { name: 'Agency A', recovered: 450000, target: 400000 },
        { name: 'Agency B', recovered: 320000, target: 350000 },
        { name: 'Agency C', recovered: 600000, target: 550000 },
    ]
};
