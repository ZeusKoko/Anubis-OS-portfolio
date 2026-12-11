import { MusicTrack } from '../types/portfolio';

class AnubisAudioEngine {
  private ctx: AudioContext | null = null;
  private stepTimer: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public startTrack(track: MusicTrack, onStep?: (step: number) => void): void {
    this.stop();
    const ctx = this.ensureContext();
    const intervalMs = Math.max(140, Math.round((60 / track.bpm / 2) * 1000));
    this.stepIndex = 0;

    const tick = () => {
      if (ctx) {
        this.triggerStep(ctx, track, this.stepIndex);
      }
      onStep?.(this.stepIndex);
      this.stepIndex = (this.stepIndex + 1) % 16;
    };

    tick();
    this.stepTimer = window.setInterval(tick, intervalMs);
  }

  private triggerStep(ctx: AudioContext, track: MusicTrack, step: number): void {
    const now = ctx.currentTime;

    // Warm sub kick on steps 0, 6, 8, 14
    if (step === 0 || step === 6 || step === 8 || step === 14) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    }

    // Crisp rimshot/hi-hat pulse on off-beats
    if (step % 4 === 2) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.045);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    }

    // Warm analog synth chord/arp note
    if (step % 2 === 0) {
      const interval =
        track.scaleIntervals[(step / 2) % track.scaleIntervals.length];
      const freq = track.rootHz * Math.pow(2, interval / 12);
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(780, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    }
  }

  public stop(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }
  public playBootSound(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Cinematic low sub-bass drone
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    const subFilter = ctx.createBiquadFilter();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(55, now);
    subOsc.frequency.linearRampToValueAtTime(73.42, now + 1.8);

    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(220, now);

    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.2, now + 0.3);
    subGain.gain.linearRampToValueAtTime(0.001, now + 2.4);

    subOsc.connect(subFilter);
    subFilter.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 2.5);

    // 2. Startup shimmering chime notes (D minor chord arpeggio)
    const chimeFreqs = [293.66, 349.23, 440.0, 587.33];
    chimeFreqs.forEach((freq, idx) => {
      const chimeTime = now + 1.2 + idx * 0.15;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, chimeTime);

      gain.gain.setValueAtTime(0.001, chimeTime);
      gain.gain.linearRampToValueAtTime(0.1, chimeTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, chimeTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(chimeTime);
      osc.stop(chimeTime + 1.3);
    });
  }
}

export const audioEngine = new AnubisAudioEngine();
