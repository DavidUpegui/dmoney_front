import { type ReactNode, useCallback, useRef } from 'react';
import {
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { KeyboardScrollProvider, type ScrollToInput } from '@/lib/keyboard-scroll';
import { useColors } from '@/lib/theme';
import { layout, spacing } from '@/theme';

type ScreenProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  scroll?: boolean;
  header?: ReactNode;
};

const KEYBOARD_OFFSET = 24;

export function Screen({ children, style, scroll = false, header }: ScreenProps) {
  const colors = useColors();
  const hasHeader = header != null;
  const scrollRef = useRef<ScrollViewInstance>(null);

  const scrollToInput = useCallback<ScrollToInput>((nodeHandle) => {
    scrollRef.current?.scrollResponderScrollNativeHandleToKeyboard(
      nodeHandle,
      KEYBOARD_OFFSET,
      true,
    );
  }, []);

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      {header}

      <KeyboardScrollProvider value={scroll ? scrollToInput : null}>
        <SafeAreaView
          style={styles.flex}
          edges={hasHeader ? ['left', 'right', 'bottom'] : ['top', 'left', 'right', 'bottom']}
        >
          {scroll ? (
            <ScrollView
              ref={scrollRef}
              contentContainerStyle={[styles.content, style]}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              automaticallyAdjustKeyboardInsets
            >
              {children}
            </ScrollView>
          ) : (
            <View style={[styles.content, styles.flex, style]}>{children}</View>
          )}
        </SafeAreaView>
      </KeyboardScrollProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    paddingHorizontal: layout.screenPadding,
    paddingBottom: spacing.xxl,
  },
  flex: {
    flex: 1,
  },
});
