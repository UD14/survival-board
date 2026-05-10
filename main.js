import './style.css'

import './style.css'

const appData = {
  all_time: [
    { name: 'janken-poker', pv: 1240, uv: 850 },
    { name: 'superchat-demo', pv: 890, uv: 620 },
    { name: 'crypto-100knock', pv: 2100, uv: 1200 },
    { name: 'digital-skylight', pv: 450, uv: 310 },
    { name: 'mens-makeup-sim', pv: 1800, uv: 950 },
    { name: 'warikan', pv: 320, uv: 210 },
    { name: 'habit-asset', pv: 750, uv: 480 },
    { name: 'philosophy-swipe', pv: 120, uv: 80 },
    { name: 'april-oracle-web', pv: 3500, uv: 2100 },
    { name: 'first-impression-star', pv: 640, uv: 420 },
    { name: 'kake-kiero', pv: 150, uv: 110 },
    { name: 'vision3-web', pv: 95, uv: 65 },
  ],
  // Vercel Analytics: Edge Requests mapped to PV for April 2026
  april_2026: [
    { name: 'april-oracle-web', pv: 298, uv: 180 },
    { name: 'warikan', pv: 165, uv: 100 },
    { name: 'crypto-100knock', pv: 151, uv: 90 },
    { name: 'superchat-demo', pv: 116, uv: 70 },
    { name: 'mens-makeup-sim', pv: 112, uv: 65 },
    { name: 'first-impression-star', pv: 101, uv: 60 },
    { name: 'habit-asset', pv: 89, uv: 55 },
    { name: 'digital-skylight', pv: 76, uv: 45 },
    { name: 'philosophy-swipe', pv: 72, uv: 40 },
    { name: 'kake-kiero', pv: 59, uv: 35 },
    { name: 'vision3-web', pv: 53, uv: 30 },
    { name: 'janken-poker', pv: 49, uv: 25 },
  ]
};

const boardGrid = document.getElementById('board-grid');
const periodSelect = document.getElementById('period-select');

function renderBoard(period) {
  boardGrid.innerHTML = '';
  
  const currentApps = appData[period] || appData.april_2026;
  const sortedApps = [...currentApps].sort((a, b) => b.pv - a.pv);
  
  const KILL_COUNT = 3;
  const totalApps = sortedApps.length;

  sortedApps.forEach((app, index) => {
    const isDanger = index >= totalApps - KILL_COUNT;
    const rank = index + 1;
    const maxPv = sortedApps[0].pv;
    const progressWidth = (app.pv / maxPv) * 100;

    const card = document.createElement('div');
    card.className = `app-card ${isDanger ? 'danger' : 'safe'}`;
    
    // Label change depending on period
    const statLabel = period === 'april_2026' ? 'EDGE REQUESTS' : 'PAGE VIEWS';
    const subStatLabel = period === 'april_2026' ? 'EST. UNIQUES' : 'UNIQUE USERS';
    
    card.innerHTML = `
      <div class="card-top">
        <span class="rank">RANK #${rank.toString().padStart(2, '0')}</span>
        <h3 class="app-name">${app.name}</h3>
        <span class="status-tag ${isDanger ? 'kill' : 'alive'}">
          ${isDanger ? 'Execution Target' : 'Active'}
        </span>
      </div>
      
      <div class="stats-container">
        <div class="stat-row">
          <span class="stat-label">${statLabel}</span>
          <span class="stat-value">${app.pv.toLocaleString()}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">${subStatLabel}</span>
          <span class="stat-value">${app.uv.toLocaleString()}</span>
        </div>
        
        <div class="progress-container">
          <div class="progress-bar" style="width: 0%"></div>
        </div>
      </div>
    `;

    boardGrid.appendChild(card);

    // Animation
    setTimeout(() => {
      const bar = card.querySelector('.progress-bar');
      if (bar) bar.style.width = `${progressWidth}%`;
    }, 100 + index * 40);
  });
}

// Update time
function updateTime() {
  const timeEl = document.getElementById('system-time');
  if (timeEl) {
    const now = new Date();
    timeEl.textContent = now.toLocaleString('ja-JP', { 
      year: 'numeric', month: '2-digit', day: '2-digit', 
      hour: '2-digit', minute: '2-digit', second: '2-digit' 
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initial render with april_2026
  renderBoard(periodSelect.value);
  
  // Event listener for period change
  periodSelect.addEventListener('change', (e) => {
    renderBoard(e.target.value);
  });
  
  updateTime();
  setInterval(updateTime, 1000);
});

