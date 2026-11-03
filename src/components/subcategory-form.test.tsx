import { fireEvent, render } from '@testing-library/react-native';

import { SubcategoryForm } from './subcategory-form';

const base = { name: 'Vegetables', description: '' };

describe('SubcategoryForm appearance', () => {
  it('fcat13_inherits_the_category_appearance_by_default', async () => {
    const onSubmit = jest.fn();
    const view = await render(
      <SubcategoryForm
        inheritedIcon="carrot"
        inheritedColor="green"
        submitLabel="Create"
        onSubmit={onSubmit}
      />,
    );

    expect(view.getByText('Inherit icon')).toBeTruthy();
    expect(view.getByText('Inherit color')).toBeTruthy();

    await fireEvent.changeText(view.getByLabelText('Name'), 'Vegetables');
    await fireEvent.press(view.getByRole('button', { name: 'Create' }));

    expect(onSubmit).toHaveBeenCalledWith({ ...base, icon: null, color: null });
  });

  it('fcat13_submits_its_own_appearance', async () => {
    const onSubmit = jest.fn();
    const view = await render(<SubcategoryForm submitLabel="Create" onSubmit={onSubmit} />);

    await fireEvent.changeText(view.getByLabelText('Name'), 'Vegetables');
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

  it('fcat13_clears_back_to_inherit', async () => {
    const onSubmit = jest.fn();
    const view = await render(
      <SubcategoryForm
        defaultValues={{ ...base, icon: 'carrot', color: 'green' }}
        inheritedIcon="utensils"
        inheritedColor="amber"
        submitLabel="Save"
        onSubmit={onSubmit}
      />,
    );

    await fireEvent.press(view.getByLabelText('Change icon'));
    await fireEvent.press(view.getByLabelText('Inherit icon from category'));
    await fireEvent.press(view.getByLabelText('Inherit color from category'));
    await fireEvent.press(view.getByRole('button', { name: 'Save' }));

    expect(onSubmit).toHaveBeenCalledWith({ ...base, icon: null, color: null });
  });
});
