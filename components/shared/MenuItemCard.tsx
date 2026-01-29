import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { MenuItem } from '@/types';

interface MenuItemCardProps {
  item: MenuItem;
  onPress: () => void;
  onAddToCart?: () => void;
}

export function MenuItemCard({ item, onPress, onAddToCart }: MenuItemCardProps) {
  const theme = useTheme();

  return (
    <Card variant="elevated" onPress={onPress} style={{ marginBottom: 12 }}>
      <View style={{ flexDirection: 'row', padding: 12 }}>
        <Image
          source={{ uri: item.image }}
          style={{
            width: 80,
            height: 80,
            borderRadius: 14,
          }}
          contentFit="cover"
          transition={300}
        />
        <View style={{ flex: 1, marginLeft: 14, justifyContent: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text, flex: 1 }} numberOfLines={1}>
              {item.name}
            </Text>
            {!item.available && (
              <View
                style={{
                  backgroundColor: theme.errorLight,
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: 4,
                }}
              >
                <Text style={{ fontSize: 10, color: theme.error, fontWeight: '600' }}>SOLD OUT</Text>
              </View>
            )}
          </View>
          <Text style={{ fontSize: 13, color: theme.textSecondary, marginTop: 4 }} numberOfLines={2}>
            {item.description}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: theme.primary }}>
              ${item.price.toFixed(2)}
            </Text>
            {onAddToCart && item.available && (
              <TouchableOpacity
                onPress={(e) => {
                  e.stopPropagation();
                  onAddToCart();
                }}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 12,
                  backgroundColor: theme.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="add" size={20} color="#ffffff" />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Card>
  );
}