import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Origination Performance ---
export const originationData = {
    kpis: [
        { title: 'Total Disbursements', value: '$145M', change: '+5%', trend: 'up', source: 'Loan Origination Sys' },
        { title: 'Application Vol', value: '12,450', change: '+12%', trend: 'up', source: 'Web/Mobile' },
        { title: 'Approval Rate', value: '68%', change: '-2%', trend: 'down', source: 'Decision Engine' },
        { title: 'Avg Ticket Size', value: '$18,500', change: '+1.5%', trend: 'up', source: 'Lending Core' },
    ],
    disbursementTrend: months.map((m, i) => ({
        name: m,
        'Personal Loans': generateTrend(8000000, 12)[i],
        'SME Loans': generateTrend(4500000, 12, 0.1)[i],
    })),
    funnelMetrics: [
        { stage: 'Applications', value: 12450 },
        { stage: 'Screening Passed', value: 9800 },
        { stage: 'Credit Approved', value: 6500 },
        { stage: 'Disbursed', value: 5800 },
    ]
};

// --- Page 2: Pricing & Yield ---
export const pricingData = {
    kpis: [
        { title: 'Portfolio Yield', value: '14.2%', change: '+0.1%', trend: 'up', source: 'Finance GL' },
        { title: 'Avg Int Rate (New)', value: '15.5%', change: '-0.5%', trend: 'down', source: 'Product Cat' },
        { title: 'Fee Income / Vol', value: '2.4%', change: '0%', trend: 'flat', source: 'Finance GL' },
        { title: 'NIM', value: '8.5%', change: '+0.2%', trend: 'up', source: 'Treasury' },
    ],
    yieldTrend: months.map((m, i) => ({
        name: m,
        'Portfolio Yield': (14 + Math.random() * 0.5).toFixed(2),
        'Cost of Funds': (5 + Math.random() * 0.2).toFixed(2),
    })),
};

// --- Page 3: Unit Economics ---
export const unitEconomicsData = {
    kpis: [
        { title: 'CAC (Blended)', value: '$120', change: '-5%', trend: 'down', source: 'Marketing DB' },
        { title: 'LTV', value: '$850', change: '+2%', trend: 'up', source: 'Analytics Mart' },
        { title: 'LTV:CAC Ratio', value: '7.1', change: '+0.4', trend: 'up', source: 'Calc' },
        { title: 'Opex / Asset', value: '1.8%', change: '-0.1%', trend: 'down', source: 'Finance GL' },
    ],
    cacTrend: months.map((m, i) => ({
        name: m,
        'Digital Channel': generateTrend(80, 12, 0.05, -0.01)[i],
        'Direct Sales': generateTrend(150, 12, 0.02, 0.01)[i],
        'Branch': generateTrend(200, 12, 0.01, 0.01)[i],
    })),
};
