import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Delinquency Overview ---
export const delinquencyData = {
    kpis: [
        { title: '30+ DPD Ratio', value: '4.2%', change: '+0.1%', trend: 'up', isNegative: true, source: 'Risk Engine' },
        { title: '90+ DPD (NPL)', value: '1.8%', change: '0%', trend: 'flat', isNegative: true, source: 'Risk Engine' },
        { title: 'Roll Rate (30->60)', value: '15%', change: '-2%', trend: 'down', isNegative: false, source: 'Flow Model' },
        { title: 'Vintage Loss (Q4)', value: '2.1%', change: '+0.3%', trend: 'up', isNegative: true, source: 'Vintage Model' },
    ],
    bucketTrend: months.map((m, i) => ({
        name: m,
        'Current': 92 + Math.random(),
        '1-29 DPD': 4 + Math.random(),
        '30-59 DPD': 2 + Math.random(),
        '60-89 DPD': 1 + Math.random(),
        '90+ DPD': 1 + Math.random() * 0.5,
    })),
};

// --- Page 2: Vintage Analysis ---
export const vintageData = {
    kpis: [
        { title: 'First Pay Default', value: '0.8%', change: '-0.1%', trend: 'down', source: 'Risk Engine' },
        { title: 'MOB 6 Risk', value: '3.5%', change: '+0.2%', trend: 'up', source: 'Risk Engine' },
    ],
    // Simplified Vintage Triangle Representation
    vintageCurves: [
        { month: 'Q1 2024', data: [0.2, 0.5, 0.9, 1.4, 1.8, 2.1] },
        { month: 'Q2 2024', data: [0.3, 0.6, 1.1, 1.6, 1.9, null] },
        { month: 'Q3 2024', data: [0.2, 0.4, 0.8, 1.2, null, null] },
        { month: 'Q4 2024', data: [0.3, 0.7, 1.2, null, null, null] },
    ]
};

// --- Page 3: Early Warning ---
export const ewsData = {
    triggers: [
        { account: 'ACC-99283', alert: 'Sudden utilization spike (+40%)', severity: 'High', date: '2025-05-12' },
        { account: 'ACC-11029', alert: 'Missed salary credit', severity: 'Medium', date: '2025-05-11' },
        { account: 'ACC-88210', alert: 'Bureau score drop (-50)', severity: 'High', date: '2025-05-10' },
        { account: 'ACC-33211', alert: 'High frequency transactions', severity: 'Low', date: '2025-05-09' },
    ]
};
