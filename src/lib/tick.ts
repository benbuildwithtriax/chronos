/**
 * Optional mechanical sounds for the Time Navigator and the opening sequence.
 * Nothing plays unless the visitor has switched sound on: the AudioContext is
 * only created from that click, so audio can never start by itself.
 */
let ctx: AudioContext | null = null;

export function enableSound(): boolean {
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return false;
    ctx ??= new Ctor();
    void ctx.resume();
    return true;
  } catch {
    return false;
  }
}

export function disableSound() {
  void ctx?.suspend();
}

/** A short click: "year" is faint, "decade" is a firmer tick, "century" a low chime. */
export function tick(kind: "year" | "decade" | "century") {
  if (!ctx || ctx.state !== "running") return;
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const [freq, level, length] = kind === "century" ? [392, 0.16, 0.5] : kind === "decade" ? [1250, 0.11, 0.06] : [2100, 0.035, 0.025];
  osc.type = kind === "century" ? "sine" : "square";
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(level, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.02);
}
