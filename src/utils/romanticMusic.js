/**
 * Lightweight Web Audio API romantic music-box & warm pad synthesizer.
 * Starts strictly after user interaction and ramps volume smoothly.
 */
class RomanticMusicPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.intervalId = null;
    this.playing = false;
    this.step = 0;

    // Gentle dreamy music-box progression (Cmaj7 -> Am7 -> Fmaj7 -> G6)
    this.melodyNotes = [
      523.25, 659.25, 783.99, 987.77, 783.99, 659.25,
      440.0, 523.25, 659.25, 783.99, 659.25, 523.25,
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      392.0, 493.88, 587.33, 659.25, 587.33, 493.88,
    ];
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    return true;
  }

  playNote(freq) {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Soft bell/music-box envelope
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

    osc.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 1.5);
  }

  start() {
    if (this.playing) return true;
    if (!this.initContext()) return false;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.playing = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 0.6);

    // Play immediately on user toggle, then continue gentle arpeggio
    this.playNote(this.melodyNotes[this.step % this.melodyNotes.length]);
    this.step += 1;

    this.intervalId = window.setInterval(() => {
      if (!this.playing) return;
      this.playNote(this.melodyNotes[this.step % this.melodyNotes.length]);
      this.step += 1;
    }, 580);

    return true;
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  toggle() {
    if (this.playing) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const romanticMusic = new RomanticMusicPlayer();
