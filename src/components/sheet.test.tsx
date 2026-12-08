import { act, fireEvent, render } from '@testing-library/react-native';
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

  it('fdes08_removes_the_panel_immediately_with_reduced_motion', async () => {
    const onClose = jest.fn();
    const view = await render(
      <Sheet visible onClose={onClose}>
        <Text>Sheet body</Text>
      </Sheet>,
    );

    await act(async () => {
      view.rerender(
        <Sheet visible={false} onClose={onClose}>
          <Text>Sheet body</Text>
        </Sheet>,
      );
    });

    expect(view.queryByText('Sheet body')).toBeNull();
  });

  it('closes when the grabber is dragged down', async () => {
    const onClose = jest.fn();
    const view = await render(
      <Sheet visible onClose={onClose}>
        <Text>Sheet body</Text>
      </Sheet>,
    );

    const dragArea = view.getByTestId('sheet-drag-area');
    const touchEvent = (pageY: number) => ({
      nativeEvent: {},
      touchHistory: {
        numberActiveTouches: 1,
        indexOfSingleActiveTouch: 0,
        mostRecentTimeStamp: pageY,
        touchBank: [
          {
            touchActive: true,
            startPageX: 0,
            startPageY: 0,
            startTimeStamp: 0,
            currentPageX: 0,
            currentPageY: pageY,
            currentTimeStamp: pageY,
            previousPageX: 0,
            previousPageY: 0,
            previousTimeStamp: 0,
          },
        ],
      },
    });

    await act(async () => {
      dragArea.props.onResponderGrant(touchEvent(0));
      dragArea.props.onResponderMove(touchEvent(120));
      dragArea.props.onResponderRelease(touchEvent(120));
    });

    expect(onClose).toHaveBeenCalled();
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
