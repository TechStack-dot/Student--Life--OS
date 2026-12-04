/**
 * STUDENT LIFE OS — Core Application Logic
 * Pure Vanilla JavaScript with LocalStorage persistence and Chart.js visualizations.
 */

const STORAGE_KEY = 'student_life_os_state_v1';
const DAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const CATEGORY_COLORS = {
  'Food & Canteen': '#4D6B43',
  Education: '#8FAF83',
  Transportation: '#E8C75A',
  Shopping: '#C5D6A5',
  Entertainment: '#A39B74',
  Other: '#737D69',
};

/**
 * Returns a fresh copy of the default realistic student demo data.
 * Initial totals align with:
 * - Total Balance: ₹14,850 (Income ₹21,000 - Expenses ₹6,150)
 * - Daily Tasks: 5/7 completed
 * - Active Goals: 4
 * - Study Streak: 18 Days
 */
function getDefaultState() {
  const todayStr = getTodayISO();
  const currentMonthPrefix = todayStr.slice(0, 7);

  return {
    profile: {
      name: 'Vishal Mishra',
      academic: 'B.Tech CSE | Semester I',
      monthlyBudget: 10000,
    },
    notificationsRead: false,
    tasks: [
      {
        id: 't1',
        title: 'Revise Java OOP & Inheritance Notes',
        description: 'Review polymorphism examples and solve 3 practice snippets.',
        dueDate: todayStr,
        priority: 'High',
        category: 'Academics',
        completed: true,
      },
      {
        id: 't2',
        title: 'Solve 3 Array & Two-Pointer Problems',
        description: 'Practice sliding window and prefix sum problems on LeetCode.',
        dueDate: todayStr,
        priority: 'High',
        category: 'Coding',
        completed: true,
      },
      {
        id: 't3',
        title: 'Prepare Innovation Carnival Pitch Outline',
        description: 'Finalize problem statement, feature flow, and architecture slides.',
        dueDate: todayStr,
        priority: 'High',
        category: 'Project',
        completed: false,
      },
      {
        id: 't4',
        title: 'Complete Discrete Math Tutorial Sheet 4',
        description: 'Finish graph theory and recurrence relation exercises.',
        dueDate: todayStr,
        priority: 'Medium',
        category: 'Academics',
        completed: true,
      },
      {
        id: 't5',
        title: 'Refactor Personal Portfolio Responsive Navbar',
        description: 'Improve mobile drawer spacing and keyboard focus states.',
        dueDate: todayStr,
        priority: 'Medium',
        category: 'Project',
        completed: true,
      },
      {
        id: 't6',
        title: 'Read Chapter 3 of Clean Code',
        description: 'Take concise summary notes on small functions and naming.',
        dueDate: todayStr,
        priority: 'Low',
        category: 'Personal',
        completed: true,
      },
      {
        id: 't7',
        title: 'Organize Physics Lab Record Diagrams',
        description: 'Label observation tables before Friday afternoon lab.',
        dueDate: todayStr,
        priority: 'Medium',
        category: 'Exam Prep',
        completed: false,
      },
    ],
    transactions: [
      {
        id: 'tx1',
        type: 'income',
        description: 'Monthly Family Allowance',
        amount: 15000,
        category: 'Income',
        date: `${currentMonthPrefix}-01`,
      },
      {
        id: 'tx2',
        type: 'income',
        description: 'UI Design Freelance Micro-Project',
        amount: 6000,
        category: 'Income',
        date: `${currentMonthPrefix}-02`,
      },
      {
        id: 'tx3',
        type: 'expense',
        description: 'DSA & Java Reference Textbooks',
        amount: 1650,
        category: 'Education',
        date: `${currentMonthPrefix}-02`,
      },
      {
        id: 'tx4',
        type: 'expense',
        description: 'Campus Canteen Weekly Meals',
        amount: 1850,
        category: 'Food & Canteen',
        date: `${currentMonthPrefix}-03`,
      },
      {
        id: 'tx5',
        type: 'expense',
        description: 'Metro & Bus Monthly Student Pass',
        amount: 850,
        category: 'Transportation',
        date: `${currentMonthPrefix}-03`,
      },
      {
        id: 'tx6',
        type: 'expense',
        description: 'Desk Lamp & Stationery Supplies',
        amount: 950,
        category: 'Shopping',
        date: `${currentMonthPrefix}-04`,
      },
      {
        id: 'tx7',
        type: 'expense',
        description: 'Weekend Cinema & Coffee with Friends',
        amount: 550,
        category: 'Entertainment',
        date: `${currentMonthPrefix}-04`,
      },
      {
        id: 'tx8',
        type: 'expense',
        description: 'Hostel Laundry & Printing',
        amount: 300,
        category: 'Other',
        date: todayStr,
      },
    ],
    goals: [
      {
        id: 'g1',
        title: 'Complete Java Programming',
        description: 'Master OOP, Collections Framework, Exception Handling, and File I/O.',
        targetDate: '2026-12-28',
        progress: 70,
      },
      {
        id: 'g2',
        title: 'Solve 100 DSA Questions',
        description: 'Cover Arrays, Strings, Linked Lists, Stacks, Queues, and Trees.',
        targetDate: '2027-01-20',
        progress: 45,
      },
      {
        id: 'g3',
        title: 'Build Personal Portfolio',
        description: 'Design and deploy a responsive showcase site with 3 live student projects.',
        targetDate: '2026-12-22',
        progress: 65,
      },
      {
        id: 'g4',
        title: 'Learn Web Development',
        description: 'Build strong fundamentals in HTML5, CSS3, DOM manipulation, and APIs.',
        targetDate: '2027-01-10',
        progress: 35,
      },
    ],
    habits: [
      {
        id: 'h1',
        name: 'Wake up early (6:30 AM)',
        priorStreak: 9,
        days: [true, true, true, true, true, false, false],
      },
      {
        id: 'h2',
        name: 'Study programming',
        priorStreak: 13,
        days: [true, true, true, true, true, false, false],
      },
      {
        id: 'h3',
        name: 'Read daily (20 mins)',
        priorStreak: 6,
        days: [true, true, false, true, true, false, false],
      },
      {
        id: 'h4',
        name: 'Exercise / Walk',
        priorStreak: 4,
        days: [true, false, true, true, false, false, false],
      },
      {
        id: 'h5',
        name: 'Drink enough water (3L)',
        priorStreak: 8,
        days: [true, true, true, true, true, false, false],
      },
    ],
    wellness: {
      sleepHours: 7.5,
      waterLiters: 2.4,
      exerciseMinutes: 35,
      studyHours: 4.5,
      mood: 'Focused',
      focusScore: 84,
      weeklyLogs: [
        { day: 'Mon', sleep: 7.5, focus: 80, study: 4.0 },
        { day: 'Tue', sleep: 7.0, focus: 76, study: 3.5 },
        { day: 'Wed', sleep: 8.0, focus: 86, study: 4.5 },
        { day: 'Thu', sleep: 7.0, focus: 82, study: 4.0 },
        { day: 'Fri', sleep: 7.5, focus: 84, study: 4.5 },
        { day: 'Sat', sleep: 8.0, focus: 78, study: 4.0 },
        { day: 'Sun', sleep: 7.5, focus: 81, study: 4.0 },
      ],
    },
  };
}

/* ==========================================================================
   State Management & Safe LocalStorage Persistence
   ========================================================================== */

let appState = loadState();
let activeSection = 'dashboard';
let taskFilterStatus = 'all';
let taskFilterPriority = 'all';
let txFilterCategory = 'all';
let confirmCallback = null;
const chartInstances = {};

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getDefaultState();
      saveState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    const fallback = getDefaultState();
    return {
      profile: { ...fallback.profile, ...(parsed.profile || {}) },
      notificationsRead: Boolean(parsed.notificationsRead),
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : fallback.tasks,
      transactions: Array.isArray(parsed.transactions) ? parsed.transactions : fallback.transactions,
      goals: Array.isArray(parsed.goals) ? parsed.goals : fallback.goals,
      habits: Array.isArray(parsed.habits) ? parsed.habits : fallback.habits,
      wellness: { ...fallback.wellness, ...(parsed.wellness || {}) },
    };
  } catch {
    return getDefaultState();
  }
}

