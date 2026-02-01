import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Spend & Usage ---
export const cardsSpendData = {
    kpis: [
        { title: 'Total Spend Vol', value: '$840M', change: '+12%', trend: 'up', source: 'Card Host' },
        { title: 'Active Cards 30d', value: '420K', change: '+5%', trend: 'up', source: 'Card Host' },
        { title: 'Avg Txn Value', value: '$85', change: '-1%', trend: 'down', source: 'Analytics' },
        { title: 'Interchange Income', value: '$4.2M', change: '+10%', trend: 'up', source: 'Finance GL' },
    ],
    spendTrend: months.map((m, i) => ({
        name: m,
        'Retail': generateTrend(50000000, 12)[i],
        'Travel': generateTrend(20000000, 12, 0.2)[i],
        'Online': generateTrend(35000000, 12, 0.05)[i],
    })),
};

// --- Page 2: Billing & Risk ---
export const cardsRiskData = {
    kpis: [
        { title: 'Revolver Rate', value: '42%', change: '+1%', trend: 'up', source: 'Risk Engine' },
        { title: 'Transactor Rate', value: '38%', change: '-1%', trend: 'down', source: 'Risk Engine' },
        { title: 'Delinquency (30+)', value: '3.8%', change: '+0.1%', trend: 'up', isNegative: true, source: 'Risk Engine' },
    ],
    balanceDistribution: [
        { name: 'Revolvers', value: 420000000, color: CHART_COLORS[0] },
        { name: 'Transactors', value: 380000000, color: CHART_COLORS[1] },
        { name: 'Dormant', value: 50000000, color: CHART_COLORS[2] },
    ]
};
