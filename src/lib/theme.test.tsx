import { type ReactNode } from 'react';
import { renderHook } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { darkColors, lightColors } from '@/theme';

import { ThemeProvider, useColors } from './theme';

const mockedUseColorScheme = jest.spyOn(ReactNative, 'useColorScheme');

function wrapper({ children }: { children: ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}

describe('theme provider', () => {
  beforeEach(() => {
    mockedUseColorScheme.mockReset();
  });

  afterAll(() => {
    mockedUseColorScheme.mockRestore();
  });

  it('fdes01_falls_back_to_light_outside_the_provider', async () => {
    const { result } = await renderHook(() => useColors());

    expect(result.current).toBe(lightColors);
  });

  it('fdes01_uses_dark_only_for_the_dark_scheme', async () => {
    mockedUseColorScheme.mockReturnValue('dark');

    const { result } = await renderHook(() => useColors(), { wrapper });

    expect(result.current).toBe(darkColors);
  });

  it('fdes01_treats_an_unknown_scheme_as_light', async () => {
    mockedUseColorScheme.mockReturnValue(null);

    const { result } = await renderHook(() => useColors(), { wrapper });

    expect(result.current).toBe(lightColors);
  });
});