function saveState(stateToSave = appState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  } catch (err) {
    console.warn('LocalStorage save failed:', err);
  }
}

/* ==========================================================================
   Core Calculations (Single Source of Truth)
   ========================================================================== */

function computeMetrics() {
  // Finance calculations
  const totalIncome = appState.transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const totalExpenses = appState.transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const availableBalance = totalIncome - totalExpenses;
  const monthlyBudget = Number(appState.profile.monthlyBudget) || 10000;
  const remainingBudget = monthlyBudget - totalExpenses;
  const budgetUsagePct = monthlyBudget > 0 ? Math.min(100, Math.round((totalExpenses / monthlyBudget) * 100)) : 0;

  // Task calculations
  const totalTasks = appState.tasks.length;
  const completedTasks = appState.tasks.filter((t) => t.completed).length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Goal calculations
  const activeGoals = appState.goals.filter((g) => Number(g.progress) < 100);
  const completedGoals = appState.goals.filter((g) => Number(g.progress) >= 100);
  const avgGoalProgress =
    appState.goals.length > 0
      ? Math.round(appState.goals.reduce((sum, g) => sum + Number(g.progress || 0), 0) / appState.goals.length)
      : 0;

  // Habit calculations
  const totalHabits = appState.habits.length;
  const habitChecksTotal = appState.habits.reduce(
    (sum, h) => sum + h.days.filter(Boolean).length,
    0
  );
  const habitPossibleTotal = totalHabits * 7;
  const habitConsistency =
    habitPossibleTotal > 0 ? Math.round((habitChecksTotal / habitPossibleTotal) * 100) : 0;

  // Study streak calculated dynamically from "Study programming" habit (or best study habit)
  const studyHabit =
    appState.habits.find((h) => h.name.toLowerCase().includes('study')) || appState.habits[0];
  const studyStreak = studyHabit ? calculateHabitStreak(studyHabit) : 0;

  // Weekly productivity per day (Mon-Sun) derived from habit completion + wellness logs + task rate
  const weeklyProductivity = DAYS_SHORT.map((day, idx) => {
    const dayHabitsDone =
      totalHabits > 0 ? appState.habits.filter((h) => Boolean(h.days[idx])).length / totalHabits : 0;
    const log = (appState.wellness.weeklyLogs && appState.wellness.weeklyLogs[idx]) || {
      focus: appState.wellness.focusScore,
      study: appState.wellness.studyHours,
    };
    const score = Math.round(
      dayHabitsDone * 45 + (Number(log.focus) || 75) * 0.35 + taskCompletionRate * 0.2
    );
    return Math.min(100, Math.max(0, score));
  });

  // Overall productivity composite score (0-100)
  const overallProductivity = Math.min(
    100,
    Math.round(
      taskCompletionRate * 0.3 +
        habitConsistency * 0.25 +
        avgGoalProgress * 0.2 +
        Number(appState.wellness.focusScore || 0) * 0.25
    )
  );

  // Weekly study hours from wellness logs + today's study hours
  const weeklyStudyHours = (appState.wellness.weeklyLogs || []).reduce(
    (sum, entry) => sum + Number(entry.study || 0),
    0
  );

  // Category expense totals
  const categoryTotals = {};
  Object.keys(CATEGORY_COLORS).forEach((cat) => {
    categoryTotals[cat] = 0;
  });
  appState.transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      const cat = CATEGORY_COLORS[t.category] !== undefined ? t.category : 'Other';
      categoryTotals[cat] += Number(t.amount || 0);
    });

  return {
    totalIncome,
    totalExpenses,
    availableBalance,
    monthlyBudget,
    remainingBudget,
    budgetUsagePct,
    totalTasks,
    completedTasks,
    taskCompletionRate,
    activeGoals,
    completedGoals,
    avgGoalProgress,
    totalHabits,
    habitConsistency,
    studyStreak,
    weeklyProductivity,
    overallProductivity,
    weeklyStudyHours,
    categoryTotals,
  };
}

function calculateHabitStreak(habit) {
  const checkedCount = (habit.days || []).filter(Boolean).length;
  return (Number(habit.priorStreak) || 0) + checkedCount;
}

/* ==========================================================================
   Formatting & UI Helpers
   ========================================================================== */

function formatINR(amount) {
  const num = Number(amount || 0);
  const sign = num < 0 ? '-' : '';
  return `${sign}₹${Math.abs(Math.round(num)).toLocaleString('en-IN')}`;
}

function formatDateReadable(isoDate) {
  if (!isoDate) return 'No date';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

function openConfirmModal(message, onConfirm) {
  const modal = document.getElementById('confirm-modal');
  const msgEl = document.getElementById('confirm-modal-message');
  if (!modal || !msgEl) return;
  msgEl.textContent = message;
  confirmCallback = onConfirm;
  modal.hidden = false;
}

function closeConfirmModal() {
  const modal = document.getElementById('confirm-modal');
  if (modal) modal.hidden = true;
  confirmCallback = null;
}

/* ==========================================================================
   Navigation & Global Header
   ========================================================================== */

function switchSection(sectionId) {
  const validSections = [
    'dashboard',
    'planner',
    'finance',
    'goals',
    'habits',
    'wellness',
    'reports',
    'about',
  ];
  if (!validSections.includes(sectionId)) return;
  activeSection = sectionId;

  document.querySelectorAll('.page-section').forEach((sec) => {
    const isMatch = sec.id === `section-${sectionId}`;
    sec.hidden = !isMatch;
    sec.classList.toggle('is-active', isMatch);
  });

  document.querySelectorAll('.sidebar-nav .nav-item').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.section === sectionId);
  });

  closeMobileSidebar();

  // Render charts cleanly when switching to views containing canvases
  if (sectionId === 'dashboard') {
    renderDashboardCharts(computeMetrics());
  } else if (sectionId === 'finance') {
    renderFinanceChart(computeMetrics());
  } else if (sectionId === 'wellness') {
    renderWellnessChart();
  } else if (sectionId === 'reports') {
    renderReportsSection(computeMetrics());
  }
}

function closeMobileSidebar() {
  document.getElementById('sidebar')?.classList.remove('is-open');
  document.getElementById('sidebar-backdrop')?.classList.remove('is-open');
}

