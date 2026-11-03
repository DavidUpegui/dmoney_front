import { fireEvent, render } from '@testing-library/react-native';

import { CategoryForm } from './category-form';

const base = { name: 'Food', description: '', type: 'OUTCOME' as const };

describe('CategoryForm appearance', () => {
  it('fcat11_submits_the_default_appearance', async () => {
    const onSubmit = jest.fn();
    const view = await render(<CategoryForm submitLabel="Create" onSubmit={onSubmit} />);

    await fireEvent.changeText(view.getByLabelText('Name'), 'Food');
    await fireEvent.press(view.getByRole('button', { name: 'Create' }));

    expect(onSubmit).toHaveBeenCalledWith({
      ...base,
      icon: null,
      color: null,
    });
  });

  it('fcat11_submits_the_picked_appearance', async () => {
    const onSubmit = jest.fn();
    const view = await render(<CategoryForm submitLabel="Create" onSubmit={onSubmit} />);

    await fireEvent.changeText(view.getByLabelText('Name'), 'Food');
    await fireEvent.press(view.getByLabelText('Change icon'));
    await fireEvent.press(view.getByLabelText('Carrot icon'));
    await fireEvent.press(view.getByLabelText('Color Green'));
    await fireEvent.press(view.getByRole('button', { name: 'Create' }));

    expect(onSubmit).toHaveBeenCalledWith({
      ...base,
      icon: 'carrot',
      color: 'green',
    });
  });

  it('fcat11_clears_a_prefilled_appearance', async () => {
    const onSubmit = jest.fn();
    const view = await render(
      <CategoryForm
        defaultValues={{ ...base, description: 'Meals', icon: 'utensils', color: 'amber' }}
        submitLabel="Save"
        onSubmit={onSubmit}
      />,
    );

    await fireEvent.press(view.getByLabelText('Change icon'));
    await fireEvent.press(view.getByLabelText('Default icon'));
    await fireEvent.press(view.getByLabelText('Default color'));
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));

    expect(onSubmit).toHaveBeenCalledWith({
      ...base,
      description: 'Meals',
      icon: null,
      color: null,
    });
  });
});
