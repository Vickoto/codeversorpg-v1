// src/lib/pulseManager.ts
import mitt from "mitt";

type PulseEvents = {
  pulse: { intensity: number; cycle: number };
};

class PulseManager {
  private emitter = mitt<PulseEvents>();
  private active = false;
  private cycle = 0;
  private interval: NodeJS.Timeout | null = null;

  start(intervalMs: number = 1000) {
    if (this.active) return;
    this.active = true;
    this.interval = setInterval(() => {
      this.cycle++;
      const intensity = 0.8 + 0.2 * Math.sin(this.cycle * 0.5);
      this.emitter.emit("pulse", { intensity, cycle: this.cycle });
    }, intervalMs);
  }

  stop() {
    this.active = false;
    if (this.interval) clearInterval(this.interval);
  }

  on(handler: (data: { intensity: number; cycle: number }) => void) {
    this.emitter.on("pulse", handler);
  }

  off(handler: (data: { intensity: number; cycle: number }) => void) {
    this.emitter.off("pulse", handler);
  }
}

export const pulseManager = new PulseManager();
