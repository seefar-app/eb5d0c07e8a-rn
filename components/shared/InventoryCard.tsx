import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { InventoryItem } from '@/types';

interface InventoryCardProps {
  item: InventoryItem;
  onPress: () => void;
}

const categoryIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  beans: 'cafe',
  dairy: 'water',
  syrup: 'flask',
  cups: 'cafe-outline',
  food: 'restaurant',
  supplies: 'cube',
};

export function InventoryCard({ item, onPress }: InventoryCardProps) {
  const theme = useTheme();
  const isLowStock = item.quantity <= item.reorderLevel;
  const stockPercentage = Math.min((item.quantity / (item.reorderLevel * 2)) * 100, 100);

  return (
    <Card variant="elevated" onPress={onPress} style={{ marginBottom: 12 }}>
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              backgroundColor: isLowStock ? theme.errorLight : theme.primaryLight,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons
              name={categoryIcons[item.category] || 'cube'}
              size={24}
              color={isLowStock ? theme.error : theme.primary}
            />
          </View>
          <View style={{ flex: 1, marginLeft: 14 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2, textTransform: 'capitalize' }}>
              {item.category}
            </Text>
          </View>
          {isLowStock && (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: theme.errorLight,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 6,
              }}
            >
              <Ionicons name="alert-circle" size={12} color={theme.error} />
              <Text style={{ fontSize: 10, color: theme.error, fontWeight: '600', marginLeft: 4 }}>LOW</Text>
            </View>
          )}
        </View>

        <View style={{ marginTop: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
            <Text style={{ fontSize: 13, color: theme.textSecondary }}>Stock Level</Text>
            <Text style={{ fontSize: 13, fontWeight: '600', color: theme.text }}>
              {item.quantity} {item.unit}
            </Text>
          </View>
          <View
            style={{
              height: 6,
              backgroundColor: theme.backgroundSecondary,
              borderRadius: 3,
              overflow: 'hidden',
            }}
          >
            <View
              style={{
                height: '100%',
                width: `${stockPercentage}%`,
                backgroundColor: isLowStock ? theme.error : theme.success,
                borderRadius: 3,
              }}
            />
          </View>
          <Text style={{ fontSize: 11, color: theme.textSecondary, marginTop: 4 }}>
            Reorder at: {item.reorderLevel} {item.unit}
          </Text>
        </View>
      </View>
    </Card>
  );
}