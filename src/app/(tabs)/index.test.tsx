import { fireEvent, render } from '@testing-library/react-native';

import { ApiError } from '@/types';
import { useAllSubcategories, useCategories } from '@/lib/categories';
import { useMovements } from '@/lib/movements';
import { useTags } from '@/lib/tags';

import MovementsScreen from './index';

const mockPush = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush }),
}));

jest.mock('@/lib/movements', () => ({
  useMovements: jest.fn(),
}));

jest.mock('@/lib/categories', () => ({
  useCategories: jest.fn(),
  useAllSubcategories: jest.fn(),
}));

jest.mock('@/lib/tags', () => ({
  useTags: jest.fn(),
}));

const mockedUseMovements = useMovements as jest.Mock;
const mockedUseCategories = useCategories as jest.Mock;
const mockedUseAllSubcategories = useAllSubcategories as jest.Mock;
const mockedUseTags = useTags as jest.Mock;

const movement = {
  movementId: 'm1',
  categoryId: 'c1',
  subcategoryId: 's1',
  amount: 12500,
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

function movements(overrides: Record<string, unknown> = {}) {
  return {
    data: [movement],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
    ...overrides,
  };
}

beforeEach(() => {
  jest.clearAllMocks();
  mockedUseMovements.mockReturnValue(movements());
  mockedUseCategories.mockReturnValue({
    data: [category],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
  mockedUseAllSubcategories.mockReturnValue([
    { data: [subcategory], isLoading: false, isError: false },
  ]);
  mockedUseTags.mockReturnValue({
    data: [tag],
    isLoading: false,
    isError: false,
    error: null,
    refetch: jest.fn(),
  });
});

describe('MovementsScreen', () => {
  it('fmov01_renders_movements', async () => {
    const view = await render(<MovementsScreen />);

    expect(view.getByText('Groceries')).toBeTruthy();
    expect(view.getByText(/Lunch/)).toBeTruthy();
    expect(view.getByText('#work')).toBeTruthy();
  });

  it('fdes04_renders_search_filters_the_day_header_and_its_net', async () => {
    const view = await render(<MovementsScreen />);

    expect(view.getByLabelText('Search')).toBeTruthy();
    expect(view.getByLabelText('Filters')).toBeTruthy();
    expect(view.getByText('Thursday, October 8')).toBeTruthy();
    expect(view.getAllByText(/^−\$\s12\.500$/)).toHaveLength(2);
  });

  it('fmov11_renders_the_formatted_amount', async () => {
    const view = await render(<MovementsScreen />);

    expect(view.getAllByText(/12\.500/).length).toBeGreaterThan(0);
  });

  it('fmov14_renders_the_inherited_category_icon', async () => {
    const view = await render(<MovementsScreen />);

    const tile = view.getByTestId('movement-icon-m1', { includeHiddenElements: true }).parent;
    const style = Array.isArray(tile?.props.style) ? tile.props.style : [tile?.props.style];

    expect(
      style.find((entry: { backgroundColor?: string } | undefined) => entry?.backgroundColor)
        ?.backgroundColor,
    ).toBe('#B4530929');
  });

  it('fmov14_prefers_the_subcategory_appearance', async () => {
    mockedUseAllSubcategories.mockReturnValue([
      {
        data: [{ ...subcategory, icon: 'carrot', color: 'green' }],
        isLoading: false,
        isError: false,
      },
    ]);

    const view = await render(<MovementsScreen />);

    const tile = view.getByTestId('movement-icon-m1', { includeHiddenElements: true }).parent;
    const style = Array.isArray(tile?.props.style) ? tile.props.style : [tile?.props.style];

    expect(
      style.find((entry: { backgroundColor?: string } | undefined) => entry?.backgroundColor)
        ?.backgroundColor,
    ).toBe('#15803D29');
  });

  it('fmov02_shows_empty_state_with_create_action', async () => {
    mockedUseMovements.mockReturnValue(movements({ data: [] }));

    const view = await render(<MovementsScreen />);

    expect(view.getByText('No movements yet')).toBeTruthy();

    await fireEvent.press(view.getByText('Add movement'));

    expect(mockPush).toHaveBeenCalledWith('/movements/new');
  });

  it('fmov02_shows_no_matching_movements_when_filters_are_active', async () => {
    mockedUseMovements.mockReturnValue(movements({ data: [] }));

    const view = await render(<MovementsScreen />);

    await fireEvent.changeText(view.getByLabelText('Search'), 'taxi');

    expect(view.getByText('No matching movements')).toBeTruthy();
    expect(mockedUseMovements).toHaveBeenLastCalledWith({ search: 'taxi' });
  });

  it('fmov10_hides_the_create_action_when_empty', async () => {
    mockedUseMovements.mockReturnValue(movements({ data: [] }));

    const view = await render(<MovementsScreen />);

    expect(view.queryByLabelText('New movement')).toBeNull();
  });

  it('fmov10_opens_the_create_sheet_from_the_fab', async () => {
    const view = await render(<MovementsScreen />);

    await fireEvent.press(view.getByLabelText('New movement'));

    expect(mockPush).toHaveBeenCalledWith('/movements/new');
  });

  it('fmov10_opens_the_detail', async () => {
    const view = await render(<MovementsScreen />);

    await fireEvent.press(view.getByLabelText('Groceries Lunch'));

    expect(mockPush).toHaveBeenCalledWith('/movements/m1');
  });

  it('fsys01_shows_loading_state', async () => {
    mockedUseMovements.mockReturnValue(movements({ isLoading: true, data: undefined }));

    const view = await render(<MovementsScreen />);

    expect(view.getByTestId('spinner')).toBeTruthy();
  });

  it('fsys03_shows_the_server_message_and_retries', async () => {
    const refetch = jest.fn();
    mockedUseMovements.mockReturnValue(movements({
      isError: true,
      data: undefined,
      error: new ApiError(500, 'Internal Server Error', 'boom'),
      refetch,
    }));

    const view = await render(<MovementsScreen />);

    expect(view.getByText('Something went wrong')).toBeTruthy();
    expect(view.getByText('boom')).toBeTruthy();

    await fireEvent.press(view.getByRole('button', { name: 'Retry' }));

    expect(refetch).toHaveBeenCalled();
  });
});
