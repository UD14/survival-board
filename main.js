import './style.css'

const apps = [
  { name: 'janken-poker', pv: 1240, uv: 850, sessions: 920 },
  { name: 'superchat-demo', pv: 890, uv: 620, sessions: 650 },
  { name: 'crypto-100knock', pv: 2100, uv: 1200, sessions: 1500 },
  { name: 'digital-skylight', pv: 450, uv: 310, sessions: 330 },
  { name: 'mens-makeup-sim', pv: 1800, uv: 950, sessions: 1100 },
  { name: 'warikan', pv: 320, uv: 210, sessions: 220 },
  { name: 'habit-asset', pv: 750, uv: 480, sessions: 510 },
  { name: 'philosophy-swipe', pv: 120, uv: 80, sessions: 85 },
  { name: 'april-oracle-web', pv: 3500, uv: 2100, sessions: 2800 },
  { name: 'first-impression-star', pv: 640, uv: 420, sessions: 450 },
  { name: 'kake-kiero', pv: 150, uv: 110, sessions: 115 },
  { name: 'vision3-web', pv: 95, uv: 65, sessions: 70 },
];

// Sort by PV
const sortedApps = [...apps].sort((a, b) => b.pv - a.pv);
const boardGrid = document.getElementById('board-grid');

function renderBoard() {
  boardGrid.innerHTML = '';
  
  const KILL_COUNT = 3;
  const totalApps = sortedApps.length;
  const safeCount = totalApps - KILL_COUNT;

  // Update KPI values (static for now but could be dynamic)
  // These correspond to the KPI cards in index.html
  
  sortedApps.forEach((app, index) => {
    const isDanger = index >= totalApps - KILL_COUNT;
    const rank = index + 1;
    const maxPv = sortedApps[0].pv;
    const progressWidth = (app.pv / maxPv) * 100;

    const card = document.createElement('div');
    card.className = `app-card ${isDanger ? 'danger' : 'safe'}`;
    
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
          <span class="stat-label">PAGE VIEWS</span>
          <span class="stat-value">${app.pv.toLocaleString()}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">UNIQUE USERS</span>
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
  renderBoard();
  updateTime();
  setInterval(updateTime, 1000);
});
