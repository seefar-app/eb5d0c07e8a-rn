import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { OrderStatus } from '@/types';

interface BadgeProps {
  status: OrderStatus;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const statusConfig: Record<OrderStatus, { label: string; icon: keyof typeof Ionicons.glyphMap }> = {
  pending: { label: 'Pending', icon: 'time-outline' },
  confirmed: { label: 'Confirmed', icon: 'checkmark-circle-outline' },
  preparing: { label: 'Preparing', icon: 'cafe-outline' },
  ready: { label: 'Ready', icon: 'checkmark-done-outline' },
  completed: { label: 'Completed', icon: 'checkmark-circle' },
  cancelled: { label: 'Cancelled', icon: 'close-circle-outline' },
  refunded: { label: 'Refunded', icon: 'arrow-undo-outline' },
};

export function Badge({ status, size = 'md', style }: BadgeProps) {
  const theme = useTheme();

  const getStatusColors = () => {
    switch (status) {
      case 'pending':
        return { bg: theme.warningLight, text: theme.warning };
      case 'confirmed':
        return { bg: theme.infoLight, text: theme.info };
      case 'preparing':
        return { bg: theme.primaryLight, text: theme.primary };
      case 'ready':
        return { bg: theme.successLight, text: theme.success };
      case 'completed':
        return { bg: theme.successLight, text: theme.success };
      case 'cancelled':
      case 'refunded':
        return { bg: theme.errorLight, text: theme.error };
      default:
        return { bg: theme.backgroundSecondary, text: theme.textSecondary };
    }
  };

  const config = statusConfig[status];
  const colors = getStatusColors();
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.bg,
          paddingHorizontal: isSmall ? 8 : 12,
          paddingVertical: isSmall ? 4 : 6,
          borderRadius: isSmall ? 8 : 10,
          gap: 4,
        },
        style,
      ]}
    >
      <Ionicons name={config.icon} size={isSmall ? 12 : 14} color={colors.text} />
      <Text
        style={{
          fontSize: isSmall ? 10 : 12,
          fontWeight: '600',
          color: colors.text,
        }}
      >
        {config.label}
      </Text>
    </View>
  );
}