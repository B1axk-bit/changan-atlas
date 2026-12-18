const zenChime = (() => {
  const rate = 24000;
  const duration = 7;
  let audio, bell, current;
  const voices = new Set();

  function synthesize(ctx) {
    const buffer = ctx.createBuffer(1, rate * duration, rate);
    const samples = buffer.getChannelData(0);
    // Hz, amplitude, decay and attack in seconds. Slightly split pairs
    // beat slowly as the faster, brighter modes of the bronze die away.
    const modes = [
      [196.0, .052, 1.29, .016], [196.52, .021, 1.13, .019],
      [392.2, .035, 1.02, .009], [393.06, .013, .89, .011],
      [466.7, .012, .69, .007],  [586.6, .009, .46, .006],
      [786.3, .017, .53, .005],  [788.1, .006, .38, .006],
      [1172, .006, .28, .004],   [1581, .004, .18, .003],
      [2178, .002, .09, .002],   [264, .016, .035, .003]
    ];
    for (const [hz, peak, decay, attack] of modes) {
      // Damped sine recurrence avoids evaluating trig functions per sample.
      const w = 2 * Math.PI * hz / rate;
      const d = Math.exp(-1 / (rate * decay));
      const a = 2 * d * Math.cos(w), b = d * d;
      const rise = Math.exp(-1 / (rate * attack));
      let x = 0, prev = -peak * Math.sin(w) / d, remaining = 1;
      const end = Math.min(samples.length, Math.ceil(12 * decay * rate));
      for (let i = 0; i < end; i++) {
        samples[i] += x * (1 - remaining);
        remaining *= rise;
        const next = a * x - b * prev;
        prev = x;
        x = next;
      }
    }
    // Two quiet early reflections, then a soft landing at zero.
    for (let i = samples.length - 1; i >= 1032; i--) {
      samples[i] += .105 * samples[i - 1032];
      if (i >= 1896) samples[i] += .057 * samples[i - 1896];
    }
    const tail = rate / 2;
    for (let i = 0; i < tail; i++) {
      samples[samples.length - 1 - i] *= .5 - .5 * Math.cos(Math.PI * i / tail);
    }
    return buffer;
  }

  function release(voice) {
    if (!voices.delete(voice)) return;
    if (current === voice) current = null;
    clearTimeout(voice.timer);
    voice.cancel?.();
    if (voice.source) {
      voice.source.onended = null;
      voice.source.disconnect();
    }
    voice.gain?.disconnect();
    if (!voices.size) {
      audio = null;
      voice.ctx.close?.()?.catch(() => {});
    }
  }

  function stop() {
    const voice = current;
    if (!voice) return;
    current = null;
    const { ctx, source, gain } = voice;
    if (!source || ctx.state !== 'running') {
      release(voice);
      return;
    }
    const now = ctx.currentTime;
    if (now <= voice.start) {
      source.stop(now);
    } else {
      gain.gain.setValueAtTime(1, now);
      gain.gain.linearRampToValueAtTime(0, now + .085);
      source.stop(now + .095);
    }
    // A device interruption can suspend the audio clock before onended.
    clearTimeout(voice.timer);
    voice.timer = setTimeout(() => release(voice), 250);
  }

  async function play() {
    stop();
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return false;
    let voice;
    try {
      if (!audio || audio.state === 'closed') audio = new Audio();
      const ctx = audio;
      voice = current = { ctx };
      voices.add(voice);
      if (ctx.state !== 'running') {
        const cancelled = new Promise(resolve => {
          voice.cancel = resolve;
          voice.timer = setTimeout(resolve, 2500);
        });
        await Promise.race([ctx.resume(), cancelled]);
        clearTimeout(voice.timer);
        voice.cancel = null;
        if (current !== voice || ctx.state !== 'running') {
          release(voice);
          return false;
        }
      }
      bell ??= synthesize(ctx);
      const source = voice.source = ctx.createBufferSource();
      const gain = voice.gain = ctx.createGain();
      source.buffer = bell;
      source.connect(gain).connect(ctx.destination);
      source.onended = () => release(voice);
      voice.start = ctx.currentTime + .005;
      source.start(voice.start);
      voice.timer = setTimeout(() => release(voice), (duration + 1) * 1000);
      return true;
    } catch {
      if (voice) release(voice);
      return false;
    }
  }

  return { play, stop };
})();
