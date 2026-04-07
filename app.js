// =============================================
//  KnowledgeHub Library — IBM Cognos Analytics
//  app.js — Charts, Tables, Story Engine
// =============================================

// ---- Chart.js global defaults ----
Chart.defaults.color        = '#7a7060';
Chart.defaults.borderColor  = '#ddd6c8';
Chart.defaults.font.family  = "'Syne', sans-serif";

const C = {
  accent:  '#2d5a3d',
  accent2: '#4a8c61',
  gold:    '#b8860b',
  warn:    '#c9541a',
  amber:   '#d97706',
  red:     '#c0392b',
  green:   '#2d7a4f',
  blue:    '#1d4e89',
  sky:     '#3b7dd8',
  purple:  '#6b4c9a',
  teal:    '#2a7a7a',
};

// ==============================================
//  Q1 — BOOK CIRCULATION DATA + TABLE + CHART
// ==============================================
const circData = [
  { branch:'Chennai',    genre:'Fiction',    issues:420, returns:380, overdue:62, fine:31000 },
  { branch:'Chennai',    genre:'Science',    issues:280, returns:255, overdue:38, fine:19000 },
  { branch:'Chennai',    genre:'Self-Help',  issues:310, returns:290, overdue:44, fine:22000 },
  { branch:'Mumbai',     genre:'Fiction',    issues:390, returns:360, overdue:48, fine:24000 },
  { branch:'Mumbai',     genre:'Children',   issues:260, returns:230, overdue:55, fine:27500 },
  { branch:'Mumbai',     genre:'History',    issues:220, returns:210, overdue:18, fine:9000  },
  { branch:'Delhi',      genre:'Fiction',    issues:450, returns:410, overdue:57, fine:28500 },
  { branch:'Delhi',      genre:'Science',    issues:300, returns:285, overdue:32, fine:16000 },
  { branch:'Bengaluru',  genre:'Science',    issues:380, returns:372, overdue:11, fine:5500  },
  { branch:'Bengaluru',  genre:'Self-Help',  issues:270, returns:260, overdue:22, fine:11000 },
  { branch:'Hyderabad',  genre:'History',    issues:240, returns:225, overdue:29, fine:14500 },
  { branch:'Kolkata',    genre:'Children',   issues:310, returns:295, overdue:41, fine:20500 },
];

function getOvClass(n) {
  if (n > 50) return 'ov-red';
  if (n >= 20) return 'ov-amber';
  return 'ov-green';
}

function filterCirc() {
  const branch = document.getElementById('branchFilter').value;
  const genre  = document.getElementById('genreFilter').value;
  const tbody  = document.getElementById('circBody');
  tbody.innerHTML = '';

  circData
    .filter(r => (branch === 'all' || r.branch === branch) && (genre === 'all' || r.genre === genre))
    .forEach(r => {
      const cls = getOvClass(r.overdue);
      tbody.innerHTML += `<tr>
        <td>${r.branch}</td><td>${r.genre}</td>
        <td>${r.issues.toLocaleString()}</td><td>${r.returns.toLocaleString()}</td>
        <td class="${cls}">${r.overdue}</td>
        <td>₹${r.fine.toLocaleString()}</td>
      </tr>`;
    });
}
filterCirc();

// Horizontal bar chart — Overdue by Branch + Genre
const circCtx = document.getElementById('circChart').getContext('2d');
new Chart(circCtx, {
  type: 'bar',
  data: {
    labels: circData.map(r => r.branch + ' · ' + r.genre),
    datasets: [{
      label: 'Overdue Count',
      data: circData.map(r => r.overdue),
      backgroundColor: circData.map(r => r.overdue > 50 ? C.red : r.overdue >= 20 ? C.amber : C.green),
      borderRadius: 5,
    }]
  },
  options: {
    indexAxis: 'y', responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { min: 0, max: 80, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: { grid: { display: false }, ticks: { font: { size: 10 } } }
    }
  }
});

