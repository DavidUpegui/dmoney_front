import {
  CATEGORY_ICON_OPTIONS,
  categoryIconLabel,
  categoryIconOption,
  DEFAULT_CATEGORY_ICON,
} from './category-icon';

describe('category icons', () => {
  it('resolves a known slug', () => {
    expect(categoryIconOption('house').slug).toBe('house');
    expect(categoryIconLabel('house')).toBe('House');
  });

  it('falls back to the default for null and unknown slugs', () => {
    expect(categoryIconOption(null).slug).toBe(DEFAULT_CATEGORY_ICON);
    expect(categoryIconOption('not-an-icon').slug).toBe(DEFAULT_CATEGORY_ICON);
    expect(categoryIconLabel('not-an-icon')).toBeNull();
  });

  it('exposes unique slugs', () => {
    const slugs = CATEGORY_ICON_OPTIONS.map((option) => option.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('offers the expanded catalog', () => {
    expect(CATEGORY_ICON_OPTIONS.length).toBeGreaterThanOrEqual(130);
  });
});
