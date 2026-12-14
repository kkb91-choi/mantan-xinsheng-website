const EVENTS = [
  {
    id: 'vol-01', volume: '01', theme: '相识与约定',
    summary: '从自我介绍开始，一起讨论并建立小组约定。',
    material: '短篇随笔《被听见的时刻》',
    teacherApproach: '全程在场，参与自我介绍与约定讨论。',
    observation: '自我介绍首次表达的顾虑；保密约定如何形成。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '相识与约定', symbol: '◌', artCaption: 'MEET &\nMAKE A PROMISE',
    art: 'leaf', capacity: null, status: '待排期'
  },
  {
    id: 'vol-02', volume: '02', theme: '情绪体验',
    summary: '练习辨认情绪，并在回应中留出倾听与理解的空间。',
    material: '《非暴力沟通》节选',
    teacherApproach: '以复述与追问回应，暂缓评价。',
    observation: '情绪词汇的使用；成员被回应后的反应。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '情绪体验', symbol: '≈', artCaption: 'NAME THE\nFEELING',
    art: 'sun', capacity: null, status: '待排期'
  },
  {
    id: 'vol-03', volume: '03', theme: '压力应对',
    summary: '从一次应对失手的经历出发，探索求助与同伴支持。',
    material: '学生自述的一份任务清单',
    teacherApproach: '分享一次自己应对失手、求助性表达的经历。',
    observation: '同伴建议与评价的比例。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '压力应对', symbol: '↗', artCaption: 'FIND A WAY\nTHROUGH',
    art: 'leaf', capacity: null, status: '待排期'
  },
  {
    id: 'vol-04', volume: '04', theme: '人际关系',
    summary: '回到冲突发生的当下，练习好奇地理解彼此。',
    material: '《被讨厌的勇气》节选',
    teacherApproach: '追问：“当时你是怎么想的？”',
    observation: '冲突叙述中的风险性表达。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '人际关系', symbol: '◇', artCaption: 'ANOTHER\nPOINT OF VIEW',
    art: 'sun', capacity: null, status: '待排期'
  },
  {
    id: 'vol-05', volume: '05', theme: '自我认识',
    summary: '借由彼此的观察，练习表达和接纳反馈。',
    material: '匿名卡片：他人眼中的我',
    teacherApproach: '参与卡片互评，示范接受评价时的反应。',
    observation: '同伴反馈方式。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '自我认识', symbol: '◎', artCaption: 'A SELF\nIN MANY MIRRORS',
    art: 'leaf', capacity: null, status: '待排期'
  },
  {
    id: 'vol-06', volume: '06', theme: '失败与成长',
    summary: '听见失败故事里的真实，也练习用共情回应彼此。',
    material: '教师的一封“失败说明”',
    teacherApproach: '主动分享自己的失败经验。',
    observation: '承认不足的深度；共情性回应。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '失败与成长', symbol: '✳', artCaption: 'GROWING\nTHROUGH A SETBACK',
    art: 'sun', capacity: null, status: '待排期'
  },
  {
    id: 'vol-07', volume: '07', theme: '希望与目标',
    summary: '把愿望拆解为可以讨论、尝试和调整的路径。',
    material: '目标路径图练习',
    teacherApproach: '协助梳理路径，不作评判。',
    observation: '目标清晰度；路径讨论的生成。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '希望与目标', symbol: '↗', artCaption: 'A PATH\nTOWARD HOPE',
    art: 'leaf', capacity: null, status: '待排期'
  },
  {
    id: 'vol-08', volume: '08', theme: '回顾与迁移',
    summary: '回望八期对话，并聊聊如何把收获带入日常。',
    material: '八期对话片段回放',
    teacherApproach: '参与回顾，说明退出后的迁移意向。',
    observation: '关系延续的打算。',
    date: null, time: '待公布', venue: '待公布',
    guest: '带领教师待确认', guestTitle: '嘉宾信息待公布',
    category: '回顾与迁移', symbol: '⌁', artCaption: 'LOOK BACK\nCARRY IT ON',
    art: 'sun', capacity: null, status: '待排期'
  }
];

const PAST_EVENTS = [];

const STORAGE_KEY = 'mantanBookings';
const TAB_CONTENT = {
  upcoming: { eyebrow: 'THE NEXT CHAPTER', title: '即将开启', emptyTitle: '新的相遇正在路上', emptyCopy: '暂时没有开放预约的活动，欢迎稍后再来。' },
  past: { eyebrow: 'MEMORY LANE', title: '往期漫游', emptyTitle: '故事还在慢慢写下', emptyCopy: '往期活动记录即将更新。' },
  bookings: { eyebrow: 'YOUR JOURNEY', title: '我的预约', emptyTitle: '还没有预约记录', emptyCopy: '选一场感兴趣的活动，开启你的漫游。' }
};

