import { formatAmount } from './format';

describe('formatAmount', () => {
  it('ffound06_formats_cop', () => {
    expect(formatAmount(12500)).toBe('$\u00a012.500');
  });

  it('ffound06_formats_zero', () => {
    expect(formatAmount(0)).toBe('$\u00a00');
  });

  it('ffound06_keeps_up_to_two_decimals', () => {
    expect(formatAmount(42.5)).toBe('$\u00a042,5');
    expect(formatAmount(12500.55)).toBe('$\u00a012.500,55');
  });
});
