// Utility to generate dates
export const getLast12Months = () => {
    const months = [];
    const today = new Date();
    for (let i = 11; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
        months.push(d.toLocaleString('default', { month: 'short' }));
    }
    return months;
};

// Utility to generate trend data (with some randomness but realistic flow)
export const generateTrend = (startValue, count, volatility = 0.05, trend = 0.01) => {
    const data = [startValue];
    for (let i = 1; i < count; i++) {
        const prev = data[i - 1];
        const change = prev * (trend + (Math.random() * volatility * 2 - volatility));
        data.push(Math.round(prev + change));
    }
    return data;
};

// Colors for consistent use in charts
export const CHART_COLORS = ['#0ea5e9', '#3b82f6', '#6366f1', '#10b981', '#f59e0b', '#ef4444'];

export const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(value);

export const formatNumber = (value) =>
    new Intl.NumberFormat('en-US').format(value);
