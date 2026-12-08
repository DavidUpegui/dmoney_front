/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

const ROOTS = ['src/components', 'src/app'];
const STATIC_PALETTE = /\b(lightColors|darkColors)\b/;
const HEX = /#[0-9A-Fa-f]{6}\b/;

type Source = { file: string; source: string };

function sources(dir: string): Source[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sources(full);
    if (!/\.(ts|tsx)$/.test(entry.name) || /\.test\.(ts|tsx)$/.test(entry.name)) return [];

    return [{ file: path.relative(process.cwd(), full), source: fs.readFileSync(full, 'utf8') }];
  });
}

const files = ROOTS.flatMap((root) => sources(path.join(process.cwd(), root)));

describe('theme usage', () => {
  it('fdes03_does_not_import_a_static_palette', () => {
    const offenders = files
      .filter(({ source }) => STATIC_PALETTE.test(source))
      .map(({ file }) => file);

    expect(offenders).toEqual([]);
  });

  it('fdes03_has_no_hardcoded_hex_colors', () => {
    const offenders = files.filter(({ source }) => HEX.test(source)).map(({ file }) => file);

    expect(offenders).toEqual([]);
  });
});
