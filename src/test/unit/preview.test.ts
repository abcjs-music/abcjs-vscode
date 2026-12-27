import * as assert from 'assert';
import { ClickRecord, isDoubleClick, normalizeContent, serializeForWebview } from '../../preview';

suite('normalizeContent', () => {
  test('leaves LF content untouched', () => {
    assert.strictEqual(normalizeContent('X:1\nK:C\nCDE', 'LF'), 'X:1\nK:C\nCDE');
  });

  test('collapses CRLF to LF', () => {
    assert.strictEqual(normalizeContent('X:1\r\nK:C\r\nCDE', 'CRLF'), 'X:1\nK:C\nCDE');
  });

  test('leaves a lone CR untouched', () => {
    assert.strictEqual(normalizeContent('a\rb\r\nc', 'CRLF'), 'a\rb\nc');
  });

  test('doubles backslashes when embedding into a template literal', () => {
    assert.strictEqual(normalizeContent('a\\b', 'LF', true), 'a\\\\b');
  });

  test('does not double backslashes on the postMessage path', () => {
    assert.strictEqual(normalizeContent('a\\b', 'CRLF'), 'a\\b');
  });

  test('combines backslash escaping with CRLF collapsing', () => {
    assert.strictEqual(normalizeContent('a\\\r\nb', 'CRLF', true), 'a\\\\\nb');
  });
});

suite('isDoubleClick', () => {
  const doc = { name: 'a.abc' };
  const otherDoc = { name: 'b.abc' };
  const click = (overrides: Partial<ClickRecord<object>> = {}): ClickRecord<object> => ({
    document: doc, version: 1, start: 10, end: 11, time: 1000, ...overrides,
  });

  test('same note within the window is a double-click', () => {
    assert.strictEqual(isDoubleClick(click(), click({ time: 1400 }), 500), true);
  });

  test('exactly at the window boundary still counts', () => {
    assert.strictEqual(isDoubleClick(click(), click({ time: 1500 }), 500), true);
  });

  test('beyond the window is not a double-click', () => {
    assert.strictEqual(isDoubleClick(click(), click({ time: 1501 }), 500), false);
  });

  test('a different document resets the click history', () => {
    assert.strictEqual(isDoubleClick(click(), click({ document: otherDoc, time: 1100 }), 500), false);
  });

  test('a different document version resets the click history', () => {
    assert.strictEqual(isDoubleClick(click(), click({ version: 2, time: 1100 }), 500), false);
  });

  test('a different position resets the click history', () => {
    assert.strictEqual(isDoubleClick(click(), click({ start: 12, time: 1100 }), 500), false);
    assert.strictEqual(isDoubleClick(click(), click({ end: 12, time: 1100 }), 500), false);
  });

  test('no previous click is not a double-click', () => {
    assert.strictEqual(isDoubleClick(undefined, click(), 500), false);
  });
});

suite('serializeForWebview', () => {
  test('round-trips plain data', () => {
    const data = { content: 'X:1\nK:C\nCDE', options: { responsive: 'resize' }, previewId: 3 };
    assert.deepStrictEqual(JSON.parse(serializeForWebview(data)), data);
  });

  test('escapes < so the JSON cannot break out of a script tag', () => {
    const serialized = serializeForWebview({ content: '</script><script>alert(1)</script>' });
    assert.strictEqual(serialized.includes('<'), false);
    // only '<' is escaped; '>' passes through untouched
    assert.strictEqual(serialized.includes('\\u003c/script>'), true);
  });

  test('escapes < in nested values', () => {
    assert.strictEqual(serializeForWebview({ a: { b: ['<'] } }).includes('<'), false);
  });

  test('still parses back to the original data after escaping', () => {
    const data = { content: 'a < b' };
    assert.deepStrictEqual(JSON.parse(serializeForWebview(data)), data);
  });
});
