import { formatMoneyInput, formatMoneyValue, parseMoneyInput } from './money';

describe('formatMoneyInput', () => {
  it('groups thousands with dots', () => {
    expect(formatMoneyInput('12500')).toBe('12.500');
    expect(formatMoneyInput('1250050')).toBe('1.250.050');
  });

  it('keeps a comma and at most two decimals', () => {
    expect(formatMoneyInput('12500,5')).toBe('12.500,5');
    expect(formatMoneyInput('12500,50')).toBe('12.500,50');
    expect(formatMoneyInput('12500,567')).toBe('12.500,56');
    expect(formatMoneyInput(',5')).toBe('0,5');
  });

  it('normalizes a trailing decimal dot to a comma', () => {
    expect(formatMoneyInput('12500.')).toBe('12.500,');
  });

  it('drops separators, currency symbols and leading zeros', () => {
    expect(formatMoneyInput('$ 12.500,50')).toBe('12.500,50');
    expect(formatMoneyInput('00012500')).toBe('12.500');
    expect(formatMoneyInput('')).toBe('');
  });
});

describe('parseMoneyInput', () => {
  it('removes the thousands dots before parsing', () => {
    expect(parseMoneyInput('12.500')).toBe(12500);
    expect(parseMoneyInput('12.500,50')).toBe(12500.5);
    expect(parseMoneyInput('1.250.050,25')).toBe(1250050.25);
    expect(parseMoneyInput('42,5')).toBe(42.5);
    expect(parseMoneyInput('0')).toBe(0);
  });
});

describe('formatMoneyValue', () => {
  it('prefills an API amount without trailing zeros', () => {
    expect(formatMoneyValue(12500)).toBe('12.500');
    expect(formatMoneyValue(12500.5)).toBe('12.500,5');
    expect(formatMoneyValue(42.5)).toBe('42,5');
  });
});
