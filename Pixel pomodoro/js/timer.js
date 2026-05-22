
export class Timer {
  #duration   = 0;   // total seconds for this session
  #remaining  = 0;   // seconds left
  #intervalId = null;
  #state      = 'idle'; // 'idle' | 'running' | 'paused' | 'expired'

  #onTickCb   = null;
  #onExpireCb = null;

  constructor(durationSeconds) {
    this.#duration  = durationSeconds;
    this.#remaining = durationSeconds;
  }


  get state()     { return this.#state; }
  get remaining() { return this.#remaining; }
  get duration()  { return this.#duration; }
  get progress()  {
    if (this.#duration === 0) return 0;
    return 1 - (this.#remaining / this.#duration);
  }

  onTick(cb)   { this.#onTickCb   = cb; return this; }
  onExpire(cb) { this.#onExpireCb = cb; return this; }

  start() {
    if (this.#state === 'running') return;
    if (this.#state === 'expired') return;

    this.#state = 'running';
    this.#tick(); // immediate first tick so UI updates instantly
    this.#intervalId = setInterval(() => this.#tick(), 1000);
  }

  pause() {
    if (this.#state !== 'running') return;
    this.#clearInterval();
    this.#state = 'paused';
    this.#onTickCb?.(this.#remaining, this.progress, this.#state);
  }

  reset(newDurationSeconds) {
    this.#clearInterval();
    this.#duration  = newDurationSeconds ?? this.#duration;
    this.#remaining = this.#duration;
    this.#state     = 'idle';
    this.#onTickCb?.(this.#remaining, this.progress, this.#state);
  }

  setDuration(seconds) {
    // Only takes effect on next reset
    this.#duration = seconds;
  }


  #tick() {
    this.#onTickCb?.(this.#remaining, this.progress, this.#state);

    if (this.#remaining <= 0) {
      this.#clearInterval();
      this.#state = 'expired';
      this.#onExpireCb?.();
      return;
    }

    this.#remaining = Math.max(0, this.#remaining - 1);
  }

  #clearInterval() {
    if (this.#intervalId !== null) {
      clearInterval(this.#intervalId);
      this.#intervalId = null;
    }
  }
}