const list = document.querySelector('#event-list');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#booking-dialog');
const form = document.querySelector('#booking-form');
const toast = document.querySelector('#toast');
let activeTab = 'upcoming';
let selectedEvent = null;
let toastTimer;

function getBookings() {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (!Array.isArray(stored)) throw new TypeError('Stored bookings must be an array');
  return stored;
}

function saveBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function upcomingEvents() {
  const bookings = getBookings();
  return EVENTS.map((event) => ({
    ...event,
    remaining: event.capacity === null ? null : Math.max(0, event.capacity - bookings.filter((booking) => booking.eventId === event.id && booking.status === '预约成功').length)
  }));
}

function renderUpcoming(events) {
  return `<div class="event-grid">${events.map((event) => `
    <article class="event-card">
      <div class="event-art ${event.art}">
        <span class="art-volume">VOL. ${event.volume}</span>
        <span class="art-glyph" aria-hidden="true">${event.symbol}</span>
        <span class="art-title">${escapeHtml(event.artCaption)}</span>
        <span class="art-category">${escapeHtml(event.category)}</span>
      </div>
      <div class="event-content">
        <div class="event-title-row"><h3 class="event-title">${escapeHtml(event.theme)}</h3><span class="status-pill ${event.status === '开放预约' ? '' : 'closed'}">${event.status}</span></div>
        <p class="event-summary">${escapeHtml(event.summary)}</p>
        <div class="event-meta"><span class="meta-icon">◷</span><span>${event.date ? `${event.date} · ` : '活动日期'}${escapeHtml(event.time)}</span></div>
        <div class="event-meta"><span class="meta-icon">⌖</span><span>${escapeHtml(event.venue)}</span></div>
        <div class="guest-row">
          <span class="guest-avatar" aria-hidden="true">${escapeHtml(event.guest.slice(0, 1))}</span>
          <span class="guest-copy"><span class="guest-name">${escapeHtml(event.guest)}</span><span class="guest-role">${escapeHtml(event.guestTitle)}</span></span>
          <span class="spots">${event.remaining === null ? '名额待公布' : `${event.remaining} 席余位`}</span>
        </div>
        <details class="session-details">
          <summary>查看活动设计</summary>
          <dl>
            <dt>共读或引子材料</dt><dd>${escapeHtml(event.material)}</dd>
            <dt>教师参与方式</dt><dd>${escapeHtml(event.teacherApproach)}</dd>
            <dt>过程观察重点</dt><dd>${escapeHtml(event.observation)}</dd>
          </dl>
        </details>
        <button class="button button-dark book-button" data-book="${event.id}" ${event.status !== '开放预约' || event.remaining === null || event.remaining < 1 ? 'disabled' : ''}>
          ${event.remaining === null ? '排期及名额待公布' : event.remaining < 1 ? '名额已满' : event.status === '开放预约' ? '预约席位' : '即将开放'} <span>→</span>
        </button>
      </div>
    </article>`).join('')}</div>`;
}

function renderPast(events) {
  if (!events.length) return '';
  return `<div class="archive-list">${events.map((event) => `
    <article class="archive-card">
      <div class="archive-date"><span class="archive-month">${event.date.slice(5, 7)}</span><span class="archive-year">${event.date.slice(0, 4)}</span></div>
      <div class="archive-main">
        <div class="archive-topline"><span>VOL. ${event.volume}</span><span class="archive-label">已结束</span></div>
        <h3 class="archive-title">${escapeHtml(event.theme)}</h3>
        <p class="archive-summary">${escapeHtml(event.summary)}</p>
        <div class="archive-guest"><span class="archive-star">✳</span> 与 ${escapeHtml(event.guest)} · ${escapeHtml(event.guestTitle)} 一起漫游</div>
        <div class="archive-venue">${escapeHtml(event.venue)}</div>
      </div>
    </article>`).join('')}</div>`;
}

function renderBookings(bookings) {
  if (!bookings.length) return '';
  return `<div class="booking-list">${bookings.map((booking) => `
    <article class="booking-card">
      <div class="booking-head"><span class="booking-status ${booking.status === '已取消' ? 'cancelled' : ''}">${booking.status}</span><span class="booking-code">预约编号 ${escapeHtml(booking.code)}</span></div>
      <h3 class="booking-title">${escapeHtml(booking.theme)}</h3>
      <div class="booking-detail"><span>活动时间</span><span>${escapeHtml(booking.date)} · ${escapeHtml(booking.time)}</span></div>
      <div class="booking-detail"><span>活动嘉宾</span><span>${escapeHtml(booking.guest)}</span></div>
      <div class="booking-detail"><span>预约人</span><span>${escapeHtml(booking.name)} · ${escapeHtml(booking.phone)}</span></div>
      <div class="booking-detail"><span>提交时间</span><span>${escapeHtml(booking.bookedAt)}</span></div>
      ${booking.status === '预约成功' ? `<button class="cancel-button" data-cancel="${booking.id}">取消预约</button>` : ''}
    </article>`).join('')}</div>`;
}

