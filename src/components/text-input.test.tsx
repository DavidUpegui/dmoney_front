import { fireEvent, render } from '@testing-library/react-native';

import { KeyboardScrollProvider } from '@/lib/keyboard-scroll';
import { TextInput } from './text-input';

describe('TextInput keyboard scroll', () => {
  it('fsys04_scrolls_the_focused_input_into_view', async () => {
    const scrollToInput = jest.fn();
    const view = await render(
      <KeyboardScrollProvider value={scrollToInput}>
        <TextInput label="Description" value="" onChangeText={jest.fn()} />
      </KeyboardScrollProvider>,
    );

    await fireEvent(view.getByLabelText('Description'), 'focus', { target: 7 });

    expect(scrollToInput).toHaveBeenCalledWith(7);
  });

  it('fsys04_forwards_a_host_instance_target', async () => {
    const scrollToInput = jest.fn();
    const target = { measureLayout: jest.fn() };
    const view = await render(
      <KeyboardScrollProvider value={scrollToInput}>
        <TextInput label="Description" value="" onChangeText={jest.fn()} />
      </KeyboardScrollProvider>,
    );

    await fireEvent(view.getByLabelText('Description'), 'focus', { target });

    expect(scrollToInput).toHaveBeenCalledWith(target);
  });

  it('fsys04_skips_the_scroll_when_disabled', async () => {
    const scrollToInput = jest.fn();
    const view = await render(
      <KeyboardScrollProvider value={scrollToInput}>
        <TextInput label="Search" value="" onChangeText={jest.fn()} scrollOnFocus={false} />
      </KeyboardScrollProvider>,
    );

    await fireEvent(view.getByLabelText('Search'), 'focus', { target: 7 });

    expect(scrollToInput).not.toHaveBeenCalled();
  });
});