// ==============================================
//  Q2 — OVERDUE MEMBERS TABLE + CHART
// ==============================================
const overdueData = [
  { id:'MBR-0041', name:'Ravi Kumar',     book:'The Alchemist',        days:45, fine:2250, paid:'No',  branch:'Chennai'   },
  { id:'MBR-0087', name:'Priya Nair',     book:'Sapiens',              days:38, fine:1900, paid:'No',  branch:'Mumbai'    },
  { id:'MBR-0123', name:'Arjun Mehta',    book:'Atomic Habits',        days:33, fine:1650, paid:'No',  branch:'Delhi'     },
  { id:'MBR-0205', name:'Sneha Rao',      book:'Brief History of Time',days:32, fine:1600, paid:'No',  branch:'Bengaluru' },
  { id:'MBR-0318', name:'Karthik S',      book:'Rich Dad Poor Dad',    days:31, fine:1550, paid:'No',  branch:'Hyderabad' },
  { id:'MBR-0412', name:'Deepa Iyer',     book:'Wings of Fire',        days:22, fine:1100, paid:'Yes', branch:'Kolkata'   },
  { id:'MBR-0500', name:'Rajesh Sharma',  book:'The Hindu',            days:18, fine:900,  paid:'Yes', branch:'Delhi'     },
  { id:'MBR-0605', name:'Ananya Das',     book:'Python Programming',   days:12, fine:600,  paid:'No',  branch:'Bengaluru' },
  { id:'MBR-0701', name:'Vijay Krishnan', book:'Zero to One',          days:8,  fine:400,  paid:'Yes', branch:'Chennai'   },
];

const overdueBody = document.getElementById('overdueBody');
overdueData.forEach(r => {
  const outstanding = r.paid === 'No' ? r.fine : 0;
  const isCrit = r.days > 30 && r.paid === 'No';
  overdueBody.innerHTML += `<tr class="${isCrit ? 'overdue-crit' : ''}">
    <td class="${isCrit ? 'bold' : ''}">${r.id}</td>
    <td class="${isCrit ? 'red bold' : ''}">${r.name}</td>
    <td>${r.book}</td>
    <td class="${r.days > 30 ? (isCrit ? 'ov-red' : 'ov-amber') : ''}">${r.days}</td>
    <td>₹${r.fine.toLocaleString()}</td>
    <td class="${r.paid === 'No' ? 'ov-amber' : 'ov-green'}">${r.paid}</td>
    <td class="${outstanding > 0 ? 'ov-red bold' : 'ov-green'}">₹${outstanding.toLocaleString()}</td>
  </tr>`;
});

// Branch-wise outstanding
const branchFines = {};
overdueData.filter(r => r.paid === 'No').forEach(r => {
  branchFines[r.branch] = (branchFines[r.branch] || 0) + r.fine;
});
const bfBody = document.getElementById('branchFineBody');
Object.entries(branchFines).sort((a,b) => b[1]-a[1]).forEach(([branch, total]) => {
  bfBody.innerHTML += `<tr><td>${branch}</td><td class="ov-red bold">₹${total.toLocaleString()}</td></tr>`;
});

// Overdue bar chart by branch
const overdueCtx = document.getElementById('overdueChart').getContext('2d');
new Chart(overdueCtx, {
  type: 'bar',
  data: {
    labels: Object.keys(branchFines),
    datasets: [{
      label: 'Outstanding Fine (₹)',
      data: Object.values(branchFines),
      backgroundColor: Object.values(branchFines).map((v,i) => [C.red, C.warn, C.amber, C.gold, C.accent2][i % 5]),
      borderRadius: 6,
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => '₹' + ctx.parsed.y.toLocaleString() } } },
    scales: {
      y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { callback: v => '₹' + (v/1000).toFixed(0) + 'K' } },
      x: { grid: { display: false } }
    }
  }
});

// ==============================================
//  Q3 — FORMAT DISTRIBUTION CHART
// ==============================================
const formatData = {
  all:          { Physical: 58, Digital: 32, Audio: 10 },
  Student:      { Physical: 42, Digital: 48, Audio: 10 },
  Professional: { Physical: 55, Digital: 36, Audio:  9 },
  Senior:       { Physical: 72, Digital: 22, Audio:  6 },
};

let fmtChart = null;

