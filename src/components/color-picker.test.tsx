import { fireEvent, render } from '@testing-library/react-native';

import { ColorPicker } from './color-picker';

describe('ColorPicker', () => {
  it('reports the picked token', async () => {
    const onChange = jest.fn();
    const view = await render(<ColorPicker value={null} onChange={onChange} />);

    await fireEvent.press(view.getByLabelText('Color Amber'));

    expect(onChange).toHaveBeenCalledWith('amber');
  });

  it('reports the none option', async () => {
    const onChange = jest.fn();
    const view = await render(<ColorPicker value="amber" onChange={onChange} />);

    await fireEvent.press(view.getByLabelText('Default color'));

    expect(onChange).toHaveBeenCalledWith(null);
  });

  it('marks the current token as selected', async () => {
    const view = await render(<ColorPicker value="amber" onChange={jest.fn()} />);

    expect(view.getByLabelText('Color Amber').props.accessibilityState).toEqual({
      selected: true,
    });
    expect(view.getByLabelText('Color Teal').props.accessibilityState).toEqual({
      selected: false,
    });
  });
});
