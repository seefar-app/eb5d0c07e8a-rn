import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Animated,
  LayoutAnimation,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemedView } from '@/components/ui/ThemedView';
import { ThemedText } from '@/components/ui/ThemedText';
import { Card } from '@/components/ui/Card';
import { InventoryCard } from '@/components/shared/InventoryCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { InventoryCategory } from '@/types';

const categories: { value: InventoryCategory | 'all'; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: 'all', label: 'All Items', icon: 'grid-outline' },
  { value: 'beans', label: 'Coffee Beans', icon: 'cafe' },
  { value: 'dairy', label: 'Dairy', icon: 'water' },
  { value: 'syrup', label: 'Syrups', icon: 'flask' },
  { value: 'cups', label: 'Cups & Lids', icon: 'cafe-outline' },
  { value: 'food', label: 'Food Items', icon: 'restaurant' },
  { value: 'supplies', label: 'Supplies', icon: 'cube' },
];

export default function InventoryScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { inventoryItems, isLoading } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<InventoryCategory | 'all'>('all');
  const [refreshing, setRefreshing] = useState(false);

  const headerOpacity = useRef(new Animated.Value(0)).current;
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
    ]).start();
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return inventoryItems;
    return inventoryItems.filter((item) => item.category === selectedCategory);
  }, [inventoryItems, selectedCategory]);

  const lowStockItems = useMemo(() => {
    return inventoryItems.filter((item) => item.quantity <= item.reorderLevel);
  }, [inventoryItems]);

  const totalValue = useMemo(() => {
    return inventoryItems.reduce((sum, item) => sum + item.quantity * item.costPrice, 0);
  }, [inventoryItems]);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const handleCategoryChange = (category: InventoryCategory | 'all') => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedCategory(category);
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <Animated.View
        style={{
          opacity: headerOpacity,
          paddingTop: insets.top + 16,
          paddingHorizontal: 20,
          paddingBottom: 16,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <ThemedText variant="title">Inventory</ThemedText>
          <TouchableOpacity
            onPress={() => router.push('/inventory/add')}
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: theme.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="add" size={24} color="#ffffff" />
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
          <Card
            variant="gradient"
            gradientColors={['#1e1b4b', '#312e81']}
            style={{ flex: 1, padding: 16 }}
          >
            <Ionicons name="cube" size={22} color="rgba(255,255,255,0.7)" />
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#ffffff', marginTop: 8 }}>
              {inventoryItems.length}
            </Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Total Items</Text>
          </Card>
          
          <Card
            variant="gradient"
            gradientColors={lowStockItems.length > 0 ? ['#7f1d1d', '#dc2626'] : ['#14532d', '#22c55e']}
            style={{ flex: 1, padding: 16 }}
          >
            <Ionicons name="alert-circle" size={22} color="rgba(255,255,255,0.7)" />
            <Text style={{ fontSize: 24, fontWeight: '700', color: '#ffffff', marginTop: 8 }}>
              {lowStockItems.length}
            </Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Low Stock</Text>
          </Card>
          
          <Card variant="elevated" style={{ flex: 1, padding: 16 }}>
            <Ionicons name="cash" size={22} color={theme.primary} />
            <Text style={{ fontSize: 20, fontWeight: '700', color: theme.text, marginTop: 8 }}>
              ${(totalValue / 1000).toFixed(1)}k
            </Text>
            <Text style={{ fontSize: 12, color: theme.textSecondary }}>Value</Text>
          </Card>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginHorizontal: -20, paddingHorizontal: 20 }}
        >
          {categories.map((category) => {
            const isSelected = selectedCategory === category.value;
            const count = category.value === 'all'
              ? inventoryItems.length
              : inventoryItems.filter((i) => i.category === category.value).length;

            return (
              <TouchableOpacity
                key={category.value}
                onPress={() => handleCategoryChange(category.value)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  borderRadius: 14,
                  backgroundColor: isSelected ? theme.primary : theme.backgroundSecondary,
                  marginRight: 10,
                }}
              >
                <Ionicons
                  name={category.icon}
                  size={16}
                  color={isSelected ? '#ffffff' : theme.textSecondary}
                />
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '600',
                    color: isSelected ? '#ffffff' : theme.text,
                    marginLeft: 6,
                  }}
                >
                  {category.label}
                </Text>
                {count > 0 && (
                  <View
                    style={{
                      marginLeft: 6,
                      backgroundColor: isSelected ? 'rgba(255,255,255,0.25)' : theme.border,
                      paddingHorizontal: 6,
                      paddingVertical: 2,
                      borderRadius: 6,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 11,
                        fontWeight: '700',
                        color: isSelected ? '#ffffff' : theme.textSecondary,
                      }}
                    >
                      {count}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </Animated.View>

      <Animated.View style={{ flex: 1, opacity: contentOpacity }}>
        {isLoading ? (
          <View style={{ paddingHorizontal: 20 }}>
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </View>
        ) : filteredItems.length === 0 ? (
          <EmptyState
            icon="cube-outline"
            title="No items found"
            description={
              selectedCategory === 'all'
                ? 'Add your first inventory item to get started'
                : `No items in ${selectedCategory} category`
            }
            actionLabel="Add Item"
            onAction={() => router.push('/inventory/add')}
          />
        ) : (
          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} />
            }
          >
            {lowStockItems.length > 0 && selectedCategory === 'all' && (
              <View style={{ marginBottom: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                  <Ionicons name="alert-circle" size={18} color={theme.error} />
                  <Text style={{ fontSize: 14, fontWeight: '600', color: theme.error, marginLeft: 6 }}>
                    Low Stock Alert ({lowStockItems.length})
                  </Text>
                </View>
              </View>
            )}
            
            {filteredItems.map((item) => (
              <InventoryCard
                key={item.id}
                item={item}
                onPress={() => router.push(`/inventory/add?id=${item.id}`)}
              />
            ))}
          </ScrollView>
        )}
      </Animated.View>
    </ThemedView>
  );
}