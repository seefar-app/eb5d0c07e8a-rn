import React, { useRef, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Animated, Alert } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { ThemedView } from '@/components/ui/ThemedView';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';

const menuSections = [
  {
    title: 'Shop Management',
    items: [
      { icon: 'storefront-outline', label: 'Shop Details', route: null },
      { icon: 'time-outline', label: 'Business Hours', route: null },
      { icon: 'pricetag-outline', label: 'Menu & Pricing', route: null },
      { icon: 'card-outline', label: 'Payment Methods', route: null },
    ],
  },
  {
    title: 'Team',
    items: [
      { icon: 'people-outline', label: 'Employees', route: null },
      { icon: 'calendar-outline', label: 'Schedules', route: null },
      { icon: 'shield-checkmark-outline', label: 'Permissions', route: null },
    ],
  },
  {
    title: 'Reports',
    items: [
      { icon: 'bar-chart-outline', label: 'Analytics', route: '/analytics' },
      { icon: 'document-text-outline', label: 'Sales Reports', route: null },
      { icon: 'trending-up-outline', label: 'Performance', route: null },
    ],
  },
  {
    title: 'Settings',
    items: [
      { icon: 'notifications-outline', label: 'Notifications', route: null },
      { icon: 'moon-outline', label: 'Appearance', route: null },
      { icon: 'lock-closed-outline', label: 'Security', route: null },
      { icon: 'help-circle-outline', label: 'Help & Support', route: null },
    ],
  },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { user, logout } = useAuthStore();
  const { employees } = useStore();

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

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  const getRoleLabel = (role: string) => {
    return role.charAt(0).toUpperCase() + role.slice(1);
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: headerOpacity }}>
          <LinearGradient
            colors={['#1e1b4b', '#312e81', '#4c1d95']}
            style={{
              paddingTop: insets.top + 20,
              paddingBottom: 60,
              paddingHorizontal: 20,
              alignItems: 'center',
            }}
          >
            <View style={{ position: 'relative', marginBottom: 16 }}>
              <Avatar source={user?.avatar} name={user?.name} size="xl" />
              <TouchableOpacity
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: theme.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 3,
                  borderColor: '#312e81',
                }}
              >
                <Ionicons name="camera" size={16} color="#ffffff" />
              </TouchableOpacity>
            </View>

            <Text style={{ fontSize: 24, fontWeight: '700', color: '#ffffff', marginBottom: 4 }}>
              {user?.name || 'User'}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: 'rgba(251,191,36,0.2)',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
              }}
            >
              <Ionicons name="shield-checkmark" size={14} color="#fbbf24" />
              <Text style={{ fontSize: 13, color: '#fbbf24', fontWeight: '600', marginLeft: 6 }}>
                {getRoleLabel(user?.role || 'owner')}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', marginTop: 20, gap: 32 }}>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 22, fontWeight: '700', color: '#ffffff' }}>
                  {employees.length}
                </Text>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Team Members</Text>
              </View>
              <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.2)' }} />
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 22, fontWeight: '700', color: '#ffffff' }}>324</Text>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Days Active</Text>
              </View>
              <View style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.2)' }} />
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 22, fontWeight: '700', color: '#ffffff' }}>4.9</Text>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Rating</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={{
            opacity: contentOpacity,
            marginTop: -40,
            paddingHorizontal: 20,
            paddingBottom: 24,
          }}
        >
          {/* Quick Stats Card */}
          <Card variant="elevated" style={{ padding: 20, marginBottom: 24 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, color: theme.textSecondary, marginBottom: 4 }}>
                  Shop Status
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 5,
                      backgroundColor: theme.success,
                      marginRight: 8,
                    }}
                  />
                  <Text style={{ fontSize: 16, fontWeight: '600', color: theme.text }}>Open Now</Text>
                </View>
              </View>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: theme.primaryLight,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 12,
                }}
              >
                <Ionicons name="settings-outline" size={16} color={theme.primary} />
                <Text style={{ fontSize: 13, fontWeight: '600', color: theme.primary, marginLeft: 6 }}>
                  Manage
                </Text>
              </TouchableOpacity>
            </View>
          </Card>

          {/* Menu Sections */}
          {menuSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={{ marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '600',
                  color: theme.textSecondary,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                  marginBottom: 12,
                  marginLeft: 4,
                }}
              >
                {section.title}
              </Text>
              <Card variant="elevated" style={{ overflow: 'hidden' }}>
                {section.items.map((item, itemIndex) => (
                  <TouchableOpacity
                    key={itemIndex}
                    onPress={() => item.route && router.push(item.route as any)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 16,
                      borderBottomWidth: itemIndex < section.items.length - 1 ? 1 : 0,
                      borderBottomColor: theme.border,
                    }}
                  >
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 12,
                        backgroundColor: theme.backgroundSecondary,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name={item.icon as any} size={20} color={theme.primary} />
                    </View>
                    <Text style={{ flex: 1, fontSize: 15, color: theme.text, marginLeft: 14 }}>
                      {item.label}
                    </Text>
                    <Ionicons name="chevron-forward" size={18} color={theme.textSecondary} />
                  </TouchableOpacity>
                ))}
              </Card>
            </View>
          ))}

          {/* Logout Button */}
          <TouchableOpacity
            onPress={handleLogout}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: theme.errorLight,
              padding: 16,
              borderRadius: 16,
            }}
          >
            <Ionicons name="log-out-outline" size={20} color={theme.error} />
            <Text style={{ fontSize: 16, fontWeight: '600', color: theme.error, marginLeft: 8 }}>
              Sign Out
            </Text>
          </TouchableOpacity>

          <Text
            style={{
              fontSize: 12,
              color: theme.textSecondary,
              textAlign: 'center',
              marginTop: 24,
            }}
          >
            BrewMaster Pro v1.0.0
          </Text>
        </Animated.View>
      </ScrollView>
    </ThemedView>
  );
}