import { fireEvent, render } from '@testing-library/react-native';

import { CurrencyInput } from './currency-input';

describe('CurrencyInput', () => {
  it('fsys05_shows_the_peso_symbol', async () => {
    const view = await render(<CurrencyInput label="Amount" value="" onChangeText={jest.fn()} />);

    expect(view.getByText('$')).toBeTruthy();
  });

  it('fsys05_formats_the_amount_while_typing', async () => {
    const onChangeText = jest.fn();
    const view = await render(
      <CurrencyInput label="Amount" value="" onChangeText={onChangeText} />,
    );

    await fireEvent.changeText(view.getByLabelText('Amount'), '12500');

    expect(onChangeText).toHaveBeenCalledWith('12.500');
  });

  it('fsys05_accepts_a_comma_decimal', async () => {
    const onChangeText = jest.fn();
    const view = await render(
      <CurrencyInput label="Amount" value="12.500" onChangeText={onChangeText} />,
    );

    await fireEvent.changeText(view.getByLabelText('Amount'), '12.500,50');

    expect(onChangeText).toHaveBeenCalledWith('12.500,50');
  });
});