function renderTopbarAndProfile() {
  const dateEl = document.getElementById('topbar-current-date');
  if (dateEl) {
    const now = new Date();
    dateEl.textContent = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  const fullName = appState.profile.name || 'Vishal Mishra';
  const firstName = fullName.trim().split(/\s+/)[0] || 'Vishal';
  const academic = appState.profile.academic || 'B.Tech CSE | Semester I';

  document.querySelectorAll('[data-profile-name]').forEach((el) => {
    el.textContent = fullName;
  });
  document.querySelectorAll('[data-profile-firstname]').forEach((el) => {
    el.textContent = firstName;
  });
  document.querySelectorAll('[data-profile-academic-full]').forEach((el) => {
    el.textContent = academic;
  });
  document.querySelectorAll('[data-profile-academic]').forEach((el) => {
    el.textContent = academic.replace('|', '·').replace('Semester', 'Sem');
  });

  renderNotifications();
}

function renderNotifications() {
  const metrics = computeMetrics();
  const listEl = document.getElementById('notification-list');
  const countEl = document.getElementById('notification-count');
  if (!listEl || !countEl) return;

  const items = [];
  const pendingTasks = appState.tasks.filter((t) => !t.completed);
  if (pendingTasks.length > 0) {
    items.push({
      title: `${pendingTasks.length} pending task${pendingTasks.length > 1 ? 's' : ''} in Daily Planner`,
      meta: `Top priority: ${pendingTasks[0].title}`,
      section: 'planner',
    });
  }
  if (metrics.remainingBudget < 4500) {
    items.push({
      title: 'Monthly budget check-in',
      meta: `${formatINR(metrics.remainingBudget)} remaining of ${formatINR(metrics.monthlyBudget)} cap`,
      section: 'finance',
    });
  }
  const uncheckedHabits = appState.habits.filter((h) => !h.days[4]).length;
  if (uncheckedHabits > 0) {
    items.push({
      title: `${uncheckedHabits} habit${uncheckedHabits > 1 ? 's' : ''} awaiting check-in`,
      meta: `Keep your ${metrics.studyStreak}-day study streak going`,
      section: 'habits',
    });
  }

  const unreadCount = appState.notificationsRead ? 0 : items.length;
  countEl.textContent = String(unreadCount);
  countEl.hidden = unreadCount === 0;

  if (items.length === 0) {
    listEl.innerHTML = `<li class="notification-item"><div class="notification-item-title">All caught up</div><div class="notification-item-meta">No urgent reminders right now.</div></li>`;
    return;
  }

  listEl.innerHTML = items
    .map(
      (item) => `
      <li class="notification-item">
        <button type="button" class="text-link-btn" data-notif-nav="${item.section}" style="text-align:left; white-space:normal;">
          <div class="notification-item-title">${escapeHTML(item.title)}</div>
          <div class="notification-item-meta">${escapeHTML(item.meta)}</div>
        </button>
      </li>
    `
    )
    .join('');

  listEl.querySelectorAll('[data-notif-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('notification-popover').hidden = true;
      switchSection(btn.dataset.notifNav);
    });
  });
}

/* ==========================================================================
   Global Search
   ========================================================================== */

function handleGlobalSearch(query) {
  const dropdown = document.getElementById('global-search-results');
  if (!dropdown) return;
  const q = query.trim().toLowerCase();

  if (!q) {
    dropdown.hidden = true;
    dropdown.innerHTML = '';
    return;
  }

  const results = [];
  appState.tasks.forEach((t) => {
    if (t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) {
      results.push({ title: t.title, type: `Task · ${t.category}`, section: 'planner' });
    }
  });
  appState.goals.forEach((g) => {
    if (g.title.toLowerCase().includes(q) || g.description.toLowerCase().includes(q)) {
      results.push({ title: g.title, type: `Goal · ${g.progress}%`, section: 'goals' });
    }
  });
  appState.transactions.forEach((tx) => {
    if (tx.description.toLowerCase().includes(q) || tx.category.toLowerCase().includes(q)) {
      results.push({
        title: tx.description,
        type: `${tx.type === 'income' ? 'Income' : 'Expense'} · ${formatINR(tx.amount)}`,
        section: 'finance',
      });
    }
  });
  appState.habits.forEach((h) => {
    if (h.name.toLowerCase().includes(q)) {
      results.push({ title: h.name, type: 'Habit', section: 'habits' });
    }
  });

  dropdown.hidden = false;
  if (results.length === 0) {
    dropdown.innerHTML = `<div class="search-empty">No matching items for "${escapeHTML(query)}"</div>`;
    return;
  }

  dropdown.innerHTML = results
    .slice(0, 7)
    .map(
      (r) => `
      <button type="button" class="search-result-item" data-search-section="${r.section}">
        <span class="search-result-title">${escapeHTML(r.title)}</span>
        <span class="search-result-type">${escapeHTML(r.type)}</span>
      </button>
    `
    )
    .join('');

  dropdown.querySelectorAll('.search-result-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      dropdown.hidden = true;
      document.getElementById('global-search-input').value = '';
      switchSection(btn.dataset.searchSection);
    });
  });
}

/* ==========================================================================
   Chart.js Helper + Pure Canvas Fallback
   ========================================================================== */

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

function drawFallbackBarChart(canvas, labels, data, barColor) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  const width = Math.max(260, rect.width || 480);
  const height = Math.max(180, rect.height || 240);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  const padL = 36;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = Math.max(100, ...data);
  const step = plotW / labels.length;
  const barW = Math.min(34, step * 0.56);

  ctx.strokeStyle = '#E4E0CD';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - padR, y);
    ctx.stroke();
  }

  labels.forEach((label, idx) => {
    const val = data[idx] || 0;
    const h = (val / maxVal) * plotH;
    const x = padL + idx * step + (step - barW) / 2;
    const y = padT + plotH - h;

    ctx.fillStyle = barColor;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h, 5);
    ctx.fill();

    ctx.fillStyle = '#5F6956';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, x + barW / 2, height - 10);
  });
}

function renderBarChart(canvasId, labels, datasets, maxY = 100) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  if (typeof window.Chart === 'undefined') {
    drawFallbackBarChart(canvas, labels, datasets[0].data, datasets[0].backgroundColor || '#4D6B43');
    return;
  }

  destroyChart(canvasId);
  chartInstances[canvasId] = new window.Chart(canvas, {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: datasets.length > 1,
          labels: { color: '#243629', font: { family: 'Inter', size: 12 } },
        },
        tooltip: {
          backgroundColor: '#243629',
          titleColor: '#FFFDF4',
          bodyColor: '#FFFDF4',
          padding: 10,
          cornerRadius: 8,
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#5F6956', font: { family: 'Inter', size: 12 } },
        },
        y: {
          beginAtZero: true,
          suggestedMax: maxY,
          grid: { color: '#E4E0CD' },
          ticks: { color: '#5F6956', font: { family: 'Manrope', size: 11 } },
        },
      },
    },
  });
}

function renderDoughnutChart(canvasId, labels, values, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  if (typeof window.Chart === 'undefined') {
    drawFallbackBarChart(canvas, labels, values, '#8FAF83');
    return;
  }

  destroyChart(canvasId);
  chartInstances[canvasId] = new window.Chart(canvas, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: colors,
          borderColor: '#FFFDF4',
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '64%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#243629',
          titleColor: '#FFFDF4',
          bodyColor: '#FFFDF4',
          callbacks: {
            label: (ctx) => `${ctx.label}: ${formatINR(ctx.raw)}`,
          },
        },
      },
    },
  });
}

/* ==========================================================================
   1. Dashboard Rendering
   ========================================================================== */

