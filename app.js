// ChartCraft — Data Visualization
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const COLORS = {
    primary: '#6366f1', secondary: '#818cf8', success: '#10b981',
    warning: '#f59e0b', error: '#ef4444', info: '#3b82f6',
    purple: '#a855f7', pink: '#ec4899', cyan: '#06b6d4',
};

const chartDefaults = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#8888a0', font: { family: 'Inter' } } } },
    scales: {
        x: { ticks: { color: '#555568' }, grid: { color: '#1c1c30' } },
        y: { ticks: { color: '#555568' }, grid: { color: '#1c1c30' } },
    },
};

let charts = {};

const DATASETS = {
    sales: {
        stats: [
            { label: 'Total Revenue', value: '$284,520', change: '+12.5%', up: true },
            { label: 'Orders', value: '3,842', change: '+8.2%', up: true },
            { label: 'Avg Order Value', value: '$74.05', change: '-2.1%', up: false },
            { label: 'Conversion Rate', value: '3.6%', change: '+0.4%', up: true },
        ],
        line: { labels: MONTHS, datasets: [
            { label: 'Revenue 2026', data: [12,19,15,25,22,30,28,35,32,40,38,45], borderColor: COLORS.primary, fill: false, tension: 0.4 },
            { label: 'Revenue 2025', data: [8,12,10,18,15,22,20,25,24,30,28,35], borderColor: COLORS.secondary, borderDash: [5,5], fill: false, tension: 0.4 },
        ]},
        bar: { labels: MONTHS.slice(0,6), datasets: [
            { label: 'Online', data: [65,59,80,81,56,72], backgroundColor: COLORS.primary },
            { label: 'In-Store', data: [28,48,40,19,36,27], backgroundColor: COLORS.info },
        ]},
        doughnut: { labels: ['Electronics','Clothing','Food','Books','Other'], datasets: [
            { data: [35,25,20,12,8], backgroundColor: [COLORS.primary,COLORS.success,COLORS.warning,COLORS.pink,COLORS.cyan] },
        ]},
        area: { labels: MONTHS, datasets: [
            { label: 'Profit', data: [5,8,6,12,10,15,13,18,16,22,20,25], borderColor: COLORS.success, backgroundColor: 'rgba(16,185,129,0.1)', fill: true, tension: 0.4 },
        ]},
        hbar: { labels: ['Product A','Product B','Product C','Product D','Product E'], datasets: [
            { label: 'Units Sold', data: [420,380,350,290,250], backgroundColor: [COLORS.primary,COLORS.info,COLORS.success,COLORS.warning,COLORS.pink] },
        ]},
    },
    users: {
        stats: [
            { label: 'Total Users', value: '52,840', change: '+18.3%', up: true },
            { label: 'Active Today', value: '8,421', change: '+5.7%', up: true },
            { label: 'New Signups', value: '1,205', change: '+22.1%', up: true },
            { label: 'Churn Rate', value: '2.1%', change: '-0.3%', up: true },
        ],
        line: { labels: MONTHS, datasets: [
            { label: 'Monthly Active Users', data: [20,25,28,35,42,48,55,62,70,78,85,95], borderColor: COLORS.success, fill: false, tension: 0.4 },
        ]},
        bar: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [
            { label: 'Signups', data: [120,150,180,200,170,90,60], backgroundColor: COLORS.primary },
        ]},
        doughnut: { labels: ['Mobile','Desktop','Tablet'], datasets: [
            { data: [55,35,10], backgroundColor: [COLORS.primary,COLORS.info,COLORS.warning] },
        ]},
        area: { labels: MONTHS, datasets: [
            { label: 'Session Duration (min)', data: [4.2,4.5,4.8,5.1,5.3,5.5,5.8,6.0,6.2,6.5,6.8,7.0], borderColor: COLORS.cyan, backgroundColor: 'rgba(6,182,212,0.1)', fill: true, tension: 0.4 },
        ]},
        hbar: { labels: ['US','India','UK','Germany','Brazil'], datasets: [
            { label: 'Users', data: [15200,12800,8500,6200,4800], backgroundColor: [COLORS.primary,COLORS.success,COLORS.info,COLORS.warning,COLORS.pink] },
        ]},
    },
    performance: {
        stats: [
            { label: 'Avg Response Time', value: '145ms', change: '-12ms', up: true },
            { label: 'Uptime', value: '99.97%', change: '+0.02%', up: true },
            { label: 'Error Rate', value: '0.12%', change: '-0.05%', up: true },
            { label: 'Throughput', value: '2.4k rps', change: '+15%', up: true },
        ],
        line: { labels: Array.from({length:24},(_,i)=>`${i}:00`), datasets: [
            { label: 'Response Time (ms)', data: Array.from({length:24},()=>Math.random()*100+100), borderColor: COLORS.warning, fill: false, tension: 0.3 },
        ]},
        bar: { labels: ['API','DB','Cache','CDN','Auth','Queue'], datasets: [
            { label: 'Avg Latency (ms)', data: [45,120,8,22,35,18], backgroundColor: [COLORS.primary,COLORS.error,COLORS.success,COLORS.info,COLORS.warning,COLORS.purple] },
        ]},
        doughnut: { labels: ['2xx','3xx','4xx','5xx'], datasets: [
            { data: [92,3,4,1], backgroundColor: [COLORS.success,COLORS.info,COLORS.warning,COLORS.error] },
        ]},
        area: { labels: MONTHS, datasets: [
            { label: 'CPU Usage %', data: [35,38,42,40,45,55,50,48,52,60,58,55], borderColor: COLORS.error, backgroundColor: 'rgba(239,68,68,0.08)', fill: true, tension: 0.4 },
        ]},
        hbar: { labels: ['/api/users','/api/orders','/api/products','/api/auth','/api/analytics'], datasets: [
            { label: 'Requests/min', data: [850,620,540,480,320], backgroundColor: [COLORS.primary,COLORS.info,COLORS.success,COLORS.warning,COLORS.pink] },
        ]},
    },
};

