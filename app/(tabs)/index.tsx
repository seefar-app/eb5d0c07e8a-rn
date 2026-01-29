import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Animated,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { Image } from 'expo-image';
import { ThemedView } from '@/components/ui/ThemedView';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/shared/StatCard';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';

export default function DashboardScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { user } = useAuthStore();
  const { orders, analytics, dailySales, menuItems, isLoading, fetchAnalytics } = useStore();

  const [refreshing, setRefreshing] = React.useState(false);

  const headerOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslate = useRef(new Animated.Value(20)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;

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

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAnalytics();
    setRefreshing(false);
  };

  const activeOrders = orders.filter((o) =>
    ['pending', 'confirmed', 'preparing'].includes(o.status)
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <Animated.View style={{ opacity: headerOpacity }}>
        <LinearGradient
          colors={['#1e1b4b', '#312e81', '#4c1d95']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: insets.top + 16,
            paddingBottom: 80,
            paddingHorizontal: 20,
            borderBottomLeftRadius: 32,
            borderBottomRightRadius: 32,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>
                {getGreeting()}
              </Text>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#ffffff' }}>
                {user?.name || 'Manager'}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <TouchableOpacity
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="notifications-outline" size={22} color="#ffffff" />
                <View
                  style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: '#fbbf24',
                    borderWidth: 2,
                    borderColor: '#312e81',
                  }}
                />
              </TouchableOpacity>
              <Avatar
                source={user?.avatar}
                name={user?.name}
                size="lg"
                showStatus
                status="online"
              />
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <StatusIndicator active size={6} color="#22c55e" style={{ marginRight: 8 }} />
            <Text style={{ fontSize: 13, color: '#22c55e', fontWeight: '600' }}>Shop is Open</Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginLeft: 6 }}>
              • {format(new Date(), 'EEEE, MMM d')}
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>

      <ScrollView
        style={{ flex: 1, marginTop: -60 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} />
        }
      >
        <Animated.View
          style={{
            opacity: contentOpacity,
            transform: [{ translateY: contentTranslate }],
          }}
        >
          {/* Revenue Card */}
          <Card
            variant="gradient"
            gradientColors={['#b45309', '#d97706']}
            style={{ marginBottom: 20 }}
          >
            <View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View>
                  <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
                    Today's Revenue
                  </Text>
                  <Text style={{ fontSize: 36, fontWeight: '800', color: '#ffffff' }}>
                    ${analytics?.todayRevenue.toLocaleString() || '0'}
                  </Text>
                </View>
                <View
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <Ionicons name="trending-up" size={14} color="#ffffff" />
                  <Text style={{ fontSize: 13, color: '#ffffff', fontWeight: '600', marginLeft: 4 }}>
                    +12.5%
                  </Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 16, gap: 24 }}>
                <View>
                  <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Orders</Text>
                  <Text style={{ fontSize: 18, fontWeight: '700', color: '#ffffff' }}>
                    {analytics?.todayOrders || 0}
                  </Text>
                </View>
                <View>
                  <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Avg. Order</Text>
                  <Text style={{ fontSize: 18, fontWeight: '700', color: '#ffffff' }}>
                    ${analytics?.todayOrders ? (analytics.todayRevenue / analytics.todayOrders).toFixed(2) : '0'}
                  </Text>
                </View>
              </View>
            </View>
          </Card>

          {/* Quick Stats */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
            <StatCard
              title="This Week"
              value={`$${((analytics?.weekRevenue || 0) / 1000).toFixed(1)}k`}
              icon="calendar-outline"
              trend={{ value: 8.2, isPositive: true }}
            />
            <StatCard
              title="This Month"
              value={`$${((analytics?.monthRevenue || 0) / 1000).toFixed(1)}k`}
              icon="stats-chart-outline"
              trend={{ value: 15.4, isPositive: true }}
            />
          </View>

          {/* Active Orders */}
          <View style={{ marginBottom: 24 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 18, fontWeight: '700', color: theme.text }}>Active Orders</Text>
                {activeOrders.length > 0 && (
                  <View
                    style={{
                      marginLeft: 8,
                      backgroundColor: theme.primary,
                      paddingHorizontal: 8,
                      paddingVertical: 3,
                      borderRadius: 10,
                    }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '700', color: '#ffffff' }}>
                      {activeOrders.length}
                    </Text>
                  </View>
                )}
              </View>
              <TouchableOpacity onPress={() => router.push('/(tabs)/orders')}>
                <Text style={{ fontSize: 14, color: theme.primary, fontWeight: '600' }}>View All</Text>
              </TouchableOpacity>
            </View>

            {activeOrders.length === 0 ? (
              <Card variant="outline" style={{ padding: 24, alignItems: 'center' }}>
                <Ionicons name="checkmark-circle" size={48} color={theme.success} />
                <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text, marginTop: 12 }}>
                  All caught up!
                </Text>
                <Text style={{ fontSize: 14, color: theme.textSecondary, marginTop: 4 }}>
                  No pending orders right now
                </Text>
              </Card>
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20, paddingHorizontal: 20 }}>
                {activeOrders.slice(0, 5).map((order, index) => (
                  <TouchableOpacity
                    key={order.id}
                    onPress={() => router.push(`/order/${order.id}`)}
                    style={{ marginRight: 12, width: 200 }}
                  >
                    <Card variant="elevated" style={{ padding: 16 }}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: theme.text }}>
                          {order.orderNumber}
                        </Text>
                        <Badge status={order.status} size="sm" />
                      </View>
                      <Text style={{ fontSize: 13, color: theme.textSecondary, marginBottom: 8 }}>
                        {order.customerName || 'Walk-in'}
                      </Text>
                      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
                        {order.items.slice(0, 3).map((item, idx) => (
                          <Image
                            key={item.id}
                            source={{ uri: item.menuItem.image }}
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: 8,
                              marginLeft: idx > 0 ? -8 : 0,
                              borderWidth: 2,
                              borderColor: theme.card,
                            }}
                            contentFit="cover"
                          />
                        ))}
                      </View>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={{ fontSize: 12, color: theme.textSecondary }}>
                          {order.items.length} items
                        </Text>
                        <Text style={{ fontSize: 16, fontWeight: '700', color: theme.primary }}>
                          ${order.total.toFixed(2)}
                        </Text>
                      </View>
                    </Card>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>

          {/* Top Selling Items */}
          <View style={{ marginBottom: 24 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: theme.text }}>Top Sellers</Text>
              <TouchableOpacity onPress={() => router.push('/analytics')}>
                <Text style={{ fontSize: 14, color: theme.primary, fontWeight: '600' }}>Analytics</Text>
              </TouchableOpacity>
            </View>
            <Card variant="elevated" style={{ padding: 16 }}>
              {analytics?.topItems.slice(0, 4).map((item, index) => (
                <View
                  key={item.item.id}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 12,
                    borderBottomWidth: index < 3 ? 1 : 0,
                    borderBottomColor: theme.border,
                  }}
                >
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      backgroundColor: index === 0 ? '#fbbf24' : index === 1 ? '#94a3b8' : index === 2 ? '#cd7c2d' : theme.backgroundSecondary,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '700', color: index < 3 ? '#ffffff' : theme.text }}>
                      {index + 1}
                    </Text>
                  </View>
                  <Image
                    source={{ uri: item.item.image }}
                    style={{ width: 44, height: 44, borderRadius: 12, marginRight: 12 }}
                    contentFit="cover"
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: '600', color: theme.text }}>
                      {item.item.name}
                    </Text>
                    <Text style={{ fontSize: 13, color: theme.textSecondary }}>
                      {item.count} sold today
                    </Text>
                  </View>
                  <Text style={{ fontSize: 16, fontWeight: '700', color: theme.primary }}>
                    ${item.item.price.toFixed(2)}
                  </Text>
                </View>
              ))}
            </Card>
          </View>

          {/* Quick Actions */}
          <View>
            <Text style={{ fontSize: 18, fontWeight: '700', color: theme.text, marginBottom: 14 }}>
              Quick Actions
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {[
                { icon: 'add-circle', label: 'New Order', route: '/(tabs)/orders', color: '#22c55e' },
                { icon: 'cube', label: 'Stock Alert', route: '/(tabs)/inventory', color: '#f59e0b' },
                { icon: 'bar-chart', label: 'Reports', route: '/analytics', color: '#8b5cf6' },
                { icon: 'people', label: 'Staff', route: '/(tabs)/profile', color: '#06b6d4' },
              ].map((action, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => router.push(action.route as any)}
                  style={{ width: '47%' }}
                >
                  <Card variant="elevated" style={{ padding: 16, alignItems: 'center' }}>
                    <View
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        backgroundColor: `${action.color}20`,
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 10,
                      }}
                    >
                      <Ionicons name={action.icon as any} size={26} color={action.color} />
                    </View>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: theme.text }}>
                      {action.label}
                    </Text>
                  </Card>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </ThemedView>
  );
}