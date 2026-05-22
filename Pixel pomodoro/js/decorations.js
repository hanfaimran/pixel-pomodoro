const SEGMENT_COUNT = 20;

export function initProgressBar() {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  bar.innerHTML = '';
  for (let i = 0; i < SEGMENT_COUNT; i++) {
    const seg = document.createElement('div');
    seg.className = 'progress-segment';
    seg.dataset.index = i;
    bar.appendChild(seg);
  }
}

export function updateProgressBar(progress) {
  const segments = document.querySelectorAll('.progress-segment');
  const filledCount = Math.round(progress * SEGMENT_COUNT);
  segments.forEach((seg, i) => {
    seg.classList.toggle('filled', i < filledCount);
  });
}


export function triggerSparkles() {
  const burst = document.getElementById('sparkle-burst');
  if (!burst) return;

  const sparkles = burst.querySelectorAll('.sparkle');
  const angles = [315, 355, 35, 200, 145, 100];
  const distances = [55, 65, 58, 60, 52, 70];

  burst.classList.add('active');

  sparkles.forEach((s, i) => {
    const angle = (angles[i] * Math.PI) / 180;
    const dist  = distances[i];
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;

    s.style.setProperty('--tx', `${tx}px`);
    s.style.setProperty('--ty', `${ty}px`);
    s.style.animation = 'none';

    // Force reflow so re-triggering works
    void s.offsetWidth;
    s.style.animation = 'sparkle-out 900ms ease-out forwards';
  });

  setTimeout(() => {
    burst.classList.remove('active');
    sparkles.forEach(s => { s.style.animation = 'none'; });
  }, 1000);
}


export function showCat() {
  const wrap = document.getElementById('cat-wrap');
  if (!wrap) return;
  wrap.classList.add('visible');
}

export function hideCat() {
  const wrap = document.getElementById('cat-wrap');
  if (!wrap) return;
  wrap.classList.remove('visible');
}


export function flashTimerFace() {
  const face = document.querySelector('.timer-face');
  if (!face) return;
  face.classList.add('complete-flash');
  setTimeout(() => face.classList.remove('complete-flash'), 700);
}
