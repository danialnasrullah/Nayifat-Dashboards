import { getLast12Months, generateTrend, CHART_COLORS } from './mockUtils';

const months = getLast12Months();

// --- Page 1: Platform Health ---
export const techHealthData = {
    kpis: [
        { title: 'System Uptime', value: '99.98%', change: '0%', trend: 'flat', source: 'Monitoring' },
        { title: 'Critical Incidents', value: '2', change: '-1', trend: 'down', isNegative: true, source: 'ITSM' },
        { title: 'Avg Response Time', value: '120ms', change: '-10ms', trend: 'down', source: 'APM' },
        { title: 'Data Quality Score', value: '94%', change: '+1%', trend: 'up', source: 'DQ Tool' },
    ],
    uptimeTrend: months.map((m, i) => ({
        name: m,
        'Core': 99.5 + Math.random() * 0.5,
        'Channels': 99.0 + Math.random() * 1.0,
    })),
};

// --- Page 2: Governance ---
export const techGovernanceData = {
    kpis: [
        { title: 'Legacy Sys Ratio', value: '15%', change: '-2%', trend: 'down', isNegative: true, source: 'EA Tool' },
        { title: 'Cloud Adoption', value: '45%', change: '+5%', trend: 'up', source: 'Cloud Console' },
        { title: 'IT Spend / Revenue', value: '4.2%', change: '-0.1%', trend: 'down', isNegative: true, source: 'Finance' },
        { title: 'Security Compliance', value: '98%', change: '0%', trend: 'flat', source: 'SecOps' },
    ],
    costTrend: months.map((m, i) => ({
        name: m,
        'Cloud Cost': 45000 + i * 1500 + Math.random() * 2000,
        'On-Prem Cost': 80000 - i * 1000 + Math.random() * 2000,
    })),
    apiVolume: months.map((m, i) => ({
        name: m,
        'Internal': 1200000 + i * 50000 + Math.random() * 100000,
        'External': 400000 + i * 80000 + Math.random() * 50000,
    })),
};
