// Pure helpers for the preview content pipeline.
// Deliberately no 'vscode' import: these are unit-tested with plain mocha
// (src/test/unit/) without launching a VS Code instance.

/**
 * Normalize editor content for the preview.
 *
 * CRLF is collapsed to LF so that abcjs offsets into the preview match the
 * document, and backslashes are doubled when the content is embedded into a
 * JS template literal in the webview HTML (the postMessage path uses
 * structured cloning and must not double them).
 */
export function normalizeContent(text: string, eol: 'LF' | 'CRLF', escapeBackslash = false): string {
  let content = text;
  if (escapeBackslash) {
    content = content.replaceAll('\\', '\\\\');
  }
  if (eol === 'CRLF') {
    content = content.replace(/\r\n/g, '\n');
  }
  return content;
}

export interface ClickRecord<T> {
  document: T;
  version: number;
  start: number;
  end: number;
  time: number;
}

/**
 * Two clicks on the same note of the same document version within the window
 * (ms) count as a double-click. Anything else starts a new click history.
 */
export function isDoubleClick<T>(last: ClickRecord<T> | undefined, next: ClickRecord<T>, windowMs: number): boolean {
  return !!last &&
    last.document === next.document &&
    last.version === next.version &&
    last.start === next.start &&
    last.end === next.end &&
    next.time - last.time <= windowMs;
}

/**
 * Serialize data for embedding into the webview HTML.
 * Escapes '<' so the JSON cannot break out of the enclosing script tag.
 */
export function serializeForWebview(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