function render() {
  const bookings = getBookings();
  const activeCount = bookings.filter((booking) => booking.status === '预约成功').length;
  document.querySelector('#nav-count').textContent = activeCount ? `(${activeCount})` : '';
  document.querySelector('#mobile-count').hidden = activeCount === 0;
  document.querySelectorAll('[data-nav]').forEach((button) => {
    button.classList.toggle('active', button.dataset.nav === activeTab);
  });

  const heading = TAB_CONTENT[activeTab];
  document.querySelector('#section-eyebrow').textContent = heading.eyebrow;
  document.querySelector('#section-title').textContent = heading.title;
  document.querySelector('#intro-note').hidden = activeTab !== 'upcoming';
  document.querySelector('#archive-note').hidden = activeTab !== 'past' || PAST_EVENTS.length === 0;
  document.querySelector('#section-aside').textContent = activeTab === 'upcoming'
    ? `${upcomingEvents().length} 期计划`
    : activeTab === 'past' ? `${PAST_EVENTS.length} 场回忆` : '';

  if (activeTab === 'upcoming') {
    const events = upcomingEvents();
    list.innerHTML = renderUpcoming(events);
    showEmpty(events.length === 0, heading, false);
  } else if (activeTab === 'past') {
    list.innerHTML = renderPast(PAST_EVENTS);
    showEmpty(PAST_EVENTS.length === 0, heading, false);
  } else {
    list.innerHTML = renderBookings(bookings);
    showEmpty(bookings.length === 0, heading, true);
  }
}

function showEmpty(show, heading, showAction) {
  emptyState.hidden = !show;
  if (!show) return;
  document.querySelector('#empty-title').textContent = heading.emptyTitle;
  document.querySelector('#empty-copy').textContent = heading.emptyCopy;
  document.querySelector('#empty-action').hidden = !showAction;
}

function openBooking(event) {
  const current = upcomingEvents().find((item) => item.id === event.currentTarget.dataset.book);
  if (!current || current.status !== '开放预约' || current.remaining === null || current.remaining < 1) {
    notify('该场活动暂时无法预约');
    render();
    return;
  }
  selectedEvent = current;
  document.querySelector('#selected-event').innerHTML = `
    <strong>${escapeHtml(current.theme)}</strong>
    <span>${current.date} · ${escapeHtml(current.time)}</span>
    <span>嘉宾：${escapeHtml(current.guest)}</span>`;
  form.reset();
  dialog.showModal();
  document.querySelector('#guest-name').focus();
}

function notify(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
}

function cancelBooking(id) {
  const booking = getBookings().find((item) => item.id === id);
  if (!booking || booking.status !== '预约成功') return;
  if (!window.confirm('取消这次预约？取消后席位将重新开放。')) return;
  saveBookings(getBookings().map((item) => item.id === id ? { ...item, status: '已取消' } : item));
  render();
  notify('已取消预约');
}

document.addEventListener('click', (event) => {
  const nav = event.target.closest('[data-nav]');
  if (nav) {
    activeTab = nav.dataset.nav;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const bookButton = event.target.closest('[data-book]');
  if (bookButton && !bookButton.disabled) {
    openBooking({ currentTarget: bookButton });
    return;
  }
  const cancelButton = event.target.closest('[data-cancel]');
  if (cancelButton) cancelBooking(cancelButton.dataset.cancel);
});

document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  if (!name) {
    notify('请填写你的称呼');
    return;
  }
  if (!/^1\d{10}$/.test(phone)) {
    notify('请填写有效的手机号码');
    return;
  }

  const latest = getBookings();
  const currentCount = latest.filter((booking) => booking.eventId === selectedEvent.id && booking.status === '预约成功').length;
  if (selectedEvent.capacity - currentCount < 1) {
    dialog.close();
    render();
    notify('席位已约满');
    return;
  }
  const now = new Date();
  const bookedAt = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  const booking = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    code: `MT${Date.now().toString().slice(-8)}`,
    eventId: selectedEvent.id,
    theme: selectedEvent.theme,
    date: selectedEvent.date,
    time: selectedEvent.time,
    guest: selectedEvent.guest,
    name,
    phone,
    bookedAt,
    status: '预约成功'
  };
  try {
    saveBookings([booking, ...latest]);
  } catch {
    notify('保存失败，请检查浏览器存储空间');
    return;
  }
  dialog.close();
  activeTab = 'bookings';
  render();
  notify('预约成功');
});

document.querySelector('#empty-action').addEventListener('click', () => {
  activeTab = 'upcoming';
  render();
});

render();