function renderDashboard(metrics) {
  document.getElementById('dash-total-balance').textContent = formatINR(metrics.availableBalance);
  document.getElementById('dash-balance-sub').textContent = `Income ${formatINR(
    metrics.totalIncome
  )} minus expenses`;
  const balanceRatio =
    metrics.totalIncome > 0
      ? Math.max(0, Math.min(100, Math.round((metrics.availableBalance / metrics.totalIncome) * 100)))
      : 0;
  document.getElementById('dash-balance-bar').style.width = `${balanceRatio}%`;

  document.getElementById('dash-monthly-expenses').textContent = formatINR(metrics.totalExpenses);
  document.getElementById('dash-expenses-sub').textContent = `${metrics.budgetUsagePct}% of ${formatINR(
    metrics.monthlyBudget
  )} budget used`;
  document.getElementById('dash-expenses-bar').style.width = `${metrics.budgetUsagePct}%`;

  document.getElementById('dash-daily-tasks').textContent = `${metrics.completedTasks}/${metrics.totalTasks}`;
  document.getElementById('dash-tasks-sub').textContent = `${metrics.taskCompletionRate}% daily plan completed`;
  document.getElementById('dash-tasks-bar').style.width = `${metrics.taskCompletionRate}%`;

  document.getElementById('dash-active-goals').textContent = String(metrics.activeGoals.length);
  document.getElementById('dash-goals-sub').textContent = `Avg. ${metrics.avgGoalProgress}% milestone progress`;
  document.getElementById('dash-goals-bar').style.width = `${metrics.avgGoalProgress}%`;

  document.getElementById('dash-study-streak').textContent = `${metrics.studyStreak} Days`;
  document.getElementById('dash-streak-sub').textContent = `${metrics.habitConsistency}% weekly habit consistency`;
  document.getElementById('dash-streak-bar').style.width = `${Math.min(100, metrics.studyStreak * 4)}%`;

  // Productivity Score Ring
  const scoreEl = document.getElementById('overall-productivity-score');
  const arcEl = document.getElementById('overall-score-arc');
  if (scoreEl && arcEl) {
    scoreEl.textContent = String(metrics.overallProductivity);
    const circumference = 2 * Math.PI * 56;
    const offset = circumference - (metrics.overallProductivity / 100) * circumference;
    arcEl.style.strokeDashoffset = String(offset);
  }

  // Score breakdown
  const breakdownEl = document.getElementById('score-breakdown-list');
  if (breakdownEl) {
    breakdownEl.innerHTML = `
      <div class="breakdown-row">
        <span class="breakdown-label">Task Completion</span>
        <span class="breakdown-value tabular-nums">${metrics.taskCompletionRate}%</span>
      </div>
      <div class="breakdown-row">
        <span class="breakdown-label">Habit Consistency</span>
        <span class="breakdown-value tabular-nums">${metrics.habitConsistency}%</span>
      </div>
      <div class="breakdown-row">
        <span class="breakdown-label">Goal Progress</span>
        <span class="breakdown-value tabular-nums">${metrics.avgGoalProgress}%</span>
      </div>
      <div class="breakdown-row">
        <span class="breakdown-label">Focus Score</span>
        <span class="breakdown-value tabular-nums">${appState.wellness.focusScore}/100</span>
      </div>
    `;
  }

  // Priority Queue
  const priorityListEl = document.getElementById('dash-priority-tasks');
  if (priorityListEl) {
    const pending = appState.tasks.filter((t) => !t.completed).slice(0, 4);
    if (pending.length === 0) {
      priorityListEl.innerHTML = `<div class="empty-state"><div class="empty-state-title">All tasks completed</div><div class="empty-state-desc">Add a new task in Daily Planner to queue up your next block.</div></div>`;
    } else {
      priorityListEl.innerHTML = pending
        .map(
          (t) => `
          <div class="compact-row">
            <div class="compact-row-main">
              <div class="compact-row-title">${escapeHTML(t.title)}</div>
              <div class="compact-row-meta">${escapeHTML(t.category)} · Due ${formatDateReadable(t.dueDate)}</div>
            </div>
            <span class="compact-row-value priority-${t.priority.toLowerCase()}">${escapeHTML(t.priority)}</span>
          </div>
        `
        )
        .join('');
    }
  }

  // Recent Activity
  const activityEl = document.getElementById('dash-recent-activity');
  if (activityEl) {
    const recentTx = [...appState.transactions]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 4);
    if (recentTx.length === 0) {
      activityEl.innerHTML = `<div class="empty-state"><div class="empty-state-title">No transactions yet</div><div class="empty-state-desc">Log an expense or allowance in Personal Finance.</div></div>`;
    } else {
      activityEl.innerHTML = recentTx
        .map(
          (tx) => `
          <div class="compact-row">
            <div class="compact-row-main">
              <div class="compact-row-title">${escapeHTML(tx.description)}</div>
              <div class="compact-row-meta">${escapeHTML(tx.category)} · ${formatDateReadable(tx.date)}</div>
            </div>
            <span class="compact-row-value tabular-nums ${tx.type === 'income' ? 'amount-income' : 'amount-expense'}">
              ${tx.type === 'income' ? '+' : '-'}${formatINR(tx.amount)}
            </span>
          </div>
        `
        )
        .join('');
    }
  }

  if (activeSection === 'dashboard') {
    renderDashboardCharts(metrics);
  }
}

function renderDashboardCharts(metrics) {
  renderBarChart(
    'dashboard-productivity-chart',
    DAYS_SHORT,
    [
      {
        label: 'Productivity Index',
        data: metrics.weeklyProductivity,
        backgroundColor: metrics.weeklyProductivity.map((v, i) => (i === 4 ? '#E8C75A' : '#8FAF83')),
        hoverBackgroundColor: '#4D6B43',
        borderRadius: 6,
        barThickness: 28,
      },
    ],
    100
  );
}

/* ==========================================================================
   2. Daily Planner Module
   ========================================================================== */

