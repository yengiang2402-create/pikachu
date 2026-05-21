class TimerService {
  private intervalId: NodeJS.Timeout | null = null;
  private timeLeft = 0;
  private onTickCallback: ((time: number) => void) | null = null;
  private onTimeUpCallback: (() => void) | null = null;

  /**
   * Starts a countdown timer with initial time (seconds).
   * Runs the onTick callback every second, and onTimeUp when time reaches 0.
   */
  start(
    initialTime: number,
    onTick: (time: number) => void,
    onTimeUp: () => void
  ): void {
    this.stop();
    this.timeLeft = initialTime;
    this.onTickCallback = onTick;
    this.onTimeUpCallback = onTimeUp;

    // Trigger initial tick immediately
    this.onTickCallback(this.timeLeft);

    this.intervalId = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
        if (this.onTickCallback) {
          this.onTickCallback(this.timeLeft);
        }

        if (this.timeLeft === 0) {
          this.stop();
          if (this.onTimeUpCallback) {
            this.onTimeUpCallback();
          }
        }
      }
    }, 1000);
  }

  /**
   * Stops/clears the active timer.
   */
  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Pauses the timer without losing the remaining time.
   */
  pause(): void {
    this.stop();
  }

  /**
   * Resumes the timer with the last recorded time left.
   */
  resume(onTick: (time: number) => void, onTimeUp: () => void): void {
    if (this.timeLeft > 0) {
      this.start(this.timeLeft, onTick, onTimeUp);
    }
  }

  getTimeLeft(): number {
    return this.timeLeft;
  }

  setTimeLeft(time: number): void {
    this.timeLeft = time;
  }
}

export const timerService = new TimerService();
