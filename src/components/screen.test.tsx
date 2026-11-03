import { fireEvent, render } from '@testing-library/react-native';
import { View } from 'react-native';

import { Screen } from './screen';

describe('Screen scroll top', () => {
  it('reports when the scroll crosses the top edge', async () => {
    const onScrollTopChange = jest.fn();
    const view = await render(
      <Screen scroll onScrollTopChange={onScrollTopChange}>
        <View />
      </Screen>,
    );

    const scroll = view.getByTestId('screen-scroll');

    await fireEvent.scroll(scroll, {
      nativeEvent: { contentOffset: { y: 120 } },
    });
    expect(onScrollTopChange).toHaveBeenCalledWith(false);

    await fireEvent.scroll(scroll, {
      nativeEvent: { contentOffset: { y: 0 } },
    });
    expect(onScrollTopChange).toHaveBeenLastCalledWith(true);
  });
});
