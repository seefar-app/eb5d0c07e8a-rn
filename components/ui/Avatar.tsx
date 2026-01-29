import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'busy';
  style?: ViewStyle;
}

export function Avatar({
  source,
  name,
  size = 'md',
  showStatus = false,
  status = 'offline',
  style,
}: AvatarProps) {
  const theme = useTheme();

  const getSizeValue = () => {
    switch (size) {
      case 'sm':
        return 32;
      case 'md':
        return 44;
      case 'lg':
        return 56;
      case 'xl':
        return 80;
    }
  };

  const getInitials = () => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusColor = () => {
    switch (status) {
      case 'online':
        return theme.success;
      case 'busy':
        return theme.error;
      default:
        return theme.textSecondary;
    }
  };

  const sizeValue = getSizeValue();
  const statusSize = size === 'sm' ? 8 : size === 'md' ? 10 : size === 'lg' ? 12 : 16;

  return (
    <View style={[{ position: 'relative' }, style]}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={{
            width: sizeValue,
            height: sizeValue,
            borderRadius: sizeValue / 2,
          }}
          contentFit="cover"
          transition={300}
        />
      ) : (
        <View
          style={{
            width: sizeValue,
            height: sizeValue,
            borderRadius: sizeValue / 2,
            backgroundColor: theme.primary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: '#ffffff',
              fontSize: sizeValue * 0.4,
              fontWeight: '600',
            }}
          >
            {getInitials()}
          </Text>
        </View>
      )}
      {showStatus && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: statusSize,
            height: statusSize,
            borderRadius: statusSize / 2,
            backgroundColor: getStatusColor(),
            borderWidth: 2,
            borderColor: theme.card,
          }}
        />
      )}
    </View>
  );
}