function renderPlanner(metrics) {
  document.getElementById('planner-completion-text').textContent = `${metrics.taskCompletionRate}% Completed (${metrics.completedTasks}/${metrics.totalTasks})`;
  document.getElementById('planner-completion-bar').style.width = `${metrics.taskCompletionRate}%`;

  const container = document.getElementById('task-list-container');
  if (!container) return;

  const filtered = appState.tasks.filter((task) => {
    const matchesStatus =
      taskFilterStatus === 'all' ||
      (taskFilterStatus === 'completed' && task.completed) ||
      (taskFilterStatus === 'pending' && !task.completed);
    const matchesPriority = taskFilterPriority === 'all' || task.priority === taskFilterPriority;
    return matchesStatus && matchesPriority;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-title">No tasks match this filter</div>
        <div class="empty-state-desc">Create a task on the left or switch your status filter.</div>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered
    .map(
      (task) => `
      <article class="task-item ${task.completed ? 'is-completed' : ''}">
        <div class="task-left">
          <input
            type="checkbox"
            class="custom-checkbox"
            data-toggle-task="${task.id}"
            ${task.completed ? 'checked' : ''}
            aria-label="Mark ${escapeHTML(task.title)} as ${task.completed ? 'pending' : 'completed'}"
          />
          <div class="task-body">
            <div class="task-title-text">${escapeHTML(task.title)}</div>
            ${task.description ? `<p class="task-desc-text">${escapeHTML(task.description)}</p>` : ''}
            <div class="task-meta-line">
              <span class="priority-text priority-${task.priority.toLowerCase()}">${escapeHTML(task.priority)} Priority</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHTML(task.category)}</span>
              <span aria-hidden="true">·</span>
              <span>Due ${formatDateReadable(task.dueDate)}</span>
            </div>
          </div>
        </div>
        <div class="row-actions">
          <button type="button" class="action-mini-btn" data-edit-task="${task.id}">Edit</button>
          <button type="button" class="action-mini-btn is-danger" data-delete-task="${task.id}">Delete</button>
        </div>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('[data-toggle-task]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const task = appState.tasks.find((t) => t.id === cb.dataset.toggleTask);
      if (!task) return;
      task.completed = cb.checked;
      saveState();
      renderAll();
      showToast(task.completed ? 'Task marked completed' : 'Task moved back to pending');
    });
  });

  container.querySelectorAll('[data-edit-task]').forEach((btn) => {
    btn.addEventListener('click', () => startEditTask(btn.dataset.editTask));
  });

  container.querySelectorAll('[data-delete-task]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const task = appState.tasks.find((t) => t.id === btn.dataset.deleteTask);
      if (!task) return;
      openConfirmModal(`Delete task "${task.title}"?`, () => {
        appState.tasks = appState.tasks.filter((t) => t.id !== task.id);
        saveState();
        renderAll();
        showToast('Task deleted');
      });
    });
  });
}

function startEditTask(taskId) {
  const task = appState.tasks.find((t) => t.id === taskId);
  if (!task) return;
  document.getElementById('task-edit-id').value = task.id;
  document.getElementById('task-title').value = task.title;
  document.getElementById('task-desc').value = task.description || '';
  document.getElementById('task-due').value = task.dueDate;
  document.getElementById('task-priority').value = task.priority;
  document.getElementById('task-category').value = task.category;
  document.getElementById('task-form-title').textContent = 'Edit Task';
  document.getElementById('task-submit-btn').textContent = 'Update Task';
  document.getElementById('task-cancel-edit-btn').hidden = false;
  document.getElementById('task-title').focus();
}

function resetTaskForm() {
  document.getElementById('task-edit-id').value = '';
  document.getElementById('task-form').reset();
  document.getElementById('task-due').value = getTodayISO();
  document.getElementById('task-priority').value = 'Medium';
  document.getElementById('task-form-title').textContent = 'Add New Task';
  document.getElementById('task-submit-btn').textContent = 'Save Task';
  document.getElementById('task-cancel-edit-btn').hidden = true;
  document.getElementById('task-form-error').hidden = true;
}

/* ==========================================================================
   3. Personal Finance Module
   ========================================================================== */

function renderFinance(metrics) {
  document.getElementById('fin-balance').textContent = formatINR(metrics.availableBalance);
  document.getElementById('fin-income').textContent = formatINR(metrics.totalIncome);
  document.getElementById('fin-expenses').textContent = formatINR(metrics.totalExpenses);
  document.getElementById('fin-remaining-budget').textContent = formatINR(metrics.remainingBudget);
  document.getElementById('fin-budget-sub').textContent = `Monthly cap: ${formatINR(metrics.monthlyBudget)}`;

  // Category Breakdown List
  const catListEl = document.getElementById('finance-category-list');
  if (catListEl) {
    const entries = Object.entries(metrics.categoryTotals).filter(([, val]) => val > 0);
    if (entries.length === 0) {
      catListEl.innerHTML = `<div class="empty-state"><div class="empty-state-title">No expenses recorded</div><div class="empty-state-desc">Add an expense to see category percentages.</div></div>`;
    } else {
      catListEl.innerHTML = entries
        .sort((a, b) => b[1] - a[1])
        .map(([cat, amount]) => {
          const pct = metrics.totalExpenses > 0 ? Math.round((amount / metrics.totalExpenses) * 100) : 0;
          return `
            <div class="cat-row">
              <div class="cat-row-top">
                <span class="cat-name">${escapeHTML(cat)}</span>
                <span class="cat-amount tabular-nums">${formatINR(amount)} (${pct}%)</span>
              </div>
              <div class="cat-bar-track">
                <div class="cat-bar-fill" style="width: ${pct}%; background-color: ${CATEGORY_COLORS[cat]};"></div>
              </div>
            </div>
          `;
        })
        .join('');
    }
  }

  // Transaction Table
  const tbody = document.getElementById('tx-table-body');
  if (tbody) {
    const filteredTx = [...appState.transactions]
      .filter((tx) => {
        if (txFilterCategory === 'all') return true;
        if (txFilterCategory === 'Income') return tx.type === 'income';
        return tx.category === txFilterCategory && tx.type === 'expense';
      })
      .sort((a, b) => b.date.localeCompare(a.date));

    if (filteredTx.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5"><div class="empty-state"><div class="empty-state-title">No matching transactions</div><div class="empty-state-desc">Record an income or expense entry to populate your ledger.</div></div></td></tr>`;
    } else {
      tbody.innerHTML = filteredTx
        .map(
          (tx) => `
          <tr>
            <td><strong>${escapeHTML(tx.description)}</strong></td>
            <td>${escapeHTML(tx.type === 'income' ? 'Income' : tx.category)}</td>
            <td class="tabular-nums">${formatDateReadable(tx.date)}</td>
            <td class="text-right tabular-nums ${tx.type === 'income' ? 'amount-income' : 'amount-expense'}">
              ${tx.type === 'income' ? '+' : '-'}${formatINR(tx.amount)}
            </td>
            <td class="text-right">
              <div class="row-actions" style="justify-content:flex-end;">
                <button type="button" class="action-mini-btn" data-edit-tx="${tx.id}">Edit</button>
                <button type="button" class="action-mini-btn is-danger" data-delete-tx="${tx.id}">Delete</button>
              </div>
            </td>
          </tr>
        `
        )
        .join('');

      tbody.querySelectorAll('[data-edit-tx]').forEach((btn) => {
        btn.addEventListener('click', () => startEditTx(btn.dataset.editTx));
      });

      tbody.querySelectorAll('[data-delete-tx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tx = appState.transactions.find((t) => t.id === btn.dataset.deleteTx);
          if (!tx) return;
          openConfirmModal(`Delete transaction "${tx.description}" (${formatINR(tx.amount)})?`, () => {
            appState.transactions = appState.transactions.filter((t) => t.id !== tx.id);
            saveState();
            renderAll();
            showToast('Transaction deleted');
          });
        });
      });
    }
  }

  if (activeSection === 'finance') {
    renderFinanceChart(metrics);
  }
}

function renderFinanceChart(metrics) {
  const entries = Object.entries(metrics.categoryTotals).filter(([, val]) => val > 0);
  const labels = entries.length ? entries.map(([cat]) => cat) : ['No Expenses'];
  const values = entries.length ? entries.map(([, val]) => val) : [1];
  const colors = entries.length ? entries.map(([cat]) => CATEGORY_COLORS[cat]) : ['#E4E0CD'];
  renderDoughnutChart('finance-category-chart', labels, values, colors);
}

function setTxFormType(type) {
  document.getElementById('tx-type').value = type;
  document.querySelectorAll('[data-tx-type]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.txType === type);
  });
  const catGroup = document.getElementById('tx-category-group');
  if (catGroup) catGroup.hidden = type === 'income';
  const isEditing = Boolean(document.getElementById('tx-edit-id').value);
  document.getElementById('tx-submit-btn').textContent = isEditing
    ? 'Update Transaction'
    : type === 'income'
    ? 'Add Income'
    : 'Add Expense';
}

function startEditTx(txId) {
  const tx = appState.transactions.find((t) => t.id === txId);
  if (!tx) return;
  document.getElementById('tx-edit-id').value = tx.id;
  setTxFormType(tx.type);
  document.getElementById('tx-desc').value = tx.description;
  document.getElementById('tx-amount').value = tx.amount;
  document.getElementById('tx-date').value = tx.date;
  if (tx.type === 'expense') {
    document.getElementById('tx-category').value = tx.category;
  }
  document.getElementById('tx-form-title').textContent = 'Edit Transaction';
  document.getElementById('tx-submit-btn').textContent = 'Update Transaction';
  document.getElementById('tx-cancel-edit-btn').hidden = false;
  document.getElementById('tx-desc').focus();
}

function resetTxForm() {
  document.getElementById('tx-edit-id').value = '';
  document.getElementById('tx-form').reset();
  document.getElementById('tx-date').value = getTodayISO();
  setTxFormType('expense');
  document.getElementById('tx-form-title').textContent = 'Record Transaction';
  document.getElementById('tx-cancel-edit-btn').hidden = true;
  document.getElementById('tx-form-error').hidden = true;
}

/* ==========================================================================
   4. Goal Management Module
   ========================================================================== */

function renderGoals(metrics) {
  document.getElementById('active-goals-count').textContent = String(metrics.activeGoals.length);
  document.getElementById('completed-goals-count').textContent = String(metrics.completedGoals.length);

  renderGoalList('active-goals-list', metrics.activeGoals, false);
  renderGoalList('completed-goals-list', metrics.completedGoals, true);
}

