import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { ThemedView } from '@/components/ui/ThemedView';
import { ThemedText } from '@/components/ui/ThemedText';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { InventoryCategory } from '@/types';

const categories: { value: InventoryCategory; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: 'beans', label: 'Coffee Beans', icon: 'cafe' },
  { value: 'dairy', label: 'Dairy', icon: 'water' },
  { value: 'syrup', label: 'Syrups', icon: 'flask' },
  { value: 'cups', label: 'Cups & Lids', icon: 'cafe-outline' },
  { value: 'food', label: 'Food Items', icon: 'restaurant' },
  { value: 'supplies', label: 'Supplies', icon: 'cube' },
];

const units = ['kg', 'liters', 'pieces', 'bottles', 'bags', 'boxes'];

export default function AddInventoryScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { inventoryItems, addInventoryItem, updateInventoryItem } = useStore();

  const existingItem = id ? inventoryItems.find((item) => item.id === id) : null;

  const [name, setName] = useState(existingItem?.name || '');
  const [category, setCategory] = useState<InventoryCategory>(existingItem?.category || 'beans');
  const [quantity, setQuantity] = useState(existingItem?.quantity.toString() || '');
  const [unit, setUnit] = useState(existingItem?.unit || 'kg');
  const [reorderLevel, setReorderLevel] = useState(existingItem?.reorderLevel.toString() || '');
  const [costPrice, setCostPrice] = useState(existingItem?.costPrice.toString() || '');
  const [supplier, setSupplier] = useState(existingItem?.supplier || '');
  const [loading, setLoading] = useState(false);

  const formOpacity = useRef(new Animated.Value(0)).current;
  const formTranslate = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(formOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(formTranslate, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSubmit = async () => {
    if (!name || !quantity || !reorderLevel || !costPrice) {
      return;
    }

    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (existingItem) {
      updateInventoryItem(existingItem.id, {
        name,
        category,
        quantity: parseFloat(quantity),
        unit,
        reorderLevel: parseFloat(reorderLevel),
        costPrice: parseFloat(costPrice),
        supplier,
      });
    } else {
      addInventoryItem({
        name,
        category,
        quantity: parseFloat(quantity),
        unit,
        reorderLevel: parseFloat(reorderLevel),
        costPrice: parseFloat(costPrice),
        supplier,
      });
    }

    setLoading(false);
    router.back();
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <View
        style={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 20,
          paddingBottom: 16,
          backgroundColor: theme.background,
          borderBottomWidth: 1,
          borderBottomColor: theme.border,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: theme.backgroundSecondary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="close" size={22} color={theme.text} />
          </TouchableOpacity>
          <ThemedText variant="subtitle" style={{ flex: 1, marginLeft: 16 }}>
            {existingItem ? 'Edit Item' : 'Add New Item'}
          </ThemedText>
        </View>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View
            style={{
              opacity: formOpacity,
              transform: [{ translateY: formTranslate }],
            }}
          >
            <Input
              label="Item Name"
              placeholder="e.g., Ethiopian Yirgacheffe Beans"
              icon="cube-outline"
              value={name}
              onChangeText={setName}
              containerStyle={{ marginBottom: 20 }}
            />

            <Text style={{ fontSize: 14, fontWeight: '600', color: theme.text, marginBottom: 12 }}>
              Category
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.value}
                  onPress={() => setCategory(cat.value)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    borderRadius: 12,
                    backgroundColor: category === cat.value ? theme.primaryLight : theme.backgroundSecondary,
                    borderWidth: 2,
                    borderColor: category === cat.value ? theme.primary : 'transparent',
                  }}
                >
                  <Ionicons
                    name={cat.icon}
                    size={16}
                    color={category === cat.value ? theme.primary : theme.textSecondary}
                  />
                  <Text
                    style={{
                      marginLeft: 6,
                      fontSize: 13,
                      fontWeight: '600',
                      color: category === cat.value ? theme.primary : theme.text,
                    }}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
              <View style={{ flex: 1 }}>
                <Input
                  label="Quantity"
                  placeholder="0"
                  icon="layers-outline"
                  value={quantity}
                  onChangeText={setQuantity}
                  keyboardType="decimal-pad"
                />
              </View>
              <View style={{ width: 140 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: theme.text, marginBottom: 8 }}>
                  Unit
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={{
                    backgroundColor: theme.inputBackground,
                    borderRadius: 14,
                    padding: 6,
                  }}
                >
                  {units.map((u) => (
                    <TouchableOpacity
                      key={u}
                      onPress={() => setUnit(u)}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 10,
                        borderRadius: 10,
                        backgroundColor: unit === u ? theme.primary : 'transparent',
                        marginRight: 4,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 13,
                          fontWeight: '600',
                          color: unit === u ? '#ffffff' : theme.textSecondary,
                        }}
                      >
                        {u}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
              <View style={{ flex: 1 }}>
                <Input
                  label="Reorder Level"
                  placeholder="0"
                  icon="alert-circle-outline"
                  value={reorderLevel}
                  onChangeText={setReorderLevel}
                  keyboardType="decimal-pad"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Input
                  label="Cost Price ($)"
                  placeholder="0.00"
                  icon="cash-outline"
                  value={costPrice}
                  onChangeText={setCostPrice}
                  keyboardType="decimal-pad"
                />
              </View>
            </View>

            <Input
              label="Supplier"
              placeholder="e.g., Blue Mountain Imports"
              icon="business-outline"
              value={supplier}
              onChangeText={setSupplier}
              containerStyle={{ marginBottom: 24 }}
            />

            {existingItem && (
              <Card variant="outline" style={{ padding: 16, marginBottom: 24 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Ionicons name="information-circle" size={20} color={theme.info} />
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text style={{ fontSize: 13, color: theme.textSecondary }}>
                      Current stock: {existingItem.quantity} {existingItem.unit}
                    </Text>
                    <Text style={{ fontSize: 12, color: theme.textSecondary, marginTop: 2 }}>
                      Last restocked: {existingItem.lastRestocked.toLocaleDateString()}
                    </Text>
                  </View>
                </View>
              </Card>
            )}
          </Animated.View>
        </ScrollView>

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
          }}
        >
          <Button
            title={existingItem ? 'Update Item' : 'Add Item'}
            onPress={handleSubmit}
            loading={loading}
            fullWidth
            size="lg"
            disabled={!name || !quantity || !reorderLevel || !costPrice}
          />
        </View>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}