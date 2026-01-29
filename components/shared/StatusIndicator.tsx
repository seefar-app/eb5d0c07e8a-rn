import React, { useEffect, useRef } from 'react';
import { View, Animated, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface StatusIndicatorProps {
  active?: boolean;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export function StatusIndicator({
  active = true,
  size = 8,
  color,
  style,
}: StatusIndicatorProps) {
  const theme = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    if (active) {
      const animation = Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(scaleAnim, {
              toValue: 1.5,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(opacityAnim, {
              toValue: 0,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
              toValue: 0.5,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]),
        ])
      );
      animation.start();
      return () => animation.stop();
    }
  }, [active]);

  const indicatorColor = color || (active ? theme.success : theme.textSecondary);

  return (
    <View style={[{ position: 'relative', width: size * 2, height: size * 2 }, style]}>
      {active && (
        <Animated.View
          style={{
            position: 'absolute',
            width: size * 2,
            height: size * 2,
            borderRadius: size,
            backgroundColor: indicatorColor,
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          }}
        />
      )}
      <View
        style={{
          position: 'absolute',
          top: size / 2,
          left: size / 2,
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: indicatorColor,
        }}
      />
    </View>
  );
}