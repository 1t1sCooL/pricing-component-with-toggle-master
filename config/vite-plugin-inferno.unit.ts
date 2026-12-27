import { describe, expect, it } from 'vitest';

import { inferno } from './vite-plugin-inferno';

type Transform = (code: string, id: string) => Promise<{ code: string; map: string | null } | null>;

const transform = inferno().transform as unknown as Transform;

describe('inferno vite plugin', () => {
  it('runs before Vite core transforms', () => {
    expect(inferno().enforce).toBe('pre');
  });

  it('compiles JSX into newVNode calls with auto-imports', async () => {
    const result = await transform(
      'export const A = (p: { n: string }) => <p className="a">{p.n}</p>;',
      '/src/a.tsx',
    );
    expect(result?.code).toContain('newVNode');
    expect(result?.code).toMatch(/from ["']inferno["']/);
    expect(result?.code).not.toContain(': {');
    expect(result?.map).toEqual(expect.any(String));
  });

  it('compiles a component reference into newComponentVNode', async () => {
    const result = await transform('const B = () => <A />;', '/src/b.tsx');
    expect(result?.code).toContain('newComponentVNode');
  });

  it('handles ids with a query string', async () => {
    const result = await transform('const C = () => <i />;', '/src/c.tsx?v=1');
    expect(result?.code).toContain('newVNode');
  });

  it('skips non-TSX modules and dependencies', async () => {
    expect(await transform('export const a = 1;', '/src/a.ts')).toBeNull();
    expect(await transform('const D = () => <i />;', '/node_modules/x/d.tsx')).toBeNull();
  });
});
