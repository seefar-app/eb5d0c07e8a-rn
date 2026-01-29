import React, { useRef, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { format } from 'date-fns';
import * as Haptics from 'expo-haptics';
import { ThemedView } from '@/components/ui/ThemedView';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { OrderStatus } from '@/types';

const statusFlow: OrderStatus[] = ['pending', 'confirmed', 'preparing', 'ready', 'completed'];

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { orders, updateOrderStatus } = useStore();

  const order = useMemo(() => orders.find((o) => o.id === id), [orders, id]);

  const headerOpacity = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslate = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(contentOpacity, {
        toValue: 1,
        duration: 500,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.timing(contentTranslate, {
        toValue: 0,
        duration: 500,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (!order) {
    return (
      <ThemedView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="alert-circle" size={48} color={theme.error} />
        <Text style={{ fontSize: 18, color: theme.text, marginTop: 16 }}>Order not found</Text>
        <Button title="Go Back" onPress={() => router.back()} variant="outline" style={{ marginTop: 16 }} />
      </ThemedView>
    );
  }

  const currentStatusIndex = statusFlow.indexOf(order.status);
  const isCompleted = order.status === 'completed';
  const isCancelled = order.status === 'cancelled';

  const handleStatusUpdate = (newStatus: OrderStatus) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    updateOrderStatus(order.id, newStatus);
  };

  const handleNextStatus = () => {
    if (currentStatusIndex < statusFlow.length - 1 && !isCancelled) {
      handleStatusUpdate(statusFlow[currentStatusIndex + 1]);
    }
  };

  const handleCancelOrder = () => {
    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => handleStatusUpdate('cancelled'),
        },
      ]
    );
  };

  const getNextActionLabel = () => {
    switch (order.status) {
      case 'pending':
        return 'Confirm Order';
      case 'confirmed':
        return 'Start Preparing';
      case 'preparing':
        return 'Mark as Ready';
      case 'ready':
        return 'Complete Order';
      default:
        return '';
    }
  };

  const paymentMethodIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
    cash: 'cash-outline',
    card: 'card-outline',
    mobile: 'phone-portrait-outline',
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <Animated.View style={{ opacity: headerOpacity }}>
        <LinearGradient
          colors={['#1e1b4b', '#312e81']}
          style={{
            paddingTop: insets.top + 16,
            paddingBottom: 24,
            paddingHorizontal: 20,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                backgroundColor: 'rgba(255,255,255,0.15)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="arrow-back" size={22} color="#ffffff" />
            </TouchableOpacity>
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#ffffff' }}>
                {order.orderNumber}
              </Text>
              <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>
                {format(new Date(order.createdAt), "MMM d, yyyy 'at' h:mm a")}
              </Text>
            </View>
            <Badge status={order.status} />
          </View>

          {/* Status Progress */}
          {!isCancelled && (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              {statusFlow.slice(0, 5).map((status, index) => {
                const isActive = index <= currentStatusIndex;
                const isCurrent = index === currentStatusIndex;

                return (
                  <React.Fragment key={status}>
                    <View
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 16,
                        backgroundColor: isActive ? '#fbbf24' : 'rgba(255,255,255,0.2)',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderWidth: isCurrent ? 3 : 0,
                        borderColor: '#ffffff',
                      }}
                    >
                      {isActive && !isCurrent ? (
                        <Ionicons name="checkmark" size={18} color="#1e1b4b" />
                      ) : (
                        <Text
                          style={{
                            fontSize: 13,
                            fontWeight: '700',
                            color: isActive ? '#1e1b4b' : 'rgba(255,255,255,0.5)',
                          }}
                        >
                          {index + 1}
                        </Text>
                      )}
                    </View>
                    {index < 4 && (
                      <View
                        style={{
                          flex: 1,
                          height: 3,
                          backgroundColor: index < currentStatusIndex ? '#fbbf24' : 'rgba(255,255,255,0.2)',
                          borderRadius: 2,
                        }}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </View>
          )}
        </LinearGradient>
      </Animated.View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: contentOpacity,
            transform: [{ translateY: contentTranslate }],
          }}
        >
          {/* Customer Info */}
          {order.customerName && (
            <Card variant="elevated" style={{ marginBottom: 16, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: theme.primaryLight,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="person" size={22} color={theme.primary} />
                </View>
                <View style={{ marginLeft: 14 }}>
                  <Text style={{ fontSize: 12, color: theme.textSecondary }}>Customer</Text>
                  <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>
                    {order.customerName}
                  </Text>
                </View>
              </View>
            </Card>
          )}

          {/* Order Items */}
          <Card variant="elevated" style={{ marginBottom: 16 }}>
            <View style={{ padding: 16, borderBottomWidth: 1, borderBottomColor: theme.border }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>
                Order Items ({order.items.length})
              </Text>
            </View>
            {order.items.map((item, index) => (
              <View
                key={item.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 16,
                  borderBottomWidth: index < order.items.length - 1 ? 1 : 0,
                  borderBottomColor: theme.border,
                }}
              >
                <Image
                  source={{ uri: item.menuItem.image }}
                  style={{ width: 56, height: 56, borderRadius: 12 }}
                  contentFit="cover"
                />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={{ fontSize: 15, fontWeight: '600', color: theme.text }}>
                    {item.menuItem.name}
                  </Text>
                  {item.customizations.length > 0 && (
                    <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2 }}>
                      {item.customizations.join(' • ')}
                    </Text>
                  )}
                  <Text style={{ fontSize: 13, color: theme.textSecondary, marginTop: 4 }}>
                    Qty: {item.quantity} × ${item.menuItem.price.toFixed(2)}
                  </Text>
                </View>
                <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>
                  ${item.price.toFixed(2)}
                </Text>
              </View>
            ))}
          </Card>

          {/* Order Notes */}
          {order.notes && (
            <Card variant="outline" style={{ marginBottom: 16, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
                <Ionicons name="chatbubble-outline" size={18} color={theme.textSecondary} />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={{ fontSize: 12, color: theme.textSecondary, marginBottom: 4 }}>Notes</Text>
                  <Text style={{ fontSize: 14, color: theme.text }}>{order.notes}</Text>
                </View>
              </View>
            </Card>
          )}

          {/* Payment Summary */}
          <Card variant="elevated" style={{ padding: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: theme.successLight,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name={paymentMethodIcons[order.paymentMethod]} size={20} color={theme.success} />
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 12, color: theme.textSecondary }}>Payment Method</Text>
                <Text style={{ fontSize: 15, fontWeight: '600', color: theme.text, textTransform: 'capitalize' }}>
                  {order.paymentMethod}
                </Text>
              </View>
            </View>

            <View style={{ gap: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 14, color: theme.textSecondary }}>Subtotal</Text>
                <Text style={{ fontSize: 14, color: theme.text }}>${order.subtotal.toFixed(2)}</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 14, color: theme.textSecondary }}>Tax (8%)</Text>
                <Text style={{ fontSize: 14, color: theme.text }}>${order.tax.toFixed(2)}</Text>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  borderTopWidth: 1,
                  borderTopColor: theme.border,
                  paddingTop: 10,
                  marginTop: 4,
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: '700', color: theme.text }}>Total</Text>
                <Text style={{ fontSize: 20, fontWeight: '700', color: theme.primary }}>
                  ${order.total.toFixed(2)}
                </Text>
              </View>
            </View>
          </Card>
        </Animated.View>
      </ScrollView>

      {/* Bottom Action Bar */}
      {!isCompleted && !isCancelled && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: theme.card,
            padding: 20,
            paddingBottom: insets.bottom + 20,
            borderTopWidth: 1,
            borderTopColor: theme.border,
            flexDirection: 'row',
            gap: 12,
          }}
        >
          <TouchableOpacity
            onPress={handleCancelOrder}
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              backgroundColor: theme.errorLight,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="close" size={24} color={theme.error} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Button
              title={getNextActionLabel()}
              onPress={handleNextStatus}
              icon="arrow-forward"
              iconPosition="right"
              fullWidth
              size="lg"
            />
          </View>
        </View>
      )}
    </ThemedView>
  );
}