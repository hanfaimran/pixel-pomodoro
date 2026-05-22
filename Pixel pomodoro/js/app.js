/**
 * app.js
 * Orchestrator — wires timer, settings, history, audio, and decorations
 * to the DOM. The only file that touches DOM elements directly.
 */

import { Timer }        from './timer.js';
import { loadSettings, saveSettings } from './settings.js';
import { loadHistory, addSession }    from './history.js';
import { playChime, primeAudio }      from './audio.js';
import {
  initProgressBar,
  updateProgressBar,
  triggerSparkles,
 
  flashTimerFace,
} from './decorations.js';


const body         = document.getElementById('app-body');
const btnStart     = document.getElementById('btn-start');
const btnReset     = document.getElementById('btn-reset');
const settingsBtn  = document.getElementById('settings-toggle');
const settingsPanel = document.getElementById('settings-panel');
const focusSlider  = document.getElementById('focus-slider');
const breakSlider  = document.getElementById('break-slider');
const focusValue   = document.getElementById('focus-value');
const breakValue   = document.getElementById('break-value');
const sessionList  = document.getElementById('session-list');
const historyEmpty = document.getElementById('history-empty');
const modeLabel    = document.getElementById('mode-label');
const timerSR      = document.getElementById('timer-sr');

const digitEls = {
  minsTens: document.querySelector('#mins-tens .digit'),
  minsOnes: document.querySelector('#mins-ones .digit'),
  secsTens: document.querySelector('#secs-tens .digit'),
  secsOnes: document.querySelector('#secs-ones .digit'),
};


let settings = loadSettings();
let mode     = 'focus'; 
let timer    = createTimer('focus');

let prevDigits = { minsTens: '', minsOnes: '', secsTens: '', secsOnes: '' };


function init() {
  initProgressBar();
  applySettings();
  renderHistory(loadHistory());
  setMode('focus', false);
  setBodyState('idle');

  renderTime(settings.focusMins * 60, 0);
}


function createTimer(currentMode) {
  const durationSecs = (currentMode === 'focus'
    ? settings.focusMins
    : settings.breakMins) * 60;

  return new Timer(durationSecs)
    .onTick(handleTick)
    .onExpire(handleExpire);
}


function handleTick(remaining, progress, state) {
  renderTime(remaining, progress);
  setBodyState(state);

  if (remaining % 60 === 0 || remaining <= 10) {
    const mins = Math.floor(remaining / 60);
    const secs = remaining % 60;
    timerSR.textContent = `${mins} minutes ${secs} seconds remaining`;
  }
}


function handleExpire() {
  playChime();
  triggerSparkles();
  flashTimerFace();

  if (mode === 'focus') {
    const sessions = addSession(settings.focusMins);
    renderHistory(sessions);

    modeLabel.textContent = 'well done ✦';
    setTimeout(() => switchMode('break'), 1600);
  } else {
    modeLabel.textContent = 'ready?';
    setTimeout(() => switchMode('focus'), 1600);
  }
}


function switchMode(nextMode) {
  setMode(nextMode, true);
  timer = createTimer(nextMode);
  timer.start();
  setBodyState('running');
  updateBtnLabel('running');
}

function setMode(nextMode, animated) {
mode = nextMode;

body.classList.toggle('mode-focus', mode === 'focus');
body.classList.toggle('mode-break', mode === 'break');

modeLabel.textContent =
mode === 'focus'
? 'focus'
: 'break time';

const catLabel = document.querySelector('.cat-label');

if (mode === 'break') {
catLabel.textContent = 'napping...';
} else {
catLabel.textContent = 'locked in';
}
}


function renderTime(remaining, progress) {
  const totalSecs = Math.max(0, remaining);
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;

  const m1 = String(Math.floor(mins / 10));
  const m2 = String(mins % 10);
  const s1 = String(Math.floor(secs / 10));
  const s2 = String(secs % 10);

  updateDigit('minsTens', m1);
  updateDigit('minsOnes', m2);
  updateDigit('secsTens', s1);
  updateDigit('secsOnes', s2);

  updateProgressBar(progress);
}

function updateDigit(key, value) {
  const el = digitEls[key];
  if (!el) return;

  if (el.textContent !== value) {
    el.classList.remove('flipping');
    void el.offsetWidth; 
    el.textContent = value;
    el.classList.add('flipping');

    el.addEventListener('animationend', () => {
      el.classList.remove('flipping');
    }, { once: true });
  }
}


function updateBtnLabel(state) {
  if (state === 'running') {
    btnStart.textContent = 'pause';
    btnStart.setAttribute('aria-label', 'Pause timer');
  } else if (state === 'paused') {
    btnStart.textContent = 'resume';
    btnStart.setAttribute('aria-label', 'Resume timer');
  } else {
    btnStart.textContent = 'start';
    btnStart.setAttribute('aria-label', 'Start timer');
  }
}

function setBodyState(state) {
  body.classList.remove('state-idle', 'state-running', 'state-paused', 'state-expired');
  body.classList.add(`state-${state}`);
}


function applySettings() {
  focusSlider.value = settings.focusMins;
  breakSlider.value = settings.breakMins;
  focusValue.textContent = `${settings.focusMins}m`;
  breakValue.textContent = `${settings.breakMins}m`;
}

focusSlider.addEventListener('input', () => {
  settings.focusMins = Number(focusSlider.value);
  focusValue.textContent = `${settings.focusMins}m`;
  saveSettings(settings);
});

breakSlider.addEventListener('input', () => {
  settings.breakMins = Number(breakSlider.value);
  breakValue.textContent = `${settings.breakMins}m`;
  saveSettings(settings);
});


settingsBtn.addEventListener('click', () => {
  const isOpen = settingsPanel.classList.toggle('open');
  settingsBtn.classList.toggle('open', isOpen);
  settingsBtn.setAttribute('aria-expanded', isOpen);
  settingsPanel.setAttribute('aria-hidden', !isOpen);
});


btnStart.addEventListener('click', () => {
  primeAudio(); 

  const state = timer.state;

  if (state === 'idle' || state === 'paused') {
    timer.start();
    setBodyState('running');
    updateBtnLabel('running');
  } else if (state === 'running') {
    timer.pause();
    setBodyState('paused');
    updateBtnLabel('paused');
  }
});

btnReset.addEventListener('click', () => {
  const durationSecs = (mode === 'focus'
    ? settings.focusMins
    : settings.breakMins) * 60;

  timer.reset(durationSecs);
  setBodyState('idle');
  updateBtnLabel('idle');
  renderTime(durationSecs, 0);
});


function renderHistory(sessions) {
  if (!sessions || sessions.length === 0) {
    historyEmpty.style.display = '';
    sessionList.innerHTML = '';
    return;
  }

  historyEmpty.style.display = 'none';
  sessionList.innerHTML = '';

  sessions.forEach((s, i) => {
    const li = document.createElement('li');
    li.className = 'session-item';
    li.style.animationDelay = `${i * 40}ms`;
    li.innerHTML = `
      <span class="session-dot" aria-hidden="true"></span>
      <span class="session-time">${s.completedAt}</span>
      <span class="session-duration">· ${s.duration}m focus</span>
    `;
    sessionList.appendChild(li);
  });
}


document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault();
    btnStart.click();
  }
  if (e.code === 'KeyR' && e.target === document.body) {
    btnReset.click();
  }
});


init();
