import type { ColorScheme } from '@/lib/theme';
import { withAlpha } from '@/theme';

export type CategoryColorToken =
  | 'teal'
  | 'green'
  | 'lime'
  | 'amber'
  | 'orange'
  | 'red'
  | 'pink'
  | 'purple'
  | 'indigo'
  | 'blue'
  | 'cyan'
  | 'stone';

export type CategoryColorOption = {
  token: CategoryColorToken;
  label: string;
  light: string;
  dark: string;
};

/**
 * Palette tokens stored on the wire. The back-end treats them as opaque text,
 * so the front owns the catalog and every color must exist in both schemes.
 */
export const CATEGORY_COLORS: readonly CategoryColorOption[] = [
  { token: 'teal', label: 'Teal', light: '#0F766E', dark: '#2DD4BF' },
  { token: 'green', label: 'Green', light: '#15803D', dark: '#4ADE80' },
  { token: 'lime', label: 'Lime', light: '#4D7C0F', dark: '#A3E635' },
  { token: 'amber', label: 'Amber', light: '#B45309', dark: '#FBBF24' },
  { token: 'orange', label: 'Orange', light: '#C2410C', dark: '#FB923C' },
  { token: 'red', label: 'Red', light: '#B91C1C', dark: '#F87171' },
  { token: 'pink', label: 'Pink', light: '#BE185D', dark: '#F472B6' },
  { token: 'purple', label: 'Purple', light: '#7E22CE', dark: '#C084FC' },
  { token: 'indigo', label: 'Indigo', light: '#4338CA', dark: '#818CF8' },
  { token: 'blue', label: 'Blue', light: '#1D4ED8', dark: '#60A5FA' },
  { token: 'cyan', label: 'Cyan', light: '#0E7490', dark: '#22D3EE' },
  { token: 'stone', label: 'Stone', light: '#57534E', dark: '#A8A29E' },
];

const BY_TOKEN = new Map<string, CategoryColorOption>(
  CATEGORY_COLORS.map((option) => [option.token, option]),
);

function optionFor(token: string | null | undefined): CategoryColorOption | null {
  if (token == null) {
    return null;
  }
  return BY_TOKEN.get(token) ?? null;
}

/** Resolves a palette token. `null`/unknown means no color, not a default. */
export function resolveCategoryColor(
  token: string | null | undefined,
): CategoryColorOption | null {
  return optionFor(token);
}

export function categoryColorHex(
  token: string | null | undefined,
  scheme: ColorScheme,
): string | null {
  const option = optionFor(token);
  if (option == null) {
    return null;
  }
  return scheme === 'dark' ? option.dark : option.light;
}

/** Tinted background for an icon tile. `undefined` means the neutral tile. */
export function categoryColorTint(
  token: string | null | undefined,
  scheme: ColorScheme,
): string | undefined {
  const hex = categoryColorHex(token, scheme);
  return hex == null ? undefined : withAlpha(hex, 0.16);
}

export function categoryColorLabel(token: string | null | undefined): string | null {
  if (token == null) {
    return null;
  }
  return BY_TOKEN.get(token)?.label ?? null;
}