function renderStats(stats) {
    document.getElementById('stats-row').innerHTML = stats.map(s => `
        <div class="stat-card">
            <div class="stat-label">${s.label}</div>
            <div class="stat-value">${s.value}</div>
            <div class="stat-change ${s.up ? 'stat-up' : 'stat-down'}">${s.up ? '↑' : '↓'} ${s.change}</div>
        </div>
    `).join('');
}

function createChart(id, type, data, extra = {}) {
    if (charts[id]) charts[id].destroy();
    const ctx = document.getElementById(id);
    ctx.parentElement.style.height = id === 'chart-line' ? '300px' : '280px';
    charts[id] = new Chart(ctx, {
        type,
        data: JSON.parse(JSON.stringify(data)),
        options: {
            ...chartDefaults,
            ...extra,
            plugins: { ...chartDefaults.plugins, ...extra.plugins },
        },
    });
}

function loadDataset() {
    const key = document.getElementById('dataset-select').value;
    const ds = DATASETS[key];
    renderStats(ds.stats);
    createChart('chart-line', 'line', ds.line);
    createChart('chart-bar', 'bar', ds.bar);
    createChart('chart-doughnut', 'doughnut', ds.doughnut, {
        scales: {}, plugins: { ...chartDefaults.plugins },
    });
    createChart('chart-area', 'line', ds.area);
    createChart('chart-hbar', 'bar', ds.hbar, { indexAxis: 'y' });
}

function randomizeData() {
    Object.values(charts).forEach(chart => {
        chart.data.datasets.forEach(ds => {
            ds.data = ds.data.map(v => {
                const base = typeof v === 'number' ? v : 50;
                return Math.max(0, Math.round(base * (0.5 + Math.random())));
            });
        });
        chart.update('active');
    });
}

document.addEventListener('DOMContentLoaded', loadDataset);
