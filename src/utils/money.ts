const MAX_INTEGER_DIGITS = 12;
const MAX_DECIMALS = 2;

/**
 * Formats a COP amount while it is being typed: dots group thousands, the
 * comma opens the decimals and anything else is discarded. A decimal dot from
 * the keyboard is normalized to a comma when it is the last character typed.
 */
export function formatMoneyInput(raw: string): string {
  let input = raw;
  if (input.endsWith('.') && !input.includes(',')) {
    input = `${input.slice(0, -1)},`;
  }

  const cleaned = input.replace(/[^\d,]/g, '');
  const commaIndex = cleaned.indexOf(',');
  const hasComma = commaIndex >= 0;
  const integerRaw = (hasComma ? cleaned.slice(0, commaIndex) : cleaned).replace(/\D/g, '');
  const decimalsRaw = hasComma ? cleaned.slice(commaIndex + 1).replace(/\D/g, '') : '';

  const integerDigits = integerRaw.replace(/^0+(?=\d)/, '').slice(0, MAX_INTEGER_DIGITS);
  const grouped = integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  if (!hasComma) {
    return grouped;
  }

  return `${grouped.length > 0 ? grouped : '0'},${decimalsRaw.slice(0, MAX_DECIMALS)}`;
}

/** Converts the formatted display back to the number sent to the API. */
export function parseMoneyInput(display: string): number {
  return Number(display.trim().replace(/\./g, '').replace(',', '.'));
}

/** Formats an API amount for the edit form (no trailing zeros). */
export function formatMoneyValue(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '';
  }
  return formatMoneyInput(String(amount).replace('.', ','));
}
