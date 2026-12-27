import * as assert from 'assert';
import { moveNote, previewRange } from '../../drag';

suite('Drag to edit', () => {
  for (const eol of ['\n', '\r\n']) {
    test('maps preview offsets for ' + JSON.stringify(eol), () => {
      const abc = 'X:1\nT:🎼\\\\\nK:C\nCDE';
      const text = abc.replace(/\n/g, eol);
      for (let start = 0; start < abc.length; start++) {
        const range = previewRange(text, start, start + 1)!;
        assert.strictEqual(text.slice(range.from, range.to).replace(/\r\n/g, '\n'), abc[start]);
      }
    });
  }

  test('rejects invalid and out-of-bounds offsets', () => {
    for (const [start, end] of [[-1, 1], [0, 0], [2, 1], [0, 4], [0.5, 2], [0, NaN]]) {
      assert.strictEqual(previewRange('C\r\nD', start, end), undefined);
    }
  });

  test('preserves annotations, decorations, grace notes and inline fields', () => {
    const prefix = '"Am"!fermata![K:D]{abc}^';
    assert.deepStrictEqual(moveNote(prefix + 'B2', -1), {
      offset: prefix.length, length: 1, note: 'c'
    });
  });

  test('leaves chords, malformed tokens and ambiguous selections alone', () => {
    for (const source of ['[CEG]', '[C]', '{abc}', '[K:G]', 'CD', 'C[', '"C', 'z', 'C\nD']) {
      assert.strictEqual(moveNote(source, 1), undefined);
    }
  });

  test('clamps pitches and rejects invalid steps', () => {
    assert.strictEqual(moveNote('D', 100)?.note, 'C,,,,');
    assert.strictEqual(moveNote('D', -100)?.note, "b''''");
    for (const step of [0, NaN, Infinity, 1.5]) {
      assert.strictEqual(moveNote('D', step), undefined);
    }
  });
});
