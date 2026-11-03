import { fireEvent, render } from '@testing-library/react-native';

import { DateField } from './date-field';

describe('DateField', () => {
  it('fmov12_shows_the_formatted_date', async () => {
    const view = await render(
      <DateField value="2026-10-08" onChange={jest.fn()} />,
    );

    expect(view.getByText('Oct 8, 2026')).toBeTruthy();
  });

  it('fmov12_picks_a_date_and_submits_it_as_iso', async () => {
    const onChange = jest.fn();
    const view = await render(<DateField value="2026-10-01" onChange={onChange} />);

    await fireEvent.press(view.getByLabelText('Date'));
    await fireEvent.press(view.getByLabelText('Pick a date'));
    await fireEvent.press(view.getByRole('button', { name: 'Done' }));

    expect(onChange).toHaveBeenCalledWith('2026-10-08');
  });

  it('fmov12_keeps_the_current_date_when_cancelled', async () => {
    const onChange = jest.fn();
    const view = await render(<DateField value="2026-10-01" onChange={onChange} />);

    await fireEvent.press(view.getByLabelText('Date'));
    await fireEvent.press(view.getByLabelText('Cancel date'));

    expect(onChange).not.toHaveBeenCalled();
  });
});
