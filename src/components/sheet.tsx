import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  type DimensionValue,
  type StyleProp,
  type ViewStyle,
  View,
} from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/lib/theme';
import { layout, radius, shadows, spacing } from '@/theme';

type SheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  dismissLabel?: string;
  maxHeight?: DimensionValue;
  contentStyle?: StyleProp<ViewStyle>;
};

const OPEN_DURATION = 220;
const CLOSE_DURATION = 160;

/**
 * Bottom sheet with a fading backdrop and a sliding panel. The backdrop never
 * slides: it only darkens, so opening a sheet does not look like a curtain.
 */
export function Sheet({
  visible,
  onClose,
  children,
  dismissLabel = 'Dismiss sheet',
  maxHeight = '88%',
  contentStyle,
}: SheetProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const reduceMotion = useReducedMotion();
  const { height } = useWindowDimensions();
  const [rendered, setRendered] = useState(visible);
  const [progress] = useState(() => new Animated.Value(visible ? 1 : 0));
  const [dragY] = useState(() => new Animated.Value(0));
  const previousVisible = useRef(visible);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onStartShouldSetPanResponderCapture: () => true,
        onMoveShouldSetPanResponder: (_event, gesture) =>
          gesture.dy > 6 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onMoveShouldSetPanResponderCapture: (_event, gesture) =>
          gesture.dy > 6 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderGrant: () => {
          dragY.stopAnimation();
        },
        onPanResponderMove: (_event, gesture) => {
          dragY.setValue(Math.max(0, gesture.dy));
        },
        onPanResponderRelease: (_event, gesture) => {
          if (gesture.dy > 80 || gesture.vy > 0.6) {
            Animated.timing(dragY, {
              toValue: height,
              duration: 180,
              easing: Easing.in(Easing.cubic),
              useNativeDriver: true,
            }).start();
            onClose();
            return;
          }
          Animated.spring(dragY, {
            toValue: 0,
            bounciness: 0,
            useNativeDriver: true,
          }).start();
        },
        onPanResponderTerminate: () => {
          Animated.spring(dragY, {
            toValue: 0,
            bounciness: 0,
            useNativeDriver: true,
          }).start();
        },
      }),
    [dragY, height, onClose],
  );

  useEffect(() => {
    const changed = previousVisible.current !== visible;
    previousVisible.current = visible;

    if (visible) {
      if (!rendered) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the modal must stay mounted until the close animation ends
        setRendered(true);
      }
      if (!changed) {
        return;
      }
      dragY.setValue(0);
      progress.stopAnimation();
      if (reduceMotion) {
        progress.setValue(1);
        return;
      }
      progress.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: OPEN_DURATION,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
      return;
    }

    if (!rendered) {
      return;
    }
    progress.stopAnimation();
    if (reduceMotion) {
      progress.setValue(0);
      setRendered(false);
      return;
    }
    Animated.timing(progress, {
      toValue: 0,
      duration: CLOSE_DURATION,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setRendered(false);
      }
    });
  }, [visible, rendered, reduceMotion, progress, dragY]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [height, 0],
  });

  return (
    <Modal
      visible={rendered}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        <Animated.View
          style={[styles.backdrop, { backgroundColor: colors.scrim, opacity: progress }]}
        >
          <Pressable
            style={StyleSheet.absoluteFill}
            accessibilityLabel={dismissLabel}
            onPress={onClose}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.panel,
            {
              backgroundColor: colors.canvas,
              borderColor: colors.hairline,
              boxShadow: shadows.raised,
              maxHeight,
              paddingBottom: insets.bottom + spacing.md,
              transform: [{ translateY: Animated.add(translateY, dragY) }],
            },
            contentStyle,
          ]}
        >
          <View
            pointerEvents="none"
            style={[styles.topAccent, { backgroundColor: colors.primary }]}
          />
          <View testID="sheet-drag-area" style={styles.dragArea} {...panResponder.panHandlers}>
            <View style={[styles.grabber, { backgroundColor: colors.hairline }]} />
          </View>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  panel: {
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderCurve: 'continuous',
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    paddingHorizontal: layout.screenPadding,
    paddingTop: spacing.sm,
    gap: layout.fieldGap,
  },
  topAccent: {
    position: 'absolute',
    top: 1,
    left: layout.screenPadding,
    right: layout.screenPadding,
    height: 1,
    borderRadius: radius.full,
  },
  dragArea: {
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  grabber: {
    width: 40,
    height: 5,
    borderRadius: radius.full,
  },
});
