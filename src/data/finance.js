import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: P&L & Cost ---
export const financePLData = {
    kpis: [
        { title: 'Net Income (YTD)', value: '$320M', change: '+8.5%', trend: 'up', source: 'Oracle GL' },
        { title: 'Total Revenue', value: '$850M', change: '+12%', trend: 'up', source: 'Oracle GL' },
        { title: 'Operating Cost', value: '$280M', change: '+4%', trend: 'down', isNegative: true, source: 'Oracle GL' },
        { title: 'Cost/Income Ratio', value: '32.9%', change: '-1.5%', trend: 'down', source: 'Oracle GL' },
    ],
    pnlTrend: months.map((m, i) => ({
        name: m,
        Revenue: generateTrend(70000000, 12)[i],
        Cost: generateTrend(25000000, 12)[i],
        'Net Income': generateTrend(45000000, 12)[i],
    })),
};

// --- Page 2: Budget Control ---
export const budgetData = {
    kpis: [
        { title: 'Budget Utilization', value: '85%', change: 'On Track', trend: 'flat', source: 'EPM' },
        { title: 'Capex Spend', value: '$45M', change: '-10%', trend: 'down', source: 'EPM' },
    ],
    budgetVariance: [
        { category: 'Staff Cost', budget: 150, actual: 148 },
        { category: 'Technology', budget: 80, actual: 85 },
        { category: 'Marketing', budget: 40, actual: 38 },
        { category: 'Facilities', budget: 20, actual: 19 },
    ]
};
