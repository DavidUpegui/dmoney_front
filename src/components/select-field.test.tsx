import { fireEvent, render } from '@testing-library/react-native';

import { SelectField, type SelectOption } from './select-field';

const options: SelectOption[] = [
  { value: 'c1', label: 'Food', description: 'Meals', icon: 'utensils', color: 'amber' },
  { value: 'c2', label: 'Transport', description: 'Getting around', icon: 'bus', color: 'blue' },
  { value: 'c3', label: 'Home', description: 'Rent', icon: 'house', color: 'teal' },
  { value: 'c4', label: 'Health', description: 'Care', icon: 'heart-pulse', color: 'red' },
  { value: 'c5', label: 'Fun', description: 'Leisure', icon: 'gamepad-2', color: 'purple' },
  { value: 'c6', label: 'Work', description: 'Office', icon: 'briefcase', color: 'stone' },
];

function tileBackground(view: Awaited<ReturnType<typeof render>>, testID: string): string | undefined {
  const tile = view.getByTestId(testID, { includeHiddenElements: true }).parent;
  const style = Array.isArray(tile?.props.style) ? tile.props.style : [tile?.props.style];

  return style.find((entry: { backgroundColor?: string } | undefined) => entry?.backgroundColor)
    ?.backgroundColor;
}

describe('SelectField', () => {
  it('fmov13_shows_the_selected_option', async () => {
    const view = await render(
      <SelectField label="Category" value="c1" options={options} onChange={jest.fn()} />,
    );

    expect(view.getByText('Food')).toBeTruthy();
  });

  it('fmov13_lists_options_with_their_icon_and_color', async () => {
    const view = await render(
      <SelectField label="Category" value={null} options={options} onChange={jest.fn()} />,
    );

    await fireEvent.press(view.getByLabelText('Category'));

    expect(view.getByLabelText('Food')).toBeTruthy();
    expect(tileBackground(view, 'select-option-icon-c1')).toBe('#B4530929');
    expect(tileBackground(view, 'select-option-icon-c2')).toBe('#1D4ED829');
  });

  it('fmov13_reports_the_picked_option', async () => {
    const onChange = jest.fn();
    const view = await render(
      <SelectField label="Category" value={null} options={options} onChange={onChange} />,
    );

    await fireEvent.press(view.getByLabelText('Category'));
    await fireEvent.press(view.getByLabelText('Transport'));

    expect(onChange).toHaveBeenCalledWith('c2');
  });

  it('fmov13_filters_the_list', async () => {
    const view = await render(
      <SelectField label="Category" value={null} options={options} onChange={jest.fn()} />,
    );

    await fireEvent.press(view.getByLabelText('Category'));
    await fireEvent.changeText(view.getByLabelText('Search'), 'transport');

    expect(view.getByLabelText('Transport')).toBeTruthy();
    expect(view.queryByLabelText('Food')).toBeNull();
  });

  it('fmov13_does_not_open_when_disabled', async () => {
    const view = await render(
      <SelectField
        label="Subcategory"
        value={null}
        options={[]}
        onChange={jest.fn()}
        disabled
        placeholder="Pick a category first"
      />,
    );

    await fireEvent.press(view.getByLabelText('Subcategory'));

    expect(view.queryByLabelText('Close subcategory list')).toBeNull();
    expect(view.getByText('Pick a category first')).toBeTruthy();
  });
});
