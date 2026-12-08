import { render } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { lightColors } from '@/theme';

import { ThemedText, type ThemedTextTone } from './themed-text';

async function colorOf(tone: ThemedTextTone, label: string): Promise<string | undefined> {
  const view = await render(<ThemedText tone={tone}>{label}</ThemedText>);
  const style = StyleSheet.flatten(view.getByText(label).props.style);

  return style?.color;
}

describe('ThemedText', () => {
  it('fdes02_defaults_to_ink', async () => {
    expect(await colorOf('default', 'default copy')).toBe(lightColors.ink);
  });

  it('fdes02_maps_every_tone_to_its_token', async () => {
    const tones: [ThemedTextTone, string][] = [
      ['secondary', lightColors.inkSecondary],
      ['faint', lightColors.inkFaint],
      ['primary', lightColors.primary],
      ['income', lightColors.income],
      ['outcome', lightColors.outcome],
      ['transfer', lightColors.transfer],
      ['danger', lightColors.danger],
      ['onPrimary', lightColors.onPrimary],
    ];

    for (const [tone, color] of tones) {
      expect(await colorOf(tone, tone)).toBe(color);
    }
  });
});