function renderFormatChart() {
  const chartType  = document.getElementById('fmtChartType').value;
  const memberType = document.getElementById('memberTypeFilter').value;
  const vals  = formatData[memberType] || formatData.all;
  const labels = Object.keys(vals);
  const data   = Object.values(vals);
  const threshold = 20;

  if (fmtChart) fmtChart.destroy();

  const ctx = document.getElementById('formatChart').getContext('2d');
  fmtChart = new Chart(ctx, {
    type: chartType,
    data: {
      labels,
      datasets: [{
        label: 'Share (%)',
        data,
        backgroundColor:
          chartType === 'pie'
            ? [C.accent, C.sky, C.gold]
            : data.map(v => v < threshold ? C.amber : C.accent2),
        borderRadius: chartType === 'bar' ? 6 : 0,
        borderWidth: chartType === 'pie' ? 2 : 0,
        borderColor: '#fff',
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: chartType === 'pie', position: 'bottom' },
        tooltip: { callbacks: { label: ctx => (ctx.parsed?.y ?? ctx.parsed) + '%' } }
      },
      scales: chartType === 'pie' ? {} : {
        y: { grid: { color: 'rgba(0,0,0,0.05)' }, max: 100, ticks: { callback: v => v + '%' } },
        x: { grid: { display: false } }
      }
    }
  });
}
renderFormatChart();

// ==============================================
//  Q4 — EXPLORATION CHARTS
// ==============================================

// Age Group borrowing
const ageCtx = document.getElementById('ageGroupChart').getContext('2d');
new Chart(ageCtx, {
  type: 'bar',
  data: {
    labels: ['<18', '18–24', '25–35', '36–50', '51–65', '65+'],
    datasets: [{
      label: 'Avg Books/Quarter',
      data: [4.2, 6.8, 8.4, 7.1, 5.6, 3.9],
      backgroundColor: [C.teal, C.sky, C.accent, C.accent2, C.gold, C.amber],
      borderRadius: 6,
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  }
});

// Login Frequency vs Books Borrowed (Scatter)
const loginCtx = document.getElementById('loginCorrelChart').getContext('2d');
const scatterPts = [
  {x:2,y:3},{x:5,y:5},{x:8,y:7},{x:12,y:9},{x:15,y:11},{x:18,y:12},
  {x:3,y:3.5},{x:7,y:6},{x:10,y:8},{x:14,y:10},{x:20,y:14},{x:6,y:5.5},
  {x:9,y:7.5},{x:11,y:8.5},{x:16,y:11.5},{x:4,y:4},{x:13,y:9.5}
];
new Chart(loginCtx, {
  type: 'scatter',
  data: {
    datasets: [{
      label: 'Member', data: scatterPts,
      backgroundColor: C.accent + 'cc', pointRadius: 6, pointHoverRadius: 8
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => `Logins: ${c.parsed.x}, Books: ${c.parsed.y}` } } },
    scales: {
      x: { title: { display: true, text: 'Login Frequency', color: '#7a7060' }, grid: { color: 'rgba(0,0,0,0.05)' } },
      y: { title: { display: true, text: 'Books Borrowed',  color: '#7a7060' }, grid: { color: 'rgba(0,0,0,0.05)' } }
    }
  }
});

// Overdue rate by Membership Type
const memOvCtx = document.getElementById('memberOverdueChart').getContext('2d');
new Chart(memOvCtx, {
  type: 'doughnut',
  data: {
    labels: ['Premium', 'Standard', 'Student', 'Guest'],
    datasets: [{
      data: [6, 14, 19, 31],
      backgroundColor: [C.green, C.accent2, C.amber, C.red],
      borderWidth: 0, hoverOffset: 8
    }]
  },
  options: {
    responsive: true, cutout: '62%',
    plugins: {
      legend: { position: 'bottom', labels: { font: { size: 10 }, boxWidth: 10 } },
      tooltip: { callbacks: { label: ctx => ctx.label + ': ' + ctx.parsed + '% overdue' } }
    }
  }
});

// ==============================================
//  Q5 — DASHBOARD
// ==============================================

// Fine by Genre bar
const genreBarCtx = document.getElementById('dashGenreBar').getContext('2d');
new Chart(genreBarCtx, {
  type: 'bar',
  data: {
    labels: ['Fiction', 'Science', 'Self-Help', 'Children', 'History', 'Others'],
    datasets: [{
      label: 'Fine (₹)',
      data: [84000, 47000, 58000, 38000, 31000, 21000],
      backgroundColor: [C.red, C.sky, C.accent, C.gold, C.amber, C.teal],
      borderRadius: 6,
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => '₹' + ctx.parsed.y.toLocaleString() } } },
    scales: {
      y: { grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { callback: v => '₹' + (v/1000).toFixed(0) + 'K' } },
      x: { grid: { display: false } }
    }
  }
});

