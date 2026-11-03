import { fireEvent, render } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { IconPicker } from './icon-picker';

describe('IconPicker', () => {
  it('selects an icon and closes the sheet', async () => {
    const onChange = jest.fn();
    const view = await render(<IconPicker value={null} color={null} onChange={onChange} />);

    await fireEvent.press(view.getByLabelText('Icon'));
    expect(view.getByText('Choose icon')).toBeTruthy();

    await fireEvent.press(view.getByLabelText('House icon'));

    expect(onChange).toHaveBeenCalledWith('house');
    expect(view.queryByText('Choose icon')).toBeNull();
  });

  it('filters the catalog by label, slug or keyword', async () => {
    const view = await render(<IconPicker value={null} color={null} onChange={jest.fn()} />);

    await fireEvent.press(view.getByLabelText('Icon'));
    await fireEvent.changeText(view.getByLabelText('Search'), 'pizza');

    expect(view.getByLabelText('Pizza icon')).toBeTruthy();
    expect(view.queryByLabelText('House icon')).toBeNull();
  });

  it('clears back to the none option', async () => {
    const onChange = jest.fn();
    const view = await render(<IconPicker value="house" color={null} onChange={onChange} />);

    await fireEvent.press(view.getByLabelText('Icon'));
    await fireEvent.press(view.getByLabelText('Default icon'));

    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('opens from a custom trigger', async () => {
    const onChange = jest.fn();
    const view = await render(
      <IconPicker
        value={null}
        color={null}
        onChange={onChange}
        trigger={(open) => (
          <Pressable accessibilityLabel="Change icon" onPress={open}>
            <Text>Tile</Text>
          </Pressable>
        )}
      />,
    );

    await fireEvent.press(view.getByLabelText('Change icon'));
    expect(view.getByText('Choose icon')).toBeTruthy();

    await fireEvent.press(view.getByLabelText('House icon'));

    expect(onChange).toHaveBeenCalledWith('house');
  });

  it('shows the configured none label', async () => {
    const onChange = jest.fn();
    const view = await render(
      <IconPicker
        value={null}
        color={null}
        inheritedIcon="carrot"
        onChange={onChange}
        noneLabel="Inherit icon from category"
      />,
    );

    await fireEvent.press(view.getByLabelText('Icon'));
    await fireEvent.press(view.getByLabelText('Inherit icon from category'));

    expect(onChange).toHaveBeenCalledWith(null);
  });
});
