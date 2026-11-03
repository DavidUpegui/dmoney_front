import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  ScrollView,
  type HostInstance,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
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
  /** Floating action rendered above the content, usually a create FAB. */
  fab?: ReactNode;
  /** Reports when the scroll crosses the top edge. */
  onScrollTopChange?: (atTop: boolean) => void;
};

const KEYBOARD_OFFSET = 24;
const FAB_CLEARANCE = 72;

export function Screen({
  children,
  style,
  scroll = false,
  header,
  fab,
  onScrollTopChange,
}: ScreenProps) {
  const colors = useColors();
  const hasHeader = header != null;
  const scrollRef = useRef<ScrollViewInstance>(null);
  const lastInputRef = useRef<number | HostInstance | null>(null);
  const scrollOffsetRef = useRef(0);
  const atTopRef = useRef(true);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const scrollToInput = useCallback<ScrollToInput>((target) => {
    lastInputRef.current = target;

    const keyboard = Keyboard.metrics();
    const scroll = scrollRef.current;
    if (keyboard == null || keyboard.screenY <= 0 || scroll == null) {
      return;
    }

    if (typeof target === 'number') {
      scroll.scrollResponderScrollNativeHandleToKeyboard(target, KEYBOARD_OFFSET, true);
      return;
    }

    target.measureInWindow((_x, y, _width, height) => {
      scroll.measureInWindow((_scrollX, scrollY) => {
        const overlap = y + height + KEYBOARD_OFFSET - keyboard.screenY;
        if (overlap <= 0) {
          return;
        }
        scroll.scrollTo({
          y: scrollOffsetRef.current + overlap,
          animated: true,
        });
      });
    });
  }, []);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offset = event.nativeEvent.contentOffset.y;
      scrollOffsetRef.current = offset;

      const atTop = offset <= 0;
      if (atTop !== atTopRef.current) {
        atTopRef.current = atTop;
        onScrollTopChange?.(atTop);
      }
    },
    [onScrollTopChange],
  );

  useEffect(() => {
    if (!scroll) {
      return undefined;
    }

    const show = Keyboard.addListener('keyboardDidShow', (event) => {
      setKeyboardHeight(event.endCoordinates.height);
    });
    const hide = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      show.remove();
      hide.remove();
    };
  }, [scroll]);

  useEffect(() => {
    if (!scroll || keyboardHeight === 0) {
      return undefined;
    }

    const target = lastInputRef.current;
    if (target == null) {
      return undefined;
    }

    const frame = requestAnimationFrame(() => scrollToInput(target));
    return () => cancelAnimationFrame(frame);
  }, [keyboardHeight, scroll, scrollToInput]);

  const bottomPadding =
    spacing.xxl + Math.max(keyboardHeight, fab != null ? FAB_CLEARANCE : 0);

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
              testID="screen-scroll"
              contentContainerStyle={[
                styles.content,
                styles.scrollContent,
                style,
                { paddingBottom: bottomPadding },
              ]}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              onScroll={onScroll}
              scrollEventThrottle={16}
            >
              {children}
            </ScrollView>
          ) : (
            <View
              style={[
                styles.content,
                styles.flex,
                style,
                fab != null && { paddingBottom: spacing.xxl + FAB_CLEARANCE },
              ]}
            >
              {children}
            </View>
          )}
        </SafeAreaView>
      </KeyboardScrollProvider>

      {fab != null ? <View style={styles.fab}>{fab}</View> : null}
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
  scrollContent: {
    flexGrow: 1,
  },
  flex: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    right: layout.screenPadding,
    bottom: spacing.lg,
    zIndex: 2,
  },
});