// Monthly Circulation Trend
const trendCtx = document.getElementById('dashTrendLine').getContext('2d');
new Chart(trendCtx, {
  type: 'line',
  data: {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    datasets: [
      {
        label: 'Physical', data: [2200,2050,2350,2500,2300,2600,2750,2600,2500,2800,3100,3400],
        borderColor: C.accent, backgroundColor: 'rgba(45,90,61,0.08)',
        fill: true, tension: 0.4, pointRadius: 3,
      },
      {
        label: 'Digital', data: [900,880,1050,1150,1100,1250,1320,1200,1150,1400,1600,1800],
        borderColor: C.sky, backgroundColor: 'rgba(59,125,216,0.06)',
        fill: true, tension: 0.4, pointRadius: 3,
      }
    ]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'top', labels: { boxWidth: 10, font: { size: 10 } } } },
    scales: {
      y: { grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } }
    }
  }
});

// Format Pie
const fmtPieCtx = document.getElementById('dashFormatPie').getContext('2d');
new Chart(fmtPieCtx, {
  type: 'doughnut',
  data: {
    labels: ['Physical', 'Digital', 'Audio'],
    datasets: [{
      data: [58, 32, 10],
      backgroundColor: [C.accent, C.sky, C.gold],
      borderWidth: 0, hoverOffset: 6
    }]
  },
  options: {
    responsive: true, cutout: '58%',
    plugins: { legend: { position: 'bottom', labels: { font: { size: 10 }, boxWidth: 10 } } }
  }
});

// Dashboard Filter KPI variants
function setDashFilter(filter, btn) {
  document.querySelectorAll('.dbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const v = {
    all:       { members:'12,480', books:'3,840', overdue:'18.4%', fine:'2,31,400' },
    Chennai:   { members:'2,180',  books:'640',   overdue:'22.1%', fine:'48,200'  },
    Mumbai:    { members:'2,540',  books:'720',   overdue:'21.3%', fine:'52,100'  },
    Delhi:     { members:'2,310',  books:'690',   overdue:'19.8%', fine:'47,800'  },
    Bengaluru: { members:'2,050',  books:'610',   overdue:'12.4%', fine:'31,500'  },
    Jan:       { members:'11,900', books:'3,100', overdue:'17.8%', fine:'74,200'  },
    Feb:       { members:'12,100', books:'2,930', overdue:'18.9%', fine:'78,600'  },
    Mar:       { members:'12,480', books:'3,840', overdue:'18.4%', fine:'78,600'  },
  }[filter] || { members:'12,480', books:'3,840', overdue:'18.4%', fine:'2,31,400' };

  document.getElementById('kpiMembers').textContent  = v.members;
  document.getElementById('kpiBooks').textContent    = v.books;
  document.getElementById('kpiOverdue').textContent  = v.overdue;
  document.getElementById('kpiFine').textContent     = v.fine;
}

