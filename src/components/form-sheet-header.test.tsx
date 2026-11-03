import { fireEvent, render } from '@testing-library/react-native';

import { FormSheetHeader } from './form-sheet-header';

describe('FormSheetHeader', () => {
  it('renders the eyebrow, title and subtitle', async () => {
    const view = await render(
      <FormSheetHeader
        eyebrow="NEW"
        title="Movement"
        subtitle="Add the amount, category and date."
        icon="wallet"
      />,
    );

    expect(view.getByText('NEW')).toBeTruthy();
    expect(view.getByText('Movement')).toBeTruthy();
    expect(view.getByText('Add the amount, category and date.')).toBeTruthy();
  });

  it('closes from the close button', async () => {
    const onClose = jest.fn();
    const view = await render(
      <FormSheetHeader eyebrow="EDIT" title="Tag" icon="tag" onClose={onClose} />,
    );

    await fireEvent.press(view.getByLabelText('Close'));

    expect(onClose).toHaveBeenCalled();
  });
});
