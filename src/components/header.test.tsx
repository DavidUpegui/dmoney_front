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
});