function renderGoalList(containerId, goals, isCompletedList) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (goals.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-title">${isCompletedList ? 'No completed goals yet' : 'No active goals'}</div>
        <div class="empty-state-desc">${
          isCompletedList
            ? 'Goals reaching 100% progress will appear here automatically.'
            : 'Create a new study or career milestone using the form.'
        }</div>
      </div>
    `;
    return;
  }

  container.innerHTML = goals
    .map(
      (goal) => `
      <article class="goal-row">
        <div class="goal-header">
          <div>
            <h3 class="goal-title">${escapeHTML(goal.title)}</h3>
            ${goal.description ? `<p class="goal-desc">${escapeHTML(goal.description)}</p>` : ''}
          </div>
          <span class="tabular-nums" style="font-weight:700;">${goal.progress}%</span>
        </div>
        <div class="goal-progress-row">
          <div class="goal-bar-track">
            <div class="goal-bar-fill ${goal.progress >= 100 ? 'is-done' : ''}" style="width: ${goal.progress}%;"></div>
          </div>
        </div>
        <div class="goal-footer">
          <span class="goal-meta">Target: ${formatDateReadable(goal.targetDate)}</span>
          <div class="goal-step-controls">
            <button type="button" class="action-mini-btn" data-goal-step="${goal.id}" data-delta="-10">-10%</button>
            <button type="button" class="action-mini-btn" data-goal-step="${goal.id}" data-delta="10">+10%</button>
            <button type="button" class="action-mini-btn" data-edit-goal="${goal.id}">Edit</button>
            <button type="button" class="action-mini-btn is-danger" data-delete-goal="${goal.id}">Delete</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('[data-goal-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = appState.goals.find((g) => g.id === btn.dataset.goalStep);
      if (!goal) return;
      const delta = Number(btn.dataset.delta);
      goal.progress = Math.max(0, Math.min(100, Number(goal.progress) + delta));
      saveState();
      renderAll();
      showToast(goal.progress === 100 ? `Goal "${goal.title}" completed!` : `Updated progress to ${goal.progress}%`);
    });
  });

  container.querySelectorAll('[data-edit-goal]').forEach((btn) => {
    btn.addEventListener('click', () => startEditGoal(btn.dataset.editGoal));
  });

  container.querySelectorAll('[data-delete-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const goal = appState.goals.find((g) => g.id === btn.dataset.deleteGoal);
      if (!goal) return;
      openConfirmModal(`Delete goal "${goal.title}"?`, () => {
        appState.goals = appState.goals.filter((g) => g.id !== goal.id);
        saveState();
        renderAll();
        showToast('Goal deleted');
      });
    });
  });
}

function startEditGoal(goalId) {
  const goal = appState.goals.find((g) => g.id === goalId);
  if (!goal) return;
  document.getElementById('goal-edit-id').value = goal.id;
  document.getElementById('goal-title').value = goal.title;
  document.getElementById('goal-desc').value = goal.description || '';
  document.getElementById('goal-date').value = goal.targetDate;
  document.getElementById('goal-progress').value = goal.progress;
  document.getElementById('goal-progress-output').textContent = `${goal.progress}%`;
  document.getElementById('goal-form-title').textContent = 'Edit Goal';
  document.getElementById('goal-submit-btn').textContent = 'Update Goal';
  document.getElementById('goal-cancel-edit-btn').hidden = false;
  document.getElementById('goal-title').focus();
}

function resetGoalForm() {
  document.getElementById('goal-edit-id').value = '';
  document.getElementById('goal-form').reset();
  document.getElementById('goal-date').value = getTodayISO();
  document.getElementById('goal-progress').value = 25;
  document.getElementById('goal-progress-output').textContent = '25%';
  document.getElementById('goal-form-title').textContent = 'Create New Goal';
  document.getElementById('goal-submit-btn').textContent = 'Save Goal';
  document.getElementById('goal-cancel-edit-btn').hidden = true;
  document.getElementById('goal-form-error').hidden = true;
}

/* ==========================================================================
   5. Habit Tracker Module
   ========================================================================== */

function renderHabits(metrics) {
  document.getElementById('habit-weekly-summary').textContent = `${metrics.habitConsistency}% Weekly Consistency`;
  document.getElementById('habit-weekly-bar').style.width = `${metrics.habitConsistency}%`;

  const tbody = document.getElementById('habit-table-body');
  if (!tbody) return;

  if (appState.habits.length === 0) {
    tbody.innerHTML = `<tr><td colspan="11"><div class="empty-state"><div class="empty-state-title">No habits tracked</div><div class="empty-state-desc">Add a daily habit above to start building your weekly streak.</div></div></td></tr>`;
    return;
  }

  tbody.innerHTML = appState.habits
    .map((habit) => {
      const doneDays = habit.days.filter(Boolean).length;
      const pct = Math.round((doneDays / 7) * 100);
      const streak = calculateHabitStreak(habit);

      const dayCells = DAYS_SHORT.map((dayName, idx) => {
        const checked = Boolean(habit.days[idx]);
        return `
          <td class="text-center">
            <button
              type="button"
              class="habit-day-btn ${checked ? 'is-checked' : ''}"
              data-habit-id="${habit.id}"
              data-day-idx="${idx}"
              aria-pressed="${checked}"
              aria-label="${escapeHTML(habit.name)} on ${dayName}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </button>
          </td>
        `;
      }).join('');

      return `
        <tr>
          <td class="habit-name-cell">${escapeHTML(habit.name)}</td>
          ${dayCells}
          <td class="text-right tabular-nums streak-val">${streak}d</td>
          <td class="text-right tabular-nums">${pct}%</td>
          <td class="text-right">
            <button type="button" class="action-mini-btn is-danger" data-delete-habit="${habit.id}">Delete</button>
          </td>
        </tr>
      `;
    })
    .join('');

  tbody.querySelectorAll('[data-habit-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const habit = appState.habits.find((h) => h.id === btn.dataset.habitId);
      const idx = Number(btn.dataset.dayIdx);
      if (!habit || Number.isNaN(idx)) return;
      habit.days[idx] = !habit.days[idx];
      saveState();
      renderAll();
    });
  });

  tbody.querySelectorAll('[data-delete-habit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const habit = appState.habits.find((h) => h.id === btn.dataset.deleteHabit);
      if (!habit) return;
      openConfirmModal(`Remove habit "${habit.name}" from tracker?`, () => {
        appState.habits = appState.habits.filter((h) => h.id !== habit.id);
        saveState();
        renderAll();
        showToast('Habit deleted');
      });
    });
  });
}

/* ==========================================================================
   6. Student Wellness Module
   ========================================================================== */

function renderWellness() {
  const w = appState.wellness;
  document.getElementById('well-sleep-val').textContent = `${w.sleepHours} hrs`;
  document.getElementById('well-sleep-bar').style.width = `${Math.min(100, Math.round((w.sleepHours / 8) * 100))}%`;

  document.getElementById('well-water-val').textContent = `${w.waterLiters} L`;
  document.getElementById('well-water-bar').style.width = `${Math.min(100, Math.round((w.waterLiters / 3) * 100))}%`;

  document.getElementById('well-exercise-val').textContent = `${w.exerciseMinutes} min`;
  document.getElementById('well-exercise-bar').style.width = `${Math.min(100, Math.round((w.exerciseMinutes / 45) * 100))}%`;

  document.getElementById('well-mood-val').textContent = w.mood;
  document.getElementById('well-focus-val').textContent = `${w.focusScore}/100`;
  document.getElementById('well-focus-bar').style.width = `${w.focusScore}%`;

  // Sync form inputs
  document.getElementById('well-sleep-input').value = w.sleepHours;
  document.getElementById('well-water-input').value = w.waterLiters;
  document.getElementById('well-exercise-input').value = w.exerciseMinutes;
  document.getElementById('well-study-input').value = w.studyHours;
  document.getElementById('well-mood-input').value = w.mood;
  document.getElementById('well-focus-input').value = w.focusScore;
  document.getElementById('well-focus-output').textContent = String(w.focusScore);

  document.querySelectorAll('#mood-selector .mood-btn').forEach((btn) => {
    btn.classList.toggle('is-selected', btn.dataset.mood === w.mood);
  });

  // Recent History List
  const historyEl = document.getElementById('wellness-history-list');
  if (historyEl) {
    const logs = w.weeklyLogs || [];
    historyEl.innerHTML = logs
      .slice(-4)
      .reverse()
      .map(
        (entry) => `
        <div class="compact-row">
          <div class="compact-row-main">
            <div class="compact-row-title">${escapeHTML(entry.day)} Check-In</div>
            <div class="compact-row-meta">Sleep ${entry.sleep}h · Study ${entry.study}h</div>
          </div>
          <span class="compact-row-value tabular-nums">Focus ${entry.focus}/100</span>
        </div>
      `
      )
      .join('');
  }

  if (activeSection === 'wellness') {
    renderWellnessChart();
  }
}

