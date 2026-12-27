import { transformAsync } from '@babel/core';
import type { Plugin } from 'vite';

const TSX = /\.tsx$/;

/**
 * Compiles JSX with babel-plugin-inferno: element shapes and child flags are
 * resolved at build time into newVNode() calls, so the runtime never
 * normalises children for static markup. Types are stripped by Babel too.
 */
export const inferno = (): Plugin => ({
  name: 'inferno-jsx',
  enforce: 'pre',
  transform: async (code, id) => {
    const file = id.split('?', 1)[0] ?? id;
    if (!TSX.test(file) || file.includes('/node_modules/')) return null;

    const result = await transformAsync(code, {
      filename: file,
      babelrc: false,
      configFile: false,
      sourceMaps: true,
      presets: [['@babel/preset-typescript', { onlyRemoveTypeImports: true }]],
      plugins: [['babel-plugin-inferno', { imports: true }]],
    });

    if (!result?.code) return null;
    // Babel types its map as deeply readonly; Rolldown accepts the JSON form as is.
    return { code: result.code, map: result.map ? JSON.stringify(result.map) : null };
  },
});
