"use client";

export type PS5SoundType = "hover" | "select" | "back" | "switch" | "trophy";

class PS5AudioEngine {
  private ctx: AudioContext | null = null;
  private lastHoverAt = 0;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public play(type: PS5SoundType, enabled: boolean) {
    if (!enabled) return;

    // Throttle rapid hover events so moving fast across cards sounds silky
    if (type === "hover") {
      const nowMs = performance.now();
      if (nowMs - this.lastHoverAt < 55) return;
      this.lastHoverAt = nowMs;
    }

    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (type) {
      case "hover": {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc1.type = "sine";
        osc2.type = "triangle";
        osc1.frequency.setValueAtTime(780, now);
        osc1.frequency.exponentialRampToValueAtTime(1040, now + 0.045);

        osc2.frequency.setValueAtTime(1560, now);
        osc2.frequency.exponentialRampToValueAtTime(1760, now + 0.045);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(2600, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.08);
        osc2.stop(now + 0.08);
        break;
      }

      case "select": {
        const notes = [587.33, 880, 1174.66]; // D5, A5, D6 PS5 glass confirm
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const t = now + idx * 0.028;

          osc.type = idx === 2 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, t);

          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(0.06 / (idx + 1), t + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(t);
          osc.stop(t + 0.24);
        });
        break;
      }

      case "back": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(740, now);
        osc.frequency.exponentialRampToValueAtTime(392, now + 0.14);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.055, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.17);
        break;
      }

      case "switch": {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(990, now + 0.07);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.05, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.12);
        break;
      }

      case "trophy": {
        // Crystalline PS5 Trophy Unlock Fanfare
        const chord = [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0];
        chord.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const shimmer = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = now + i * 0.055;

          osc.type = "sine";
          shimmer.type = "triangle";
          osc.frequency.setValueAtTime(freq, start);
          shimmer.frequency.setValueAtTime(freq * 1.003, start);

          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.linearRampToValueAtTime(0.055, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.75);

          osc.connect(gain);
          shimmer.connect(gain);
          gain.connect(ctx.destination);

          osc.start(start);
          shimmer.start(start);
          osc.stop(start + 0.78);
          shimmer.stop(start + 0.78);
        });
        break;
      }
    }
  }
}

export const ps5Audio = new PS5AudioEngine();
