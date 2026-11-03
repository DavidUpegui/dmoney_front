import { fireEvent, render } from '@testing-library/react-native';

import { ApiError } from '@/types';
import { useCategories, useSubcategories } from '@/lib/categories';
import { confirmDestructive } from '@/lib/confirm';
import { useDeleteMovement, useMovement } from '@/lib/movements';
import { useTags } from '@/lib/tags';

import MovementDetailScreen from './index';

const mockPush = jest.fn();
const mockBack = jest.fn();

jest.mock('expo-router', () => ({
  useLocalSearchParams: () => ({ id: 'm1' }),
  useRouter: () => ({ push: mockPush, back: mockBack }),
  Stack: { Screen: () => null },
}));

jest.mock('@/lib/movements', () => ({
  useMovement: jest.fn(),
  useDeleteMovement: jest.fn(),
}));

jest.mock('@/lib/categories', () => ({
  useCategories: jest.fn(),
  useSubcategories: jest.fn(),
}));

jest.mock('@/lib/tags', () => ({
  useTags: jest.fn(),
}));

jest.mock('@/lib/confirm', () => ({
  confirmDestructive: jest.fn(),
}));

const mockedUseMovement = useMovement as jest.Mock;
const mockedUseDeleteMovement = useDeleteMovement as jest.Mock;
const mockedUseCategories = useCategories as jest.Mock;
const mockedUseSubcategories = useSubcategories as jest.Mock;
const mockedUseTags = useTags as jest.Mock;
const mockedConfirm = confirmDestructive as jest.Mock;

const movement = {
  movementId: 'm1',
  categoryId: 'c1',
  subcategoryId: 's1',
  amount: 42.5,
  type: 'OUTCOME' as const,
  description: 'Lunch',
  date: '2026-10-08',
  tagIds: ['t1'],
};

const category = {
  id: 'c1',
  name: 'Food',
  description: '',
  type: 'OUTCOME' as const,
  icon: 'utensils',
  color: 'amber',
};

const subcategory = {
  categoryId: 'c1',
  subcategoryId: 's1',
  subcategoryName: 'Groceries',
  subcategoryDescription: '',
  icon: null,
  color: null,
};

const tag = { id: 't1', name: 'work', description: '' };

beforeEach(() => {
  jest.clearAllMocks();
  mockedUseMovement.mockReturnValue({
    data: movement,
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseDeleteMovement.mockReturnValue({
    mutate: jest.fn(),
    isPending: false,
    error: null,
  });
  mockedUseCategories.mockReturnValue({
    data: [category],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseSubcategories.mockReturnValue({
    data: [subcategory],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseTags.mockReturnValue({
    data: [tag],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedConfirm.mockImplementation(() => {});
});

describe('MovementDetailScreen', () => {
  it('fmov15_renders_the_movement_details', async () => {
    const view = await render(<MovementDetailScreen />);

    expect(view.getByText('Food')).toBeTruthy();
    expect(view.getByText('Groceries')).toBeTruthy();
    expect(view.getByText('Oct 8, 2026')).toBeTruthy();
    expect(view.getByText('Lunch')).toBeTruthy();
    expect(view.getByText('#work')).toBeTruthy();
    expect(view.getByText('Outcome')).toBeTruthy();
    expect(view.getAllByText(/42,5/).length).toBeGreaterThan(0);
  });

  it('fmov10_opens_edit_from_the_pencil', async () => {
    const view = await render(<MovementDetailScreen />);

    await fireEvent.press(view.getByLabelText('Edit movement'));

    expect(mockPush).toHaveBeenCalledWith('/movements/m1/edit');
  });

  it('fmov07_asks_confirmation_before_deleting', async () => {
    const mutate = jest.fn();
    mockedUseDeleteMovement.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });

    const view = await render(<MovementDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Delete movement' }));

    expect(mockedConfirm).toHaveBeenCalledTimes(1);
    expect(mutate).not.toHaveBeenCalled();
  });

  it('fmov07_deletes_after_confirmation', async () => {
    const mutate = jest.fn(
      (_id: string, options?: { onSuccess?: () => void }) => options?.onSuccess?.(),
    );
    mockedUseDeleteMovement.mockReturnValue({
      mutate,
      isPending: false,
      error: null,
    });
    mockedConfirm.mockImplementation(
      ({ onConfirm }: { onConfirm: () => void }) => onConfirm(),
    );

    const view = await render(<MovementDetailScreen />);

    await fireEvent.press(view.getByRole('button', { name: 'Delete movement' }));

    expect(mutate).toHaveBeenCalledWith('m1', expect.anything());
    expect(mockBack).toHaveBeenCalled();
  });

  it('fmov09_shows_the_delete_error', async () => {
    mockedUseDeleteMovement.mockReturnValue({
      mutate: jest.fn(),
      isPending: false,
      error: new ApiError(409, 'Conflict', 'Movement is in use'),
    });

    const view = await render(<MovementDetailScreen />);

    expect(view.getByText('Movement is in use')).toBeTruthy();
  });

  it('fsys01_shows_loading_state', async () => {
    mockedUseMovement.mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      error: null,
      refetch: jest.fn(),
    });

    const view = await render(<MovementDetailScreen />);

    expect(view.getByTestId('spinner')).toBeTruthy();
  });

  it('fsys01_shows_error_state', async () => {
    mockedUseMovement.mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      error: new ApiError(500, 'Internal Server Error', 'boom'),
      refetch: jest.fn(),
    });

    const view = await render(<MovementDetailScreen />);

    expect(view.getByText('Something went wrong')).toBeTruthy();
    expect(view.getByText('boom')).toBeTruthy();
  });
});
