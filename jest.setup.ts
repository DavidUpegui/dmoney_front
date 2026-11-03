jest.mock('react-native-safe-area-context', () =>
  jest.requireActual('react-native-safe-area-context/jest/mock').default,
);

jest.mock('react-native-reanimated', () => {
  const { View } = jest.requireActual('react-native');
  const Animated = { View };

  return {
    __esModule: true,
    default: Animated,
    Animated,
    FadeInDown: { duration: () => ({}) },
    useReducedMotion: () => true,
  };
});

jest.mock('@expo/ui/community/datetime-picker', () => {
  const React = jest.requireActual('react');
  const { Pressable, Text } = jest.requireActual('react-native');

  return {
    DateTimePicker: ({
      onValueChange,
    }: {
      onValueChange?: (event: unknown, date: Date) => void;
    }) =>
      React.createElement(
        Pressable,
        {
          accessibilityLabel: 'Pick a date',
          onPress: () => onValueChange?.({}, new Date(2026, 9, 8)),
        },
        React.createElement(Text, null, 'Mock date picker'),
      ),
  };
});
