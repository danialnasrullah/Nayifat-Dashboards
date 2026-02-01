import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Campaign Performance ---
export const crowdfundingCampaignData = {
    kpis: [
        { title: 'Active Campaigns', value: '24', change: '+4', trend: 'up', source: 'CF Platform' },
        { title: 'Funded Volume', value: '$12.5M', change: '+45%', trend: 'up', source: 'CF Platform' },
        { title: 'Success Rate', value: '88%', change: '+2%', trend: 'up', source: 'CF Platform' },
        { title: 'Avg Time to Fund', value: '14 Days', change: '-2 Days', trend: 'down', source: 'Analytics' },
    ],
    fundingTrend: months.map((m, i) => ({
        name: m,
        'Equity': generateTrend(500000, 12)[i],
        'Debt': generateTrend(800000, 12)[i],
    })),
};

// --- Page 2: Returns & Risk ---
export const crowdfundingRiskData = {
    kpis: [
        { title: 'Avg Inv Yield', value: '11.2%', change: '+0.5%', trend: 'up', source: 'Finance GL' },
        { title: 'Default Rate', value: '1.2%', change: '0%', trend: 'flat', isNegative: true, source: 'Risk Engine' },
        { title: 'Delayed Payments', value: '5.4%', change: '+1.2%', trend: 'up', isNegative: true, source: 'Ops DB' },
    ],
    investorMix: [
        { name: 'Retail', value: 65, color: CHART_COLORS[3] },
        { name: 'HNW', value: 25, color: CHART_COLORS[0] },
        { name: 'Institutional', value: 10, color: CHART_COLORS[1] },
    ]
};
