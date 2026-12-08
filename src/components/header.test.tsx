import { render } from '@testing-library/react-native';

import { Header, HeaderAction } from './header';

describe('Header', () => {
  it('renders the hero content and the action', async () => {
    const view = await render(
      <Header
        title="Movements"
        icon="movements"
        eyebrow="TRACKER"
        action={<HeaderAction label="Close" onPress={jest.fn()} />}
      />,
    );

    expect(view.getByText('TRACKER')).toBeTruthy();
    expect(view.getByText('Movements')).toBeTruthy();
    expect(view.getByText('Close')).toBeTruthy();
  });

  it('fdes07_exposes_the_action_as_a_labelled_button', async () => {
    const view = await render(
      <Header
        title="Movements"
        icon="movements"
        action={<HeaderAction label="Close" accessibilityLabel="Close form" onPress={jest.fn()} />}
      />,
    );

    expect(view.getByRole('button', { name: 'Close form' })).toBeTruthy();
  });
});
