import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const SRC = fileURLToPath(new URL('../..', import.meta.url));
const MOTION_QUERY = '@media (prefers-reduced-motion: no-preference)';
const MOTION_DECLARATION = /(?:^|[;{\s])(transition|animation)(?:-[a-z-]+)?\s*:/;

const cssFiles = (readdirSync(SRC, { recursive: true }) as string[])
  .filter((file) => file.endsWith('.css'))
  .map((file) => join(SRC, file));

const stripBlock = (css: string, start: number): string => {
  let depth = 0;
  for (let i = css.indexOf('{', start); i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}' && --depth === 0) return css.slice(0, start) + css.slice(i + 1);
  }
  return css.slice(0, start);
};

const withoutMotionQueries = (css: string): string => {
  let rest = css;
  for (let at = rest.indexOf(MOTION_QUERY); at !== -1; at = rest.indexOf(MOTION_QUERY)) {
    rest = stripBlock(rest, at);
  }
  return rest;
};

describe('motion guard', () => {
  it('finds the stylesheets', () => {
    expect(cssFiles.length).toBeGreaterThan(5);
  });

  it('strips nested blocks of the motion query', () => {
    const css = `a{color:red}${MOTION_QUERY}{a{transition:x}@media (hover:hover){a:hover{transform:y}}}b{top:0}`;
    expect(withoutMotionQueries(css)).toBe('a{color:red}b{top:0}');
  });

  it.each(cssFiles.map((file) => [file.slice(SRC.length), file]))(
    '%s keeps transitions and animations behind prefers-reduced-motion',
    (_, file) => {
      expect(withoutMotionQueries(readFileSync(file, 'utf8'))).not.toMatch(MOTION_DECLARATION);
    },
  );
});
