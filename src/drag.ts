const pitches = [
  ...[4, 3, 2, 1, 0].flatMap(n => Array.from('CDEFGAB', p => p + ','.repeat(n))),
  ...[0, 1, 2, 3, 4].flatMap(n => Array.from('cdefgab', p => p + "'".repeat(n))),
];

// abcjs uses UTF-16 offsets into the LF-normalized preview, even on Windows.
export function previewRange(text: string, start: number, end: number) {
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) ||
      start < 0 || start >= end || end > text.length) {
    return;
  }

  let from = start;
  let to = end;
  for (let i = text.indexOf('\r\n'); i >= 0 && i < to; i = text.indexOf('\r\n', i + 2)) {
    if (i < from) { from++; }
    to++;
  }
  if (to <= text.length) {
    return { from, to };
  }
}

// Only change a single unambiguous pitch. Keep annotations, decorations,
// chords, grace groups and inline fields intact, including their accidentals.
export function moveNote(source: string, step: number) {
  if (!Number.isSafeInteger(step) || !step || /[\r\n%]/.test(source)) {
    return;
  }
  const tokens = /"(?:\\.|[^"\\])*"|![^!]*!|\+[^+]*\+|\[[^\[\]]*\]|\{[^{}]*\}|([A-Ga-g][,']*)|(["!+\[\]{}])/g;
  let pitch: RegExpMatchArray | undefined;
  for (const token of source.matchAll(tokens)) {
    if (token[2]) { return; }
    if (token[1]) {
      if (pitch) { return; }
      pitch = token;
    }
  }
  if (!pitch || pitch.index === undefined) { return; }
  const index = pitches.indexOf(pitch[0]);
  if (index < 0) { return; }
  const next = Math.max(0, Math.min(pitches.length - 1, index - step));
  if (next === index) { return; }
  return { offset: pitch.index, length: pitch[0].length, note: pitches[next] };
}
