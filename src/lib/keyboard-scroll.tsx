import { createContext, useContext, type ReactNode } from 'react';
import { Platform, type HostInstance } from 'react-native';

export type ScrollToInput = (target: number | HostInstance) => void;

const KeyboardScrollContext = createContext<ScrollToInput | null>(null);

export function KeyboardScrollProvider({
  value,
  children,
}: {
  value: ScrollToInput | null;
  children: ReactNode;
}) {
  return (
    <KeyboardScrollContext.Provider value={value}>{children}</KeyboardScrollContext.Provider>
  );
}

export function useKeyboardScroll(): ScrollToInput {
  const scrollToInput = useContext(KeyboardScrollContext);

  if (scrollToInput == null || Platform.OS === 'web') {
    return noop;
  }

  return scrollToInput;
}

function noop() {}
