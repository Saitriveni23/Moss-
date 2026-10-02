// ==========================================================================
// BIOAIR — APPLICATION CONTROLLER & INTERACTIVE CHARTS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // --- VIEW CONTROLLER: Grid Overview vs. Interactive Full App ---
    const btnViewGrid = document.getElementById('btn-view-grid');
    const btnViewInteractive = document.getElementById('btn-view-interactive');
    const gridContainer = document.getElementById('grid-view-container');
    const singleAppContainer = document.getElementById('single-app-container');

    function setViewMode(mode) {
        if (mode === 'grid') {
            btnViewGrid.classList.add('active');
            btnViewInteractive.classList.remove('active');
            gridContainer.style.display = 'flex';
            singleAppContainer.style.display = 'none';
            document.body.classList.add('mode-grid');
            document.body.classList.remove('mode-interactive');
        } else {
            btnViewInteractive.classList.add('active');
            btnViewGrid.classList.remove('active');
            gridContainer.style.display = 'none';
            singleAppContainer.style.display = 'flex';
            document.body.classList.add('mode-interactive');
            document.body.classList.remove('mode-grid');
        }
    }

    if (btnViewGrid && btnViewInteractive) {
        btnViewGrid.addEventListener('click', () => setViewMode('grid'));
        btnViewInteractive.addEventListener('click', () => setViewMode('interactive'));
    }

    // Function to navigate directly into a screen inside Interactive mode
    window.openScreen = function(targetScreenId) {
        setViewMode('interactive');
        
        // Update sidebar active link
        document.querySelectorAll('.app-sidebar .sidebar-nav a').forEach(link => {
            if (link.getAttribute('data-target') === targetScreenId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Show corresponding fullscreen section
        document.querySelectorAll('.full-screen').forEach(section => {
            section.classList.remove('active');
        });
        const targetSection = document.getElementById('full-' + targetScreenId);
        if (targetSection) {
            targetSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    // Fullscreen Sidebar Navigation
    document.querySelectorAll('.app-sidebar .sidebar-nav a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');
            if (target) {
                window.openScreen(target);
            }
        });
    });

    // Chart.js Global Typography & Colors
    Chart.defaults.font.family = 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    Chart.defaults.color = '#9CA3AF';

    // -------------------------------------------------------------
    // 1. MAIN AIR QUALITY COMPARISON CHART (GRID VIEW)
    // -------------------------------------------------------------
    const canvasGridAqi = document.getElementById('chart-grid-aqi');
    if (canvasGridAqi) {
        const ctx = canvasGridAqi.getContext('2d');
        const gradRed = ctx.createLinearGradient(0, 0, 0, 200);
        gradRed.addColorStop(0, 'rgba(239, 68, 68, 0.28)');
        gradRed.addColorStop(1, 'rgba(239, 68, 68, 0.00)');

        const gradGreen = ctx.createLinearGradient(0, 0, 0, 200);
        gradGreen.addColorStop(0, 'rgba(16, 185, 129, 0.30)');
        gradGreen.addColorStop(1, 'rgba(16, 185, 129, 0.00)');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'],
                datasets: [
                    {
                        label: 'Before Filtration',
                        data: [195, 235, 255, 225, 205, 185],
                        borderColor: '#EF4444',
                        backgroundColor: gradRed,
                        borderWidth: 2.5,
                        pointBackgroundColor: '#EF4444',
                        pointBorderColor: '#080E17',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        tension: 0.45,
                        fill: true
                    },
                    {
                        label: 'After Filtration',
                        data: [118, 128, 134, 122, 114, 108],
                        borderColor: '#10B981',
                        backgroundColor: gradGreen,
                        borderWidth: 2.5,
                        pointBackgroundColor: '#10B981',
                        pointBorderColor: '#080E17',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        pointHoverRadius: 6,
                        tension: 0.45,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(8, 14, 23, 0.95)',
                        titleColor: '#fff',
                        bodyColor: '#A7F3D0',
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1,
                        padding: 10,
                        cornerRadius: 8
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 400,
                        ticks: { stepSize: 100, font: { size: 10 } },
                        grid: { color: 'rgba(255, 255, 255, 0.04)' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 10 } }
                    }
                }
            }
        });
    }

    // -------------------------------------------------------------
    // 2. MAIN AIR QUALITY COMPARISON (FULLSCREEN VIEW)
    // -------------------------------------------------------------
    const canvasFullAqi = document.getElementById('chart-full-aqi');
    if (canvasFullAqi) {
        const ctx = canvasFullAqi.getContext('2d');
        const gradRed = ctx.createLinearGradient(0, 0, 0, 280);
        gradRed.addColorStop(0, 'rgba(239, 68, 68, 0.3)');
        gradRed.addColorStop(1, 'rgba(239, 68, 68, 0.0)');

        const gradGreen = ctx.createLinearGradient(0, 0, 0, 280);
        gradGreen.addColorStop(0, 'rgba(16, 185, 129, 0.32)');
        gradGreen.addColorStop(1, 'rgba(16, 185, 129, 0.0)');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'],
                datasets: [
                    {
                        label: 'Before Filtration',
                        data: [195, 235, 255, 225, 205, 185],
                        borderColor: '#EF4444',
                        backgroundColor: gradRed,
                        borderWidth: 3,
                        pointBackgroundColor: '#EF4444',
                        pointBorderColor: '#080E17',
                        pointBorderWidth: 2,
                        pointRadius: 5,
                        tension: 0.45,
                        fill: true
                    },
                    {
                        label: 'After Filtration',
                        data: [118, 128, 134, 122, 114, 108],
                        borderColor: '#10B981',
                        backgroundColor: gradGreen,
                        borderWidth: 3,
                        pointBackgroundColor: '#10B981',
                        pointBorderColor: '#080E17',
                        pointBorderWidth: 2,
                        pointRadius: 5,
                        tension: 0.45,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        min: 0,
                        max: 400,
                        ticks: { stepSize: 100 },
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }

    // -------------------------------------------------------------
    // 3. ANALYTICS MINI SPARKLINE & BARS (GRID & FULL)
    // -------------------------------------------------------------
    function createSparkline(canvasId, data, color) {
        const el = document.getElementById(canvasId);
        if (!el) return;
        new Chart(el.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['1', '2', '3', '4', '5'],
                datasets: [{
                    data: data,
                    borderColor: color,
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0.35
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                scales: { x: { display: false }, y: { display: false } }
            }
        });
    }
    createSparkline('chart-sparkline-aqi', [20, 24, 27, 31, 34.2], '#10B981');
    createSparkline('chart-full-sparkline-aqi', [20, 24, 27, 31, 34.2], '#10B981');

    function createMiniBar(canvasId, data, color) {
        const el = document.getElementById(canvasId);
        if (!el) return;
        new Chart(el.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['M', 'T', 'W', 'T', 'F'],
                datasets: [{
                    data: data,
                    backgroundColor: color,
                    borderRadius: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } },
                scales: { x: { display: false }, y: { display: false } }
            }
        });
    }
    createMiniBar('chart-sparkline-pollutants', [2.5, 3.8, 4.2, 3.9, 5.2], '#06B6D4');
    createMiniBar('chart-full-sparkline-pollutants', [2.5, 3.8, 4.2, 3.9, 5.2], '#06B6D4');

    // -------------------------------------------------------------
    // 4. UNIT PERFORMANCE DONUT CHARTS
    // -------------------------------------------------------------
    function createDonut(canvasId) {
        const el = document.getElementById(canvasId);
        if (!el) return;
        new Chart(el.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: ['Healthy', 'Moderate', 'Attention'],
                datasets: [{
                    data: [5, 1, 0],
                    backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
                    borderWidth: 0,
                    cutout: '72%'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false }, tooltip: { enabled: false } }
            }
        });
    }
    createDonut('chart-mini-donut');
    createDonut('chart-full-donut');

    // -------------------------------------------------------------
    // 5. FILTER EFFICIENCY CHARTS
    // -------------------------------------------------------------
    function createEfficiencyChart(canvasId) {
        const el = document.getElementById(canvasId);
        if (!el) return;
        const ctx = el.getContext('2d');
        const grad = ctx.createLinearGradient(0, 0, 0, 100);
        grad.addColorStop(0, 'rgba(20, 184, 166, 0.35)');
        grad.addColorStop(1, 'rgba(20, 184, 166, 0.00)');

        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
                datasets: [{
                    label: 'Efficiency (%)',
                    data: [58, 64, 71, 74, 79, 81, 83],
                    borderColor: '#14B8A6',
                    backgroundColor: grad,
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 2,
                    pointBackgroundColor: '#14B8A6'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: {
                        min: 40,
                        max: 100,
                        ticks: { stepSize: 20, font: { size: 9 } },
                        grid: { color: 'rgba(255, 255, 255, 0.04)' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 9 } }
                    }
                }
            }
        });
    }
    createEfficiencyChart('chart-grid-efficiency');
    createEfficiencyChart('chart-full-efficiency');

    // -------------------------------------------------------------
    // 6. MOBILE APP CANVAS CHART
    // -------------------------------------------------------------
    const canvasMobile = document.getElementById('chart-mobile-aqi');
    if (canvasMobile) {
        new Chart(canvasMobile.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['6A', '12P', '6P'],
                datasets: [
                    {
                        data: [200, 240, 190],
                        borderColor: '#EF4444',
                        borderWidth: 1.5,
                        pointRadius: 0,
                        tension: 0.4
                    },
                    {
                        data: [120, 130, 110],
                        borderColor: '#10B981',
                        borderWidth: 1.5,
                        pointRadius: 0,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { x: { display: false }, y: { display: false } }
            }
        });
    }

    // -------------------------------------------------------------
    // 7. REAL-TIME STREAMING DATA (FULLSCREEN LIVE SCREEN)
    // -------------------------------------------------------------
    const canvasLive = document.getElementById('chart-full-live');
    if (canvasLive) {
        const liveData = {
            labels: Array.from({ length: 25 }, (_, i) => i),
            datasets: [{
                label: 'Filtered AQI Output',
                data: Array.from({ length: 25 }, () => 122 + Math.floor(Math.random() * 8 - 4)),
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                borderWidth: 2,
                tension: 0.25,
                pointRadius: 2,
                fill: true
            }]
        };

        const liveChart = new Chart(canvasLive.getContext('2d'), {
            type: 'line',
            data: liveData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 0 },
                plugins: { legend: { display: false } },
                scales: {
                    x: { display: false },
                    y: {
                        min: 90,
                        max: 160,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' }
                    }
                }
            }
        });

        setInterval(() => {
            liveData.datasets[0].data.shift();
            const newVal = 120 + Math.floor(Math.random() * 10 - 5);
            liveData.datasets[0].data.push(newVal);
            liveChart.update();

            const val1El = document.querySelector('.live-val-1');
            const val2El = document.querySelector('.live-val-2');
            if (val1El && Math.random() > 0.6) val1El.innerText = 175 + Math.floor(Math.random() * 8);
            if (val2El) val2El.innerText = newVal;
        }, 1200);
    }

});