// ==============================================
//  Q6 — STORY SCENES
// ==============================================
const scenes = [
  {
    tag: 'Scene 1 of 6',
    title: 'Library Network Overview & Member Statistics',
    body: 'KnowledgeHub operates 6 branches across Chennai, Mumbai, Delhi, Bengaluru, Hyderabad, and Kolkata with 12,480 active members. The library manages Physical, Digital, and Audio collections with a combined catalogue of 84,000+ books.',
    metrics: [
      { val: '12,480', label: 'ACTIVE MEMBERS' },
      { val: '6',      label: 'BRANCHES' },
      { val: '84K+',   label: 'BOOKS IN CATALOGUE' },
      { val: '3',      label: 'BOOK FORMATS' },
    ]
  },
  {
    tag: 'Scene 2 of 6',
    title: 'Book Circulation Performance by Branch',
    body: 'Total issues this quarter reached 41,200. Bengaluru leads with 92% return compliance. Chennai and Delhi show the highest overdue counts, particularly in Fiction and Children\'s genres, pulling the network average below target.',
    metrics: [
      { val: '41,200', label: 'TOTAL ISSUES (Q1)' },
      { val: '92%',    label: 'BENGALURU RETURNS' },
      { val: '62',     label: 'CHENNAI FICTION OVERDUE' },
      { val: '83%',    label: 'NETWORK AVG RETURN' },
    ]
  },
  {
    tag: 'Scene 3 of 6',
    title: 'Top Genres & Popular Authors Analysis',
    body: 'Fiction remains the most borrowed genre at 34% of total issues. Self-Help shows the highest fine revenue due to high late returns. Science has the lowest overdue rate, particularly at Bengaluru branch. Audiobooks are emerging, especially among Senior members.',
    metrics: [
      { val: '34%',    label: 'FICTION SHARE' },
      { val: '₹58K',   label: 'SELF-HELP FINES' },
      { val: '11',     label: 'SCI MIN OVERDUE (BLR)' },
      { val: '10%',    label: 'AUDIO BOOK SHARE' },
    ]
  },
  {
    tag: 'Scene 4 of 6',
    title: 'Overdue & Fine Collection Efficiency',
    body: '5 members with over 30 days overdue remain unpaid. Total outstanding fines stand at ₹24,650. Chennai branch carries the highest outstanding balance. Automated SMS reminders have reduced overdue rates by 12% in branches where deployed.',
    metrics: [
      { val: '₹24,650', label: 'OUTSTANDING FINES' },
      { val: '5',       label: 'CRITICAL OVERDUE MEMBERS' },
      { val: '₹2.31L',  label: 'TOTAL FINES COLLECTED' },
      { val: '−12%',    label: 'OVERDUE DROP (SMS)' },
    ]
  },
  {
    tag: 'Scene 5 of 6',
    title: 'Digital Resource Adoption Trends',
    body: 'Digital borrowing has grown 24% year-on-year. Bengaluru leads digital adoption at 41% of all issues. Students dominate digital borrowing (48% share). Members with high login frequency borrow 2.1 days earlier on average, indicating that digital engagement drives overall library usage.',
    metrics: [
      { val: '+24%', label: 'DIGITAL YoY GROWTH' },
      { val: '41%',  label: 'BENGALURU DIGITAL SHARE' },
      { val: '48%',  label: 'STUDENT DIGITAL USAGE' },
      { val: '0.74', label: 'LOGIN–BORROW CORRELATION' },
    ]
  },
  {
    tag: 'Scene 6 of 6',
    title: 'Recommendations to Boost Circulation & Reduce Overdues',
    body: 'Based on the annual review, the following actions are recommended:',
    bullets: [
      'Roll out automated SMS/email reminders 3 days before due date across all 6 branches',
      'Launch monthly Fine Waiver Drives for members who return 5+ books on time consecutively',
      'Expand Audio Book catalogue by 30% to meet growing Senior member demand',
      'Set up branch-level Cognos Dashboard kiosks for real-time librarian monitoring',
      'Create a Student Digital Pass programme to convert Guest members to Premium subscriptions',
      'Target Chennai and Mumbai Fiction sections for proactive inventory and overdue management',
    ],
    metrics: [
      { val: '−30%', label: 'OVERDUE TARGET' },
      { val: '+25%', label: 'DIGITAL ADOPTION GOAL' },
      { val: 'Q2',   label: 'IMPLEMENTATION BY' },
      { val: '6',    label: 'BRANCHES COVERED' },
    ]
  },
];

let currentScene = 0;

function renderScene() {
  const s = scenes[currentScene];
  let html = `
    <div class="sc-tag">${s.tag}</div>
    <div class="sc-title">${s.title}</div>
    <div class="sc-body">
      <p>${s.body}</p>
      ${s.bullets ? '<ul>' + s.bullets.map(b => `<li>${b}</li>`).join('') + '</ul>' : ''}
    </div>
    <div class="sc-metrics">
      ${s.metrics.map(m => `
        <div class="sc-metric">
          <div class="sc-mval">${m.val}</div>
          <div class="sc-mlabel">${m.label}</div>
        </div>`).join('')}
    </div>`;
  document.getElementById('storyStage').innerHTML = html;

  const dots = document.getElementById('sDots');
  dots.innerHTML = scenes.map((_, i) =>
    `<div class="s-dot ${i === currentScene ? 'active' : ''}" onclick="goScene(${i})"></div>`
  ).join('');
}

function changeScene(dir) {
  currentScene = Math.max(0, Math.min(scenes.length - 1, currentScene + dir));
  renderScene();
  const stage = document.getElementById('storyStage');
  stage.style.animation = 'none';
  requestAnimationFrame(() => { stage.style.animation = ''; });
}

function goScene(i) { currentScene = i; renderScene(); }

renderScene();

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
