import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
}: ButtonProps) {
  const theme = useTheme();

  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress();
    }
  };

  const getSizeStyles = (): { container: ViewStyle; text: TextStyle; iconSize: number } => {
    switch (size) {
      case 'sm':
        return {
          container: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 12 },
          text: { fontSize: 14 },
          iconSize: 16,
        };
      case 'lg':
        return {
          container: { paddingVertical: 18, paddingHorizontal: 28, borderRadius: 20 },
          text: { fontSize: 18 },
          iconSize: 22,
        };
      default:
        return {
          container: { paddingVertical: 14, paddingHorizontal: 24, borderRadius: 16 },
          text: { fontSize: 16 },
          iconSize: 20,
        };
    }
  };

  const getVariantStyles = (): { container: ViewStyle; text: TextStyle; gradient?: string[] } => {
    switch (variant) {
      case 'secondary':
        return {
          container: { backgroundColor: theme.backgroundSecondary },
          text: { color: theme.text },
        };
      case 'outline':
        return {
          container: { backgroundColor: 'transparent', borderWidth: 2, borderColor: theme.primary },
          text: { color: theme.primary },
        };
      case 'ghost':
        return {
          container: { backgroundColor: 'transparent' },
          text: { color: theme.primary },
        };
      case 'destructive':
        return {
          container: { backgroundColor: theme.error },
          text: { color: '#ffffff' },
        };
      default:
        return {
          container: {},
          text: { color: '#ffffff' },
          gradient: ['#b45309', '#d97706'],
        };
    }
  };

  const sizeStyles = getSizeStyles();
  const variantStyles = getVariantStyles();

  const containerStyle: ViewStyle = {
    ...sizeStyles.container,
    ...variantStyles.container,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.5 : 1,
    ...(fullWidth && { width: '100%' }),
    ...style,
  };

  const textStyle: TextStyle = {
    ...sizeStyles.text,
    ...variantStyles.text,
    fontWeight: '600',
    marginLeft: icon && iconPosition === 'left' ? 8 : 0,
    marginRight: icon && iconPosition === 'right' ? 8 : 0,
  };

  const content = (
    <>
      {loading ? (
        <ActivityIndicator color={variantStyles.text.color} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons name={icon} size={sizeStyles.iconSize} color={variantStyles.text.color as string} />
          )}
          <Text style={textStyle}>{title}</Text>
          {icon && iconPosition === 'right' && (
            <Ionicons name={icon} size={sizeStyles.iconSize} color={variantStyles.text.color as string} />
          )}
        </>
      )}
    </>
  );

  if (variant === 'primary' && variantStyles.gradient) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={fullWidth ? { width: '100%' } : undefined}
      >
        <LinearGradient
          colors={variantStyles.gradient as [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[containerStyle, { overflow: 'hidden' }]}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={containerStyle}
    >
      {content}
    </TouchableOpacity>
  );
}