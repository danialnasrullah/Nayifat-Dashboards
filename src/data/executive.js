import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Group Snapshot ---
export const groupSnapshotData = {
    kpis: [
        { title: 'Total Assets', value: '$4.2B', change: '+12%', trend: 'up', source: 'Core Banking' },
        { title: 'Net Profit (YTD)', value: '$320M', change: '+8.5%', trend: 'up', source: 'Finance GL' },
        { title: 'Total Loan Portfolio', value: '$2.8B', change: '+15%', trend: 'up', source: 'Lending Core' },
        { title: 'NPL Ratio', value: '3.2%', change: '-0.1%', trend: 'down', source: 'Risk Engine', isRisk: true },
        { title: 'Cust. Base', value: '850K', change: '+5%', trend: 'up', source: 'CRM' },
    ],
    revenueTrend: months.map((m, i) => ({
        name: m,
        Revenue: generateTrend(45000000, 12)[i],
        Expenses: generateTrend(32000000, 12)[i],
    })),
    portfolioComposition: [
        { name: 'Personal Loans', value: 45, color: CHART_COLORS[0] },
        { name: 'SME Loans', value: 25, color: CHART_COLORS[1] },
        { name: 'Credit Cards', value: 20, color: CHART_COLORS[2] },
        { name: 'Crowdfunding', value: 10, color: CHART_COLORS[4] },
    ]
};

// --- Page 2: Business Mix & Growth ---
export const businessMixData = {
    kpis: [
        { title: 'PF Growth YoY', value: '18%', change: '+2%', trend: 'up', source: 'Lending Core' },
        { title: 'SME Growth YoY', value: '12%', change: '-1%', trend: 'down', source: 'Lending Core' },
        { title: 'Card Spend Vol', value: '$1.2B', change: '+22%', trend: 'up', source: 'Card Sys' },
        { title: 'Fee Income Ratio', value: '28%', change: '+1.5%', trend: 'up', source: 'Finance GL' },
    ],
    growthTrends: months.map((m, i) => ({
        name: m,
        PF: generateTrend(100, 12, 0.05, 0.02)[i],
        SME: generateTrend(80, 12, 0.08, 0.01)[i],
        Cards: generateTrend(60, 12, 0.1, 0.03)[i],
    })),
    regionalSplit: [
        { name: 'Riyadh', value: 400, color: CHART_COLORS[0] },
        { name: 'Jeddah', value: 300, color: CHART_COLORS[1] },
        { name: 'Dammam', value: 200, color: CHART_COLORS[2] },
        { name: 'Other', value: 100, color: CHART_COLORS[3] },
    ]
};

// --- Page 3: Risk Early Warning ---
export const riskWarningData = {
    kpis: [
        { title: 'Portfolio at Risk (30+)', value: '4.5%', change: '+0.2%', trend: 'up', isNegative: true, source: 'Risk Engine' },
        { title: 'Expected Credit Loss', value: '$42M', change: '+3M', trend: 'up', isNegative: true, source: 'IFRS9 Engine' },
        { title: 'Early Warning Triggers', value: '124', change: '-10', trend: 'down', isNegative: false, source: 'EWS' },
        { title: 'Collateral Coverage', value: '140%', change: '-2%', trend: 'down', isNegative: true, source: 'Collateral Sys' },
    ],
    delinquencyTrend: months.map((m, i) => ({
        name: m,
        '30-60 Days': generateTrend(20, 12, 0.1, 0.02)[i],
        '60-90 Days': generateTrend(10, 12, 0.1, 0.05)[i],
        '90+ Days': generateTrend(5, 12, 0.05, 0.05)[i],
    })),
    riskHeatmap: [
        { sector: 'Retail', rating: 'High', value: 80 },
        { sector: 'Retail', rating: 'Med', value: 50 },
        { sector: 'Retail', rating: 'Low', value: 20 },
        { sector: 'Construction', rating: 'High', value: 95 },
        { sector: 'Construction', rating: 'Med', value: 40 },
        { sector: 'Services', rating: 'High', value: 30 },
    ]
};
