import {
  CATEGORY_COLORS,
  categoryColorHex,
  categoryColorLabel,
  categoryColorTint,
  resolveCategoryColor,
} from './category-colors';

describe('category colors', () => {
  it('resolves a known token', () => {
    expect(resolveCategoryColor('amber')).toMatchObject({ token: 'amber', label: 'Amber' });
  });

  it('treats null and unknown tokens as no color', () => {
    expect(resolveCategoryColor(null)).toBeNull();
    expect(resolveCategoryColor('not-a-color')).toBeNull();
    expect(categoryColorLabel(null)).toBeNull();
    expect(categoryColorLabel('not-a-color')).toBeNull();
  });

  it('returns the light and dark hex for a token', () => {
    expect(categoryColorHex('amber', 'light')).toBe('#B45309');
    expect(categoryColorHex('amber', 'dark')).toBe('#FBBF24');
    expect(categoryColorHex(null, 'light')).toBeNull();
  });

  it('derives a tinted background from a token and none from no color', () => {
    expect(categoryColorTint('amber', 'light')).toBe('#B4530929');
    expect(categoryColorTint(null, 'light')).toBeUndefined();
  });

  it('exposes twelve unique tokens', () => {
    const tokens = CATEGORY_COLORS.map((option) => option.token);
    expect(new Set(tokens).size).toBe(tokens.length);
    expect(tokens).toHaveLength(12);
  });
});
