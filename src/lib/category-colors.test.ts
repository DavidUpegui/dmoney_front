import {
  CATEGORY_COLORS,
  categoryColorHex,
  categoryColorLabel,
  categoryColorTint,
  DEFAULT_CATEGORY_COLOR,
  resolveCategoryColor,
} from './category-colors';

describe('category colors', () => {
  it('resolves a known token', () => {
    expect(resolveCategoryColor('amber')).toMatchObject({ token: 'amber', label: 'Amber' });
  });

  it('falls back to the default for null and unknown tokens', () => {
    expect(resolveCategoryColor(null).token).toBe(DEFAULT_CATEGORY_COLOR);
    expect(resolveCategoryColor('not-a-color').token).toBe(DEFAULT_CATEGORY_COLOR);
    expect(categoryColorLabel('not-a-color')).toBeNull();
  });

  it('returns the light and dark hex for a token', () => {
    expect(categoryColorHex('amber', 'light')).toBe('#B45309');
    expect(categoryColorHex('amber', 'dark')).toBe('#FBBF24');
  });

  it('derives a tinted background from the resolved color', () => {
    expect(categoryColorTint('amber', 'light')).toBe('#B4530929');
  });

  it('exposes twelve unique tokens', () => {
    const tokens = CATEGORY_COLORS.map((option) => option.token);
    expect(new Set(tokens).size).toBe(tokens.length);
    expect(tokens).toHaveLength(12);
  });
});
