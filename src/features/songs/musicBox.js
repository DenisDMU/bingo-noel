// Boîte à musique : joue une mélodie note par note avec la Web Audio API.
// Aucun fichier audio : le son est généré par le téléphone.

const NOTE_INDEX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** Fréquence d'une note comme "A4", "F#4" ou "Bb3" (La 4 = 440 Hz). */
export function frequency(note) {
  const match = /^([A-G])([#b]?)(\d)$/.exec(note);
  if (!match) throw new Error(`Note inconnue : ${note}`);
  const [, letter, accidental, octave] = match;
  const semitone = NOTE_INDEX[letter] + (accidental === "#" ? 1 : accidental === "b" ? -1 : 0);
  const midi = (Number(octave) + 1) * 12 + semitone;
  return 440 * 2 ** ((midi - 69) / 12);
}

/** Lit une mélodie "E4:1 E4:1 E4:2 -:1 …" (note:durée en temps, "-" = silence). */
export function parseMelody(text) {
  return text
    .trim()
    .split(/\s+/)
    .map((token) => {
      const [note, beats] = token.split(":");
      const value = Number(beats);
      if (!value || value <= 0) throw new Error(`Durée invalide : ${token}`);
      if (note !== "-") frequency(note);
      return { note: note === "-" ? null : note, beats: value };
    });
}

export function melodyDuration(melody, bpm) {
  return (parseMelody(melody).reduce((sum, n) => sum + n.beats, 0) * 60) / bpm;
}

let context = null;

/** Joue une mélodie. Renvoie une fonction pour l'arrêter ; `onEnd` est appelé à la fin. */
export function playMelody({ melody, bpm }, onEnd) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return () => {};
  context ??= new AudioContext();
  context.resume?.();

  const master = context.createGain();
  master.gain.value = 0.22;
  master.connect(context.destination);

  const beat = 60 / bpm;
  let time = context.currentTime + 0.08;
  const oscillators = [];

  for (const { note, beats } of parseMelody(melody)) {
    const length = beats * beat;
    if (note) {
      const base = frequency(note);
      // Son de boîte à musique : une note douce et une harmonique qui tinte.
      [
        [base, "sine", 1],
        [base * 2, "triangle", 0.25],
      ].forEach(([f, type, level]) => {
        const osc = context.createOscillator();
        const gain = context.createGain();
        const ring = Math.max(0.35, length * 1.6);
        osc.type = type;
        osc.frequency.value = f;
        gain.gain.setValueAtTime(0.0001, time);
        gain.gain.exponentialRampToValueAtTime(level, time + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + ring);
        osc.connect(gain).connect(master);
        osc.start(time);
        osc.stop(time + ring + 0.05);
        oscillators.push(osc);
      });
    }
    time += length;
  }

  const endTimer = setTimeout(onEnd, (time - context.currentTime + 0.4) * 1000);
  return () => {
    clearTimeout(endTimer);
    master.gain.setTargetAtTime(0.0001, context.currentTime, 0.03);
    for (const osc of oscillators) {
      try {
        osc.stop(context.currentTime + 0.1);
      } catch {
        /* déjà arrêtée */
      }
    }
  };
}
