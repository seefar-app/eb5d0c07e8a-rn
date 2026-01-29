import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { format } from 'date-fns';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { useTheme } from '@/hooks/useTheme';
import { Order } from '@/types';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

export function OrderCard({ order, onPress }: OrderCardProps) {
  const theme = useTheme();
  const isActive = ['pending', 'confirmed', 'preparing'].includes(order.status);

  return (
    <Card variant="elevated" onPress={onPress} style={{ marginBottom: 12 }}>
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {isActive && <StatusIndicator active style={{ marginRight: 8 }} />}
            <Text style={{ fontSize: 18, fontWeight: '700', color: theme.text }}>
              {order.orderNumber}
            </Text>
          </View>
          <Badge status={order.status} />
        </View>

        {order.customerName && (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Ionicons name="person-outline" size={16} color={theme.textSecondary} />
            <Text style={{ fontSize: 14, color: theme.textSecondary, marginLeft: 6 }}>
              {order.customerName}
            </Text>
          </View>
        )}

        <View style={{ flexDirection: 'row', marginBottom: 12 }}>
          {order.items.slice(0, 3).map((item, index) => (
            <Image
              key={item.id}
              source={{ uri: item.menuItem.image }}
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                marginLeft: index > 0 ? -12 : 0,
                borderWidth: 2,
                borderColor: theme.card,
              }}
              contentFit="cover"
            />
          ))}
          {order.items.length > 3 && (
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                marginLeft: -12,
                backgroundColor: theme.primaryLight,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 2,
                borderColor: theme.card,
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: '600', color: theme.primary }}>
                +{order.items.length - 3}
              </Text>
            </View>
          )}
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="time-outline" size={14} color={theme.textSecondary} />
            <Text style={{ fontSize: 12, color: theme.textSecondary, marginLeft: 4 }}>
              {format(new Date(order.createdAt), 'HH:mm')}
            </Text>
            <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: theme.textSecondary, marginHorizontal: 8 }} />
            <Text style={{ fontSize: 12, color: theme.textSecondary }}>
              {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
            </Text>
          </View>
          <Text style={{ fontSize: 18, fontWeight: '700', color: theme.primary }}>
            ${order.total.toFixed(2)}
          </Text>
        </View>
      </View>
    </Card>
  );
}