function renderWellnessChart() {
  const logs = appState.wellness.weeklyLogs || [];
  renderBarChart(
    'wellness-trend-chart',
    logs.map((l) => l.day),
    [
      {
        label: 'Focus Score',
        data: logs.map((l) => l.focus),
        backgroundColor: '#8FAF83',
        borderRadius: 5,
      },
    ],
    100
  );
}

/* ==========================================================================
   7. Progress Reports Module
   ========================================================================== */

function renderReportsSection(metrics) {
  document.getElementById('rep-task-rate').textContent = `${metrics.taskCompletionRate}%`;
  document.getElementById('rep-task-sub').textContent = `${metrics.completedTasks} of ${metrics.totalTasks} tasks completed`;

  document.getElementById('rep-habit-rate').textContent = `${metrics.habitConsistency}%`;
  document.getElementById('rep-habit-sub').textContent = `Across ${metrics.totalHabits} tracked habits`;

  document.getElementById('rep-goal-rate').textContent = `${metrics.avgGoalProgress}%`;
  document.getElementById('rep-goal-sub').textContent = `${metrics.completedGoals.length} completed · ${metrics.activeGoals.length} active`;

  document.getElementById('rep-study-hours').textContent = `${metrics.weeklyStudyHours.toFixed(1)} hrs`;
  document.getElementById('rep-study-sub').textContent = `Current focus score: ${appState.wellness.focusScore}/100`;

  const summaryEl = document.getElementById('reports-summary-bars');
  if (summaryEl) {
    const rows = [
      { label: 'Task Completion Rate', pct: metrics.taskCompletionRate, color: '#4D6B43' },
      { label: 'Weekly Habit Consistency', pct: metrics.habitConsistency, color: '#8FAF83' },
      { label: 'Average Goal Progress', pct: metrics.avgGoalProgress, color: '#E8C75A' },
      { label: 'Student Focus Score', pct: appState.wellness.focusScore, color: '#4D6B43' },
    ];
    summaryEl.innerHTML = rows
      .map(
        (r) => `
        <div class="cat-row">
          <div class="cat-row-top">
            <span class="cat-name">${r.label}</span>
            <span class="cat-amount tabular-nums">${r.pct}%</span>
          </div>
          <div class="cat-bar-track">
            <div class="cat-bar-fill" style="width: ${r.pct}%; background-color: ${r.color};"></div>
          </div>
        </div>
      `
      )
      .join('');
  }

  if (activeSection === 'reports') {
    const logs = appState.wellness.weeklyLogs || [];
    renderBarChart(
      'reports-productivity-chart',
      DAYS_SHORT,
      [
        {
          label: 'Productivity Score',
          data: metrics.weeklyProductivity,
          backgroundColor: '#4D6B43',
          borderRadius: 5,
        },
        {
          label: 'Study Hours (×10)',
          data: logs.map((l) => Math.round(Number(l.study || 0) * 10)),
          backgroundColor: '#E8C75A',
          borderRadius: 5,
        },
      ],
      100
    );

    const catEntries = Object.entries(metrics.categoryTotals).filter(([, v]) => v > 0);
    renderBarChart(
      'reports-expense-chart',
      catEntries.length ? catEntries.map(([c]) => c) : ['No Expenses'],
      [
        {
          label: 'Monthly Expense (₹)',
          data: catEntries.length ? catEntries.map(([, v]) => v) : [0],
          backgroundColor: catEntries.length
            ? catEntries.map(([c]) => CATEGORY_COLORS[c])
            : ['#E4E0CD'],
          borderRadius: 6,
        },
      ],
      Math.max(2000, metrics.totalExpenses)
    );
  }
}

/* ==========================================================================
   Master Render & Event Listeners
   ========================================================================== */

function renderAll() {
  const metrics = computeMetrics();
  renderTopbarAndProfile();
  renderDashboard(metrics);
  renderPlanner(metrics);
  renderFinance(metrics);
  renderGoals(metrics);
  renderHabits(metrics);
  renderWellness();
  renderReportsSection(metrics);
}

function initEventListeners() {
  // Sidebar navigation
  document.querySelectorAll('[data-section], [data-quick-nav], [data-nav]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = el.dataset.section || el.dataset.quickNav || el.dataset.nav;
      if (target) {
        e.preventDefault();
        switchSection(target);
      }
    });
  });

  // Mobile sidebar drawer
  document.getElementById('sidebar-open-btn')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.add('is-open');
    document.getElementById('sidebar-backdrop')?.classList.add('is-open');
  });
  document.getElementById('sidebar-close-btn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);

  // Global search
  const searchInput = document.getElementById('global-search-input');
  searchInput?.addEventListener('input', (e) => handleGlobalSearch(e.target.value));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
      const dd = document.getElementById('global-search-results');
      if (dd) dd.hidden = true;
    }
    if (!e.target.closest('.notification-anchor')) {
      const pop = document.getElementById('notification-popover');
      if (pop) pop.hidden = true;
    }
  });

  // Notifications popover
  const notifBtn = document.getElementById('notification-btn');
  notifBtn?.addEventListener('click', () => {
    const pop = document.getElementById('notification-popover');
    if (!pop) return;
    const willOpen = pop.hidden;
    pop.hidden = !willOpen;
    notifBtn.setAttribute('aria-expanded', String(willOpen));
  });
  document.getElementById('mark-all-read-btn')?.addEventListener('click', () => {
    appState.notificationsRead = true;
    saveState();
    renderNotifications();
    showToast('Notifications marked as read');
  });

  // Daily Planner form & filters
  document.getElementById('task-due').value = getTodayISO();
  document.getElementById('task-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('task-form-error');
    const title = document.getElementById('task-title').value.trim();
    const description = document.getElementById('task-desc').value.trim();
    const dueDate = document.getElementById('task-due').value;
    const priority = document.getElementById('task-priority').value;
    const category = document.getElementById('task-category').value;
    const editId = document.getElementById('task-edit-id').value;

    if (!title) {
      errEl.textContent = 'Please enter a task title.';
      errEl.hidden = false;
      return;
    }
    if (!dueDate) {
      errEl.textContent = 'Please select a due date.';
      errEl.hidden = false;
      return;
    }

    if (editId) {
      const existing = appState.tasks.find((t) => t.id === editId);
      if (existing) {
        existing.title = title;
        existing.description = description;
        existing.dueDate = dueDate;
        existing.priority = priority;
        existing.category = category;
      }
      showToast('Task updated');
    } else {
      appState.tasks.unshift({
        id: `t_${Date.now()}`,
        title,
        description,
        dueDate,
        priority,
        category,
        completed: false,
      });
      showToast('New task added');
    }

    saveState();
    resetTaskForm();
    renderAll();
  });

  document.getElementById('task-cancel-edit-btn')?.addEventListener('click', resetTaskForm);
  document.querySelectorAll('[data-task-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      taskFilterStatus = btn.dataset.taskFilter;
      document.querySelectorAll('[data-task-filter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderPlanner(computeMetrics());
    });
  });
  document.getElementById('task-priority-filter')?.addEventListener('change', (e) => {
    taskFilterPriority = e.target.value;
    renderPlanner(computeMetrics());
  });

  // Personal Finance form & filters
  document.getElementById('tx-date').value = getTodayISO();
  document.querySelectorAll('[data-tx-type]').forEach((btn) => {
    btn.addEventListener('click', () => setTxFormType(btn.dataset.txType));
  });
  document.getElementById('tx-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('tx-form-error');
    const type = document.getElementById('tx-type').value;
    const description = document.getElementById('tx-desc').value.trim();
    const amount = Number(document.getElementById('tx-amount').value);
    const date = document.getElementById('tx-date').value;
    const category = type === 'income' ? 'Income' : document.getElementById('tx-category').value;
    const editId = document.getElementById('tx-edit-id').value;

    if (!description) {
      errEl.textContent = 'Please enter a transaction description.';
      errEl.hidden = false;
      return;
    }
    if (!amount || amount <= 0) {
      errEl.textContent = 'Please enter a valid positive amount.';
      errEl.hidden = false;
      return;
    }
    if (!date) {
      errEl.textContent = 'Please pick a transaction date.';
      errEl.hidden = false;
      return;
    }

    if (editId) {
      const existing = appState.transactions.find((t) => t.id === editId);
      if (existing) {
        existing.type = type;
        existing.description = description;
        existing.amount = amount;
        existing.date = date;
        existing.category = category;
      }
      showToast('Transaction updated');
    } else {
      appState.transactions.unshift({
        id: `tx_${Date.now()}`,
        type,
        description,
        amount,
        category,
        date,
      });
      showToast(type === 'income' ? 'Income recorded' : 'Expense recorded');
    }

    saveState();
    resetTxForm();
    renderAll();
  });

  document.getElementById('tx-cancel-edit-btn')?.addEventListener('click', resetTxForm);
  document.getElementById('tx-filter-category')?.addEventListener('change', (e) => {
    txFilterCategory = e.target.value;
    renderFinance(computeMetrics());
  });

  // Goal Management form
  document.getElementById('goal-date').value = getTodayISO();
  document.getElementById('goal-progress')?.addEventListener('input', (e) => {
    document.getElementById('goal-progress-output').textContent = `${e.target.value}%`;
  });
  document.getElementById('goal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('goal-form-error');
    const title = document.getElementById('goal-title').value.trim();
    const description = document.getElementById('goal-desc').value.trim();
    const targetDate = document.getElementById('goal-date').value;
    const progress = Number(document.getElementById('goal-progress').value);
    const editId = document.getElementById('goal-edit-id').value;

    if (!title) {
      errEl.textContent = 'Please enter a goal title.';
      errEl.hidden = false;
      return;
    }
    if (!targetDate) {
      errEl.textContent = 'Please select a target date.';
      errEl.hidden = false;
      return;
    }

    if (editId) {
      const existing = appState.goals.find((g) => g.id === editId);
      if (existing) {
        existing.title = title;
        existing.description = description;
        existing.targetDate = targetDate;
        existing.progress = progress;
      }
      showToast('Goal updated');
    } else {
      appState.goals.unshift({
        id: `g_${Date.now()}`,
        title,
        description,
        targetDate,
        progress,
      });
      showToast('Goal created');
    }

    saveState();
    resetGoalForm();
    renderAll();
  });
  document.getElementById('goal-cancel-edit-btn')?.addEventListener('click', resetGoalForm);

  // Habit Tracker add form
  document.getElementById('habit-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('habit-form-error');
    const nameInput = document.getElementById('habit-name');
    const name = nameInput.value.trim();
    if (!name) {
      errEl.textContent = 'Please enter a habit name.';
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    appState.habits.push({
      id: `h_${Date.now()}`,
      name,
      priorStreak: 0,
      days: [false, false, false, false, false, false, false],
    });
    nameInput.value = '';
    saveState();
    renderAll();
    showToast('Habit added to weekly tracker');
  });

  // Student Wellness form & quick controls
  document.querySelectorAll('#mood-selector .mood-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('well-mood-input').value = btn.dataset.mood;
      document.querySelectorAll('#mood-selector .mood-btn').forEach((b) => {
        b.classList.toggle('is-selected', b === btn);
      });
    });
  });

  document.getElementById('well-focus-input')?.addEventListener('input', (e) => {
    document.getElementById('well-focus-output').textContent = e.target.value;
  });

  document.getElementById('quick-water-btn')?.addEventListener('click', () => {
    appState.wellness.waterLiters = Math.min(8, Number((appState.wellness.waterLiters + 0.25).toFixed(2)));
    saveState();
    renderAll();
    showToast(`Water intake logged (${appState.wellness.waterLiters} L)`);
  });

  document.getElementById('wellness-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('wellness-form-error');
    const sleep = Number(document.getElementById('well-sleep-input').value);
    const water = Number(document.getElementById('well-water-input').value);
    const exercise = Number(document.getElementById('well-exercise-input').value);
    const study = Number(document.getElementById('well-study-input').value);
    const mood = document.getElementById('well-mood-input').value;
    const focus = Number(document.getElementById('well-focus-input').value);

    if (Number.isNaN(sleep) || sleep < 0 || Number.isNaN(water) || water < 0) {
      errEl.textContent = 'Please provide valid non-negative wellness numbers.';
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;

    appState.wellness.sleepHours = sleep;
    appState.wellness.waterLiters = water;
    appState.wellness.exerciseMinutes = exercise;
    appState.wellness.studyHours = study;
    appState.wellness.mood = mood;
    appState.wellness.focusScore = focus;

    // Update Friday / latest log entry so reports reflect today's edit immediately
    if (Array.isArray(appState.wellness.weeklyLogs) && appState.wellness.weeklyLogs.length >= 5) {
      appState.wellness.weeklyLogs[4] = {
        day: 'Fri',
        sleep,
        focus,
        study,
      };
    }

    saveState();
    renderAll();
    showToast('Wellness record saved');
  });

  // Export JSON Report
  document.getElementById('export-report-btn')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `student-life-os-backup-${getTodayISO()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Workspace data exported');
  });

  // Settings Modal & Reset Demo Data
  document.getElementById('open-settings-btn')?.addEventListener('click', () => {
    document.getElementById('setting-name').value = appState.profile.name;
    document.getElementById('setting-academic').value = appState.profile.academic;
    document.getElementById('setting-budget').value = appState.profile.monthlyBudget;
    document.getElementById('settings-modal').hidden = false;
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.closeModal).hidden = true;
    });
  });

  document.getElementById('settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('setting-name').value.trim();
    const academic = document.getElementById('setting-academic').value.trim();
    const budget = Number(document.getElementById('setting-budget').value);
    if (!name || !academic || !budget || budget < 500) {
      showToast('Please enter valid profile details and budget (min ₹500)');
      return;
    }
    appState.profile.name = name;
    appState.profile.academic = academic;
    appState.profile.monthlyBudget = budget;
    saveState();
    document.getElementById('settings-modal').hidden = true;
    renderAll();
    showToast('Workspace settings saved');
  });

  document.getElementById('reset-demo-data-btn')?.addEventListener('click', () => {
    openConfirmModal(
      'Reset all tasks, transactions, goals, habits, and wellness records back to the default demo data?',
      () => {
        appState = getDefaultState();
        saveState();
        document.getElementById('settings-modal').hidden = true;
        renderAll();
        showToast('Demo data restored');
      }
    );
  });

  // Confirmation modal handlers
  document.getElementById('confirm-cancel-btn')?.addEventListener('click', closeConfirmModal);
  document.getElementById('confirm-accept-btn')?.addEventListener('click', () => {
    if (typeof confirmCallback === 'function') {
      confirmCallback();
    }
    closeConfirmModal();
  });
}

/* ==========================================================================
   Bootstrap Application
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initEventListeners();
  renderAll();

  // If Chart.js loaded asynchronously after DOMContentLoaded, refresh active chart once
  window.addEventListener('load', () => {
    if (typeof window.Chart !== 'undefined') {
      const metrics = computeMetrics();
      if (activeSection === 'dashboard') renderDashboardCharts(metrics);
      if (activeSection === 'finance') renderFinanceChart(metrics);
      if (activeSection === 'wellness') renderWellnessChart();
      if (activeSection === 'reports') renderReportsSection(metrics);
    }
  });
});
