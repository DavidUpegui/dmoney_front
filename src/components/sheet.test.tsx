import { fireEvent, render } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Sheet } from './sheet';

describe('Sheet', () => {
  it('renders its content when visible', async () => {
    const view = await render(
      <Sheet visible onClose={jest.fn()}>
        <Text>Sheet body</Text>
      </Sheet>,
    );

    expect(view.getByText('Sheet body')).toBeTruthy();
  });

  it('does not render when hidden', async () => {
    const view = await render(
      <Sheet visible={false} onClose={jest.fn()}>
        <Text>Sheet body</Text>
      </Sheet>,
    );

    expect(view.queryByText('Sheet body')).toBeNull();
  });

  it('closes from the backdrop', async () => {
    const onClose = jest.fn();
    const view = await render(
      <Sheet visible onClose={onClose} dismissLabel="Dismiss test sheet">
        <Text>Sheet body</Text>
      </Sheet>,
    );

    await fireEvent.press(view.getByLabelText('Dismiss test sheet'));

    expect(onClose).toHaveBeenCalled();
  });
});
