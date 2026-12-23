(function () {
  'use strict';

  var STORAGE_KEY = 'stride-log-v1';
  var WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var PRICES = {
    annual: { id: 'annual', label: 'Annual', price: '$39.99', detail: '$3.33 / month · billed yearly', badge: 'Best value' },
    monthly: { id: 'monthly', label: 'Monthly', price: '$9.99', detail: 'Higher monthly price', badge: '' }
  };

  var PLANS = [
    {
      id: 'first-12',
      name: 'First 12 minutes',
      minutes: 12,
      focus: 'Hips, calves, and a quiet trunk',
      free: true,
      why: 'A short first session you can finish on the first open, after an easy run or on a rest day.',
      exercises: [
        { name: 'Ankle rocks', dose: '8 each side', sets: 2, why: 'A stiff ankle shortens the stride.', cue: 'Knee tracks over the toes. Heel stays down as long as you can.' },
        { name: 'Glute bridge', dose: '12 reps', sets: 2, why: 'Hips that finish the stride keep the knees quieter.', cue: 'Drive through the heels. Pause one second at the top.' },
        { name: 'Reverse lunge', dose: '6 each side', sets: 2, why: 'Landing control for easy miles and downhills.', cue: 'Step back softly. Front shin stays mostly vertical.' },
        { name: 'Calf raise', dose: '12 reps', sets: 2, why: 'The last push off the ground on every step.', cue: 'Rise tall, lower for three seconds.' },
        { name: 'Side plank', dose: '15 sec each', sets: 2, hold: 15, why: 'Stops the pelvis dropping when you fatigue.', cue: 'Elbow under shoulder. Hips stay high. Breathe.' },
        { name: 'Dead bug', dose: '8 slow reps', sets: 2, why: 'Brace without holding your breath.', cue: 'Low back stays heavy on the floor. Move opposite arm and leg.' }
      ]
    },
    {
      id: 'hips-easy',
      name: 'Hips for easy days',
      minutes: 18,
      focus: 'Glutes and hip control',
      why: 'Session A of the weekly pair. Best after an easy run or on a non-run day.',
      exercises: [
        { name: 'Bandless clamshell', dose: '10 each', sets: 2, why: 'Keeps the knee from caving in.', cue: 'Heels together. Open the top knee without rolling the pelvis.' },
        { name: 'Single-leg bridge', dose: '8 each', sets: 2, why: 'Each stride is a single-leg stance.', cue: 'Keep the hips level. Drive through the planted heel.' },
        { name: 'Step-down', dose: '6 each', sets: 2, why: 'Downhill and late-run control.', cue: 'Lower the free heel to tap, then stand tall.' },
        { name: 'Lateral walk, no band', dose: '8 steps each way', sets: 2, why: 'Side hip strength for uneven roads.', cue: 'Stay in a quarter squat. Toes point forward.' },
        { name: 'Side plank', dose: '20 sec each', sets: 2, hold: 20, why: 'Lateral trunk for a stable pelvis.', cue: 'Stack feet or stagger them. Do not sag.' }
      ]
    },
    {
      id: 'calves-chain',
      name: 'Calves and posterior chain',
      minutes: 18,
      focus: 'Calves, hamstrings, and hips',
      why: 'Session B. Complements the hip day so the week is not the same workout twice.',
      exercises: [
        { name: 'Bent-knee calf raise', dose: '12 reps', sets: 2, why: 'Soleus takes load on every easy mile.', cue: 'Keep a soft knee. Full rise, slow lower.' },
        { name: 'Straight-knee calf raise', dose: '10 reps', sets: 2, why: 'Gastrocnemius for the push-off.', cue: 'Knees stay straight. Pause at the top.' },
        { name: 'Romanian hinge', dose: '8 reps', sets: 2, why: 'Hamstrings that can handle faster running.', cue: 'Hips back, long spine, soft knees.' },
        { name: 'Hip airplane hold', dose: '15 sec each', sets: 2, hold: 15, why: 'Balance and hip rotation for trail and track.', cue: 'Stand tall on one leg. Rotate the free hip without collapsing.' },
        { name: 'Copenhagen short lever', dose: '12 sec each', sets: 2, hold: 12, why: 'Adductor strength linked with fewer groin complaints.', cue: 'Knee on a chair, body in a straight line.' }
      ]
    },
    {
      id: 'hills',
      name: 'Single-leg for hills',
      minutes: 20,
      focus: 'Unilateral strength',
      why: 'Use this pair when the week includes hills or a long run.',
      exercises: [
        { name: 'Split squat', dose: '8 each', sets: 2, why: 'Strength in the positions you run in.', cue: 'Torso tall. Back knee lowers under control.' },
        { name: 'Single-leg calf raise', dose: '8 each', sets: 2, why: 'Hill push-off is mostly one calf at a time.', cue: 'Hold a wall for balance. Full range.' },
        { name: 'Reverse lunge to knee drive', dose: '6 each', sets: 2, why: 'Connects hip extension to the next stride.', cue: 'Drive the back knee up without leaning back.' },
        { name: 'Single-leg RDL', dose: '6 each', sets: 2, why: 'Hamstring and balance for descents.', cue: 'Hips square. Reach the free heel back.' },
        { name: 'Farmer carry march', dose: '30 sec', sets: 2, hold: 30, why: 'Trunk stiffness under load.', cue: 'If you have no weights, march tall with fists by your ribs.' }
      ]
    },
    {
      id: 'trail-ankles',
      name: 'Trail ankles',
      minutes: 15,
      focus: 'Feet and ankles',
      why: 'A shorter option when the weekend run is on uneven ground.',
      exercises: [
        { name: 'Short-foot hold', dose: '10 sec', sets: 3, hold: 10, why: 'The arch helps the foot stay a spring.', cue: 'Toes stay long. Lift the arch without curling the toes.' },
        { name: 'Tibialis raise', dose: '12 reps', sets: 2, why: 'Shins that handle downhills.', cue: 'Heels down, toes up. Control the lower.' },
        { name: 'Single-leg balance', dose: '20 sec each', sets: 2, hold: 20, why: 'Ankle strategy on rocks and roots.', cue: 'Soft knee. Eyes forward. Switch sides.' },
        { name: 'Lateral hop stick', dose: '5 each', sets: 2, why: 'Land quietly on one foot.', cue: 'Small hops. Stick the landing for two seconds.' }
      ]
    },
    {
      id: 'taper',
      name: 'Race-week taper',
      minutes: 10,
      focus: 'Keep the habit, drop the fatigue',
      why: 'One short session in race week. Leave the hard work on the road.',
      exercises: [
        { name: 'Ankle rocks', dose: '6 each', sets: 1, why: 'Keep the joints moving.', cue: 'Easy range. No forcing.' },
        { name: 'Glute bridge', dose: '8 reps', sets: 1, why: 'Remind the hips to fire.', cue: 'Smooth reps. Stop well short of fatigue.' },
        { name: 'Calf raise', dose: '8 reps', sets: 1, why: 'Keep the spring without loading it.', cue: 'Controlled, not explosive.' },
        { name: 'Dead bug', dose: '6 slow reps', sets: 1, why: 'Stay braced without a hard core session.', cue: 'Breathe out as the limbs move.' }
      ]
    }
  ];

  var state = load();
  var view = 'today';
  var selectedPlanId = null;
  var selectedOffer = 'annual';
  var session = null;
  var reminderTimer = null;
  var holdTimer = null;

  function defaultState() {
    return {
      version: 1,
      completed: [],
      reminder: { enabled: false, days: [2, 5], time: '18:00', lastFired: '' },
      subscription: null
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      var base = defaultState();
      return {
        version: 1,
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        reminder: Object.assign(base.reminder, parsed.reminder || {}),
        subscription: parsed.subscription || null
      };
    } catch (err) {
      return defaultState();
    }
  }

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function planById(id) {
    return PLANS.filter(function (plan) { return plan.id === id; })[0];
  }

  function hasAccess() {
    return Boolean(state.subscription && state.subscription.preview);
  }

  function firstSessionDone() {
    return state.completed.length > 0;
  }

  function weekStart(date) {
    var d = new Date(date);
    var day = d.getDay();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - day);
    return d;
  }

  function sessionsThisWeek() {
    var start = weekStart(new Date()).getTime();
    return state.completed.filter(function (row) {
      return new Date(row.finishedAt).getTime() >= start;
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatWhen(iso) {
    var d = new Date(iso);
    return d.toLocaleString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  function formatDuration(sec) {
    var m = Math.max(1, Math.round(sec / 60));
    return m + ' min';
  }

  function icon(name) {
    var paths = {
      today: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
      plans: '<path d="M5 6h14M5 12h14M5 18h10"/>',
      log: '<path d="M7 4h10v16H7z"/><path d="M10 8h4M10 12h4M10 16h3"/>',
      you: '<circle cx="12" cy="9" r="3"/><path d="M6 19c1.5-3 4-4.5 6-4.5S16.5 16 18 19"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' + paths[name] + '</svg>';
  }

  function nav() {
    var items = [
      ['today', 'Today'],
      ['plans', 'Plans'],
      ['log', 'Log'],
      ['you', 'You']
    ];
    return '<nav class="nav">' + items.map(function (item) {
      return '<button type="button" data-go="' + item[0] + '" class="' + (view === item[0] ? 'active' : '') + '">' + icon(item[0]) + item[1] + '</button>';
    }).join('') + '</nav>';
  }

  function header() {
    return '<div class="topbar"><div class="brand"><img src="mark.svg" alt="">Stride Log</div><span class="muted">Runners</span></div>';
  }

  function nextPlan() {
    var week = sessionsThisWeek();
    if (!firstSessionDone()) return planById('first-12');
    if (week.length % 2 === 0) return planById('hips-easy');
    return planById('calves-chain');
  }

  function weekStrip() {
    var start = weekStart(new Date());
    var doneDays = {};
    sessionsThisWeek().forEach(function (row) {
      doneDays[new Date(row.finishedAt).getDay()] = true;
    });
    var html = '<div class="week">';
    for (var i = 0; i < 7; i += 1) {
      var d = new Date(start);
      d.setDate(start.getDate() + i);
      var due = state.reminder.enabled && state.reminder.days.indexOf(i) !== -1;
      html += '<div class="day' + (doneDays[i] ? ' done' : '') + (due ? ' due' : '') + '"><span>' + WEEKDAYS[i] + '</span>' + d.getDate() + '</div>';
    }
    return html + '</div>';
  }

  function renderToday() {
    var week = sessionsThisWeek();
    var plan = nextPlan();
    var locked = firstSessionDone() && !hasAccess();
    var copy;
    if (!firstSessionDone()) {
      copy = 'Your first session is ready. About 12 minutes, no equipment. Finish it now.';
    } else if (week.length >= 2) {
      copy = 'Two strength sessions are in this week. Run the miles. The next pair starts after Sunday.';
    } else {
      copy = 'One more short session this week. Keep it on an easy day or after a run.';
    }
    return '<section class="screen">' + header() +
      '<p class="eyebrow">Two sessions a week</p>' +
      '<h1>Strength that fits around running.</h1>' +
      '<p class="lede">' + copy + '</p>' +
      weekStrip() +
      '<article class="card hero-card">' +
      '<p class="eyebrow">' + (plan.free && !firstSessionDone() ? 'Free first session' : 'Next session') + '</p>' +
      '<h2>' + escapeHtml(plan.name) + '</h2>' +
      '<p class="lede">' + escapeHtml(plan.why) + '</p>' +
      '<div class="meta-row"><span class="pill">' + plan.minutes + ' min</span><span class="pill">' + escapeHtml(plan.focus) + '</span><span class="pill">' + week.length + ' of 2 this week</span></div>' +
      '<button class="btn btn-dark" data-start="' + plan.id + '">' + (locked ? 'Unlock with a trial' : 'Start session') + '</button>' +
      '</article>' +
      (state.subscription ? '<p class="section-title">Preview</p><div class="preview-banner">Trial preview is on for the ' + escapeHtml(PRICES[state.subscription.plan].label.toLowerCase()) + ' plan. No card was charged.</div>' : '') +
      '</section>' + nav();
  }

  function renderPlans() {
    var cards = PLANS.map(function (plan) {
      var locked = !plan.free && !hasAccess() && firstSessionDone();
      var firstLocked = !plan.free && !hasAccess() && !firstSessionDone();
      var tag = plan.free ? '<span class="free">Free</span>' : (locked || firstLocked ? '<span class="lock">Trial</span>' : '<span class="free">Open</span>');
      return '<button class="plan-card" data-open-plan="' + plan.id + '"><div class="plan-top"><strong>' + escapeHtml(plan.name) + '</strong>' + tag + '</div><span class="muted">' + plan.minutes + ' min · ' + escapeHtml(plan.focus) + '</span></button>';
    }).join('');
    return '<section class="screen">' + header() +
      '<p class="eyebrow">Plan library</p>' +
      '<h1>Six sessions. One job.</h1>' +
      '<p class="lede">Short strength work for people who already run. No gym program, no extra sports.</p>' +
      '<div class="stack" style="margin-top:18px">' + cards + '</div>' +
      '</section>' + nav();
  }

  function renderPlanDetail() {
    var plan = planById(selectedPlanId);
    if (!plan) return renderPlans();
    var items = plan.exercises.map(function (ex) {
      return '<li><strong>' + escapeHtml(ex.name) + '</strong> · ' + escapeHtml(ex.dose) + ' · ' + ex.sets + ' sets</li>';
    }).join('');
    return '<section class="screen">' +
      '<button class="btn-text" data-go="plans">← Plans</button>' +
      '<p class="eyebrow" style="margin-top:12px">' + plan.minutes + ' minutes</p>' +
      '<h1>' + escapeHtml(plan.name) + '</h1>' +
      '<p class="lede">' + escapeHtml(plan.why) + '</p>' +
      '<ol class="list" style="margin:16px 0 20px">' + items + '</ol>' +
      '<button class="btn btn-primary" data-start="' + plan.id + '">Start session</button>' +
      '</section>' + nav();
  }

  function currentExercise() {
    var plan = planById(session.planId);
    return plan.exercises[session.exerciseIndex];
  }

  function sessionProgress() {
    var plan = planById(session.planId);
    var total = plan.exercises.reduce(function (sum, ex) { return sum + ex.sets; }, 0);
    var done = 0;
    for (var i = 0; i < session.exerciseIndex; i += 1) done += plan.exercises[i].sets;
    done += session.setIndex;
    return Math.round((done / total) * 100);
  }

  function renderPlayer() {
    var plan = planById(session.planId);
    var ex = currentExercise();
    var pct = sessionProgress();
    var body;
    if (session.phase === 'rest') {
      body = '<p class="eyebrow">Rest</p><h1>Next set in a moment.</h1>' +
        '<div class="timer-ring" style="--pct:' + Math.round((session.restLeft / session.restTotal) * 100) + '%"><span>' + session.restLeft + '</span></div>' +
        '<p class="lede">Shake the legs out. Skip if you are ready.</p>' +
        '<div class="player-actions"><button class="btn btn-primary" data-skip-rest>Skip rest</button></div>';
    } else if (session.phase === 'hold') {
      body = '<p class="eyebrow">' + escapeHtml(plan.name) + ' · set ' + (session.setIndex + 1) + ' of ' + ex.sets + '</p>' +
        '<h1 class="exercise-name">' + escapeHtml(ex.name) + '</h1>' +
        '<div class="why">' + escapeHtml(ex.why) + '</div>' +
        '<p class="cue">' + escapeHtml(ex.cue) + '</p>' +
        '<div class="timer-ring" style="--pct:' + Math.round((session.holdLeft / ex.hold) * 100) + '%"><span>' + session.holdLeft + '</span></div>' +
        '<div class="player-actions"><button class="btn btn-primary" data-complete-set>Done</button></div>';
    } else {
      body = '<p class="eyebrow">' + escapeHtml(plan.name) + ' · exercise ' + (session.exerciseIndex + 1) + ' of ' + plan.exercises.length + '</p>' +
        '<h1 class="exercise-name">' + escapeHtml(ex.name) + '</h1>' +
        '<div class="why">' + escapeHtml(ex.why) + '</div>' +
        '<p class="cue">' + escapeHtml(ex.cue) + '</p>' +
        '<div class="dose"><div><div class="muted">This set</div><b>' + escapeHtml(ex.dose) + '</b></div><div class="muted">Set ' + (session.setIndex + 1) + ' of ' + ex.sets + '</div></div>' +
        '<div class="player-actions">' +
        (ex.hold ? '<button class="btn btn-ghost" data-start-hold>Start ' + ex.hold + 's hold</button>' : '') +
        '<button class="btn btn-primary" data-complete-set>Complete set</button></div>';
    }
    return '<section class="screen no-nav">' +
      '<div class="topbar"><button class="btn-text" data-exit-session>Leave</button><span class="muted">' + pct + '%</span></div>' +
      '<div class="player-progress"><i style="width:' + pct + '%"></i></div>' +
      body +
      '</section>';
  }

  function renderComplete() {
    var last = state.completed[state.completed.length - 1];
    return '<section class="screen no-nav">' +
      '<div class="complete-mark">✓</div>' +
      '<p class="eyebrow">Session saved</p>' +
      '<h1>' + escapeHtml(last.planName) + ' is in the log.</h1>' +
      '<p class="lede">' + formatDuration(last.durationSec) + ' · ' + formatWhen(last.finishedAt) + '. This stays on this device after a reload.</p>' +
      '<div class="stack" style="margin-top:22px">' +
      '<button class="btn btn-primary" data-go="log">See the log</button>' +
      (firstSessionDone() && !hasAccess() ? '<button class="btn btn-ghost" data-go="paywall">Continue</button>' : '<button class="btn btn-ghost" data-go="today">Back to today</button>') +
      '</div></section>';
  }

  function renderLog() {
    var rows = state.completed.slice().reverse().map(function (row) {
      return '<article class="log-card"><div class="log-top"><strong>' + escapeHtml(row.planName) + '</strong><span class="muted">' + formatDuration(row.durationSec) + '</span></div><span class="muted">' + formatWhen(row.finishedAt) + '</span></article>';
    }).join('');
    return '<section class="screen">' + header() +
      '<p class="eyebrow">Completed sessions</p>' +
      '<h1>Your strength log.</h1>' +
      '<p class="lede">' + (state.completed.length ? state.completed.length + ' session' + (state.completed.length === 1 ? '' : 's') + ' saved on this phone.' : 'Finish a session and it lands here.') + '</p>' +
      '<div class="stack" style="margin-top:18px">' + (rows || '<div class="empty">No sessions yet.</div>') + '</div>' +
      (state.completed.length && !hasAccess() ? '<div style="margin-top:16px"><button class="btn btn-primary" data-go="paywall">Unlock the weekly plan</button></div>' : '') +
      '</section>' + nav();
  }

  function renderPaywall() {
    var annual = PRICES.annual;
    var monthly = PRICES.monthly;
    return '<section class="screen no-nav">' +
      '<button class="btn-text" data-go="log">← Log</button>' +
      '<div class="paywall-hero" style="margin-top:12px">' +
      '<p class="eyebrow">After the first session</p>' +
      '<h1>Keep the two-day week.</h1>' +
      '<p class="lede">Keep two short sessions a week. Start a trial, then annual is the default plan. Monthly is the higher-priced option beside it.</p>' +
      '</div>' +
      '<div class="preview-banner" style="margin-bottom:14px">Preview of the subscription. This web app does not charge a card and is not connected to App Store billing.</div>' +
      '<div class="stack">' +
      '<button class="plan-choice' + (selectedOffer === 'annual' ? ' selected' : '') + '" data-offer="annual"><span class="badge">' + annual.badge + '</span><div class="plan-top"><strong>' + annual.label + '</strong><span class="price">' + annual.price + '</span></div><span class="muted">' + annual.detail + '</span></button>' +
      '<button class="plan-choice' + (selectedOffer === 'monthly' ? ' selected' : '') + '" data-offer="monthly"><div class="plan-top"><strong>' + monthly.label + '</strong><span class="price">' + monthly.price + '</span></div><span class="muted">' + monthly.detail + '</span></button>' +
      '</div>' +
      '<div class="stack" style="margin-top:16px">' +
      '<button class="btn btn-primary" data-start-trial>Start 7-day trial preview</button>' +
      '<p class="muted" style="text-align:center;font-size:13px">Trial records the ' + escapeHtml(PRICES[selectedOffer].label.toLowerCase()) + ' plan on this device only.</p>' +
      '</div></section>';
  }

  function renderTrialStarted() {
    var offer = PRICES[state.subscription.plan];
    return '<section class="screen no-nav">' +
      '<div class="complete-mark">✓</div>' +
      '<p class="eyebrow">Trial preview started</p>' +
      '<h1>' + escapeHtml(offer.label) + ' is selected.</h1>' +
      '<p class="lede">The 7-day trial preview is stored on this device. No payment was taken.</p>' +
      '<div class="preview-banner" style="margin:16px 0">This is a preview of the subscription, not a live charge.</div>' +
      '<button class="btn btn-primary" data-go="today">Start the next session</button>' +
      '</section>';
  }

  function renderYou() {
    var reminder = state.reminder;
    var picks = WEEKDAYS.map(function (label, i) {
      return '<button type="button" data-day="' + i + '" class="' + (reminder.days.indexOf(i) !== -1 ? 'on' : '') + '">' + label + '</button>';
    }).join('');
    var sub = state.subscription
      ? 'Trial preview · ' + PRICES[state.subscription.plan].label + ' · started ' + formatWhen(state.subscription.startedAt)
      : (firstSessionDone() ? 'No trial yet. The first session is already in the log.' : 'First session is still free.');
    return '<section class="screen">' + header() +
      '<p class="eyebrow">Reminders and preview</p>' +
      '<h1>Keep the two days.</h1>' +
      '<p class="lede">Pick two days that sit around your runs. This web app cannot send native lock-screen push. It can remind you in the page, with a browser notification if you allow it, and with a calendar file.</p>' +
      '<div class="card" style="margin-top:16px">' +
      '<div class="field"><label>Two reminder days</label><div class="day-picks">' + picks + '</div></div>' +
      '<div class="field"><label for="reminder-time">Time</label><input id="reminder-time" type="time" value="' + escapeHtml(reminder.time) + '"></div>' +
      '<button class="btn btn-primary" data-save-reminders>' + (reminder.enabled ? 'Update reminders' : 'Turn on reminders') + '</button>' +
      '<div style="height:10px"></div>' +
      '<button class="btn btn-ghost" data-ics>Add to calendar</button>' +
      '<p class="muted" style="margin-top:10px;font-size:13px">' + (reminder.enabled ? 'Reminders are on for this browser.' : 'Reminders are off.') + '</p>' +
      '</div>' +
      '<p class="section-title">Subscription</p>' +
      '<div class="card"><p>' + escapeHtml(sub) + '</p>' +
      (hasAccess() ? '' : '<div style="margin-top:12px"><button class="btn btn-ghost" data-go="paywall">Open the trial preview</button></div>') +
      '</div>' +
      '<p class="section-title">Device</p>' +
      '<button class="btn btn-ghost" data-reset>Clear this device</button>' +
      '</section>' + nav();
  }

  function render() {
    var root = document.getElementById('app');
    if (view === 'today') root.innerHTML = renderToday();
    else if (view === 'plans') root.innerHTML = renderPlans();
    else if (view === 'plan') root.innerHTML = renderPlanDetail();
    else if (view === 'player') root.innerHTML = renderPlayer();
    else if (view === 'complete') root.innerHTML = renderComplete();
    else if (view === 'log') root.innerHTML = renderLog();
    else if (view === 'paywall') root.innerHTML = renderPaywall();
    else if (view === 'trial') root.innerHTML = renderTrialStarted();
    else if (view === 'you') root.innerHTML = renderYou();
    else root.innerHTML = renderToday();
    window.scrollTo(0, 0);
  }

  function go(next) {
    view = next;
    render();
  }

  function canStart(plan) {
    if (plan.free && !firstSessionDone()) return true;
    if (hasAccess()) return true;
    if (!firstSessionDone() && plan.free) return true;
    if (!firstSessionDone() && !plan.free) return false;
    return false;
  }

  function startSession(planId) {
    var plan = planById(planId);
    if (!plan) return;
    if (!canStart(plan)) {
      if (!firstSessionDone()) {
        selectedPlanId = 'first-12';
        view = 'plan';
        render();
        return;
      }
      go('paywall');
      return;
    }
    session = {
      planId: planId,
      exerciseIndex: 0,
      setIndex: 0,
      phase: 'work',
      startedAt: Date.now(),
      restLeft: 0,
      restTotal: 10,
      holdLeft: 0
    };
    view = 'player';
    render();
  }

  function clearHold() {
    if (holdTimer) {
      clearInterval(holdTimer);
      holdTimer = null;
    }
  }

  function startHold() {
    var ex = currentExercise();
    session.phase = 'hold';
    session.holdLeft = ex.hold;
    clearHold();
    render();
    holdTimer = setInterval(function () {
      session.holdLeft -= 1;
      if (session.holdLeft <= 0) {
        clearHold();
        completeSet();
      } else {
        render();
      }
    }, 1000);
  }

  function startRest() {
    session.phase = 'rest';
    session.restTotal = 10;
    session.restLeft = 10;
    clearHold();
    render();
    holdTimer = setInterval(function () {
      session.restLeft -= 1;
      if (session.restLeft <= 0) {
        clearHold();
        session.phase = 'work';
        render();
      } else {
        render();
      }
    }, 1000);
  }

  function finishSession() {
    var plan = planById(session.planId);
    var finishedAt = new Date().toISOString();
    state.completed.push({
      id: String(Date.now()),
      planId: plan.id,
      planName: plan.name,
      startedAt: new Date(session.startedAt).toISOString(),
      finishedAt: finishedAt,
      durationSec: Math.max(1, Math.round((Date.now() - session.startedAt) / 1000))
    });
    save();
    session = null;
    clearHold();
    view = 'complete';
    render();
  }

  function completeSet() {
    var plan = planById(session.planId);
    var ex = currentExercise();
    clearHold();
    if (session.setIndex + 1 < ex.sets) {
      session.setIndex += 1;
      startRest();
      return;
    }
    if (session.exerciseIndex + 1 < plan.exercises.length) {
      session.exerciseIndex += 1;
      session.setIndex = 0;
      startRest();
      return;
    }
    finishSession();
  }

  function startTrial() {
    var now = new Date();
    var ends = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    state.subscription = {
      preview: true,
      status: 'trial',
      plan: selectedOffer,
      startedAt: now.toISOString(),
      trialEndsAt: ends.toISOString(),
      charged: false
    };
    save();
    view = 'trial';
    render();
  }

  function toggleDay(day) {
    var days = state.reminder.days.slice();
    var idx = days.indexOf(day);
    if (idx === -1) {
      if (days.length >= 2) days.shift();
      days.push(day);
    } else if (days.length > 1) {
      days.splice(idx, 1);
    }
    state.reminder.days = days.sort();
    save();
    render();
  }

  function saveReminders() {
    var input = document.getElementById('reminder-time');
    if (input && input.value) state.reminder.time = input.value;
    state.reminder.enabled = true;
    save();
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission().then(function () { render(); });
    }
    scheduleReminderCheck();
    render();
  }

  function maybeNotify() {
    if (!state.reminder.enabled) return;
    var now = new Date();
    if (state.reminder.days.indexOf(now.getDay()) === -1) return;
    var parts = state.reminder.time.split(':');
    if (now.getHours() !== Number(parts[0]) || now.getMinutes() !== Number(parts[1])) return;
    var key = now.toISOString().slice(0, 10) + 'T' + state.reminder.time;
    if (state.reminder.lastFired === key) return;
    state.reminder.lastFired = key;
    save();
    var plan = nextPlan();
    var text = 'Stride Log: ' + plan.name + ' is ready. About ' + plan.minutes + ' minutes.';
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      new Notification('Strength session today', { body: text });
    }
  }

  function scheduleReminderCheck() {
    if (reminderTimer) clearInterval(reminderTimer);
    reminderTimer = setInterval(maybeNotify, 30000);
    maybeNotify();
  }

  function downloadIcs() {
    var days = state.reminder.days;
    var time = (state.reminder.time || '18:00').replace(':', '') + '00';
    var stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Stride Log//EN',
      'CALSCALE:GREGORIAN'
    ];
    days.forEach(function (day, index) {
      var next = new Date();
      var delta = (day - next.getDay() + 7) % 7;
      next.setDate(next.getDate() + delta);
      var ymd = next.getFullYear() + String(next.getMonth() + 1).padStart(2, '0') + String(next.getDate()).padStart(2, '0');
      lines.push('BEGIN:VEVENT');
      lines.push('UID:stride-log-' + day + '-' + index + '@local');
      lines.push('DTSTAMP:' + stamp);
      lines.push('DTSTART:' + ymd + 'T' + time);
      lines.push('RRULE:FREQ=WEEKLY;BYDAY=' + ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][day]);
      lines.push('SUMMARY:Stride Log strength session');
      lines.push('DESCRIPTION:Two short strength sessions a week that fit around running.');
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'stride-log-reminders.ics';
    a.click();
    URL.revokeObjectURL(url);
  }

  document.getElementById('app').addEventListener('click', function (event) {
    var t = event.target.closest('button');
    if (!t) return;
    if (t.dataset.go) {
      if (t.dataset.go === 'paywall' && !firstSessionDone()) {
        go('today');
        return;
      }
      go(t.dataset.go);
    } else if (t.dataset.start) startSession(t.dataset.start);
    else if (t.dataset.openPlan) {
      selectedPlanId = t.dataset.openPlan;
      go('plan');
    } else if (t.dataset.completeSet !== undefined) completeSet();
    else if (t.dataset.startHold !== undefined) startHold();
    else if (t.dataset.skipRest !== undefined) {
      clearHold();
      session.phase = 'work';
      render();
    } else if (t.dataset.exitSession !== undefined) {
      clearHold();
      session = null;
      go('today');
    } else if (t.dataset.offer) {
      selectedOffer = t.dataset.offer;
      render();
    } else if (t.dataset.startTrial !== undefined) startTrial();
    else if (t.dataset.day) toggleDay(Number(t.dataset.day));
    else if (t.dataset.saveReminders !== undefined) saveReminders();
    else if (t.dataset.ics !== undefined) downloadIcs();
    else if (t.dataset.reset !== undefined) {
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      go('today');
    }
  });

  document.getElementById('app').addEventListener('change', function (event) {
    if (event.target.id === 'reminder-time') {
      state.reminder.time = event.target.value;
      save();
    }
  });

  scheduleReminderCheck();
  render();
})();
