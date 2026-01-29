import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { UserRole } from '@/types';

const roles: { value: UserRole; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { value: 'owner', label: 'Owner', icon: 'business' },
  { value: 'manager', label: 'Manager', icon: 'people' },
  { value: 'barista', label: 'Barista', icon: 'cafe' },
  { value: 'cashier', label: 'Cashier', icon: 'card' },
];

export default function SignupScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { signup, isLoading } = useAuthStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('owner');
  const [error, setError] = useState('');

  const formOpacity = useRef(new Animated.Value(0)).current;
  const formTranslate = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(formOpacity, {
        toValue: 1,
        duration: 600,
        delay: 200,
        useNativeDriver: true,
      }),
      Animated.timing(formTranslate, {
        toValue: 0,
        duration: 600,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSignup = async () => {
    setError('');

    if (!name || !email || !password || !phone) {
      setError('Please fill in all fields');
      return;
    }

    const success = await signup({
      name,
      email,
      password,
      phone,
      role: selectedRole,
    });

    if (success) {
      router.replace('/(tabs)');
    }
  };

  return (
    <LinearGradient
      colors={['#1e1b4b', '#312e81', '#0f172a']}
      style={{ flex: 1 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingTop: insets.top + 20,
            paddingBottom: insets.bottom + 20,
            paddingHorizontal: 24,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              backgroundColor: 'rgba(255,255,255,0.1)',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 32,
            }}
          >
            <Ionicons name="arrow-back" size={22} color="#ffffff" />
          </TouchableOpacity>

          <View style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 36, fontWeight: '800', color: '#ffffff', marginBottom: 8 }}>
              Create Account
            </Text>
            <Text style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)' }}>
              Start managing your coffee shop today
            </Text>
          </View>

          <Animated.View
            style={{
              opacity: formOpacity,
              transform: [{ translateY: formTranslate }],
            }}
          >
            <View
              style={{
                backgroundColor: theme.card,
                borderRadius: 24,
                padding: 24,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.3,
                shadowRadius: 20,
                elevation: 10,
              }}
            >
              {error ? (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: theme.errorLight,
                    padding: 12,
                    borderRadius: 12,
                    marginBottom: 20,
                  }}
                >
                  <Ionicons name="alert-circle" size={18} color={theme.error} />
                  <Text style={{ color: theme.error, marginLeft: 8, flex: 1 }}>{error}</Text>
                </View>
              ) : null}

              <Input
                label="Full Name"
                placeholder="John Doe"
                icon="person-outline"
                value={name}
                onChangeText={setName}
                containerStyle={{ marginBottom: 16 }}
              />

              <Input
                label="Email Address"
                placeholder="you@example.com"
                icon="mail-outline"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                containerStyle={{ marginBottom: 16 }}
              />

              <Input
                label="Phone Number"
                placeholder="+1 555-0123"
                icon="call-outline"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                containerStyle={{ marginBottom: 16 }}
              />

              <Input
                label="Password"
                placeholder="Create a strong password"
                icon="lock-closed-outline"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                containerStyle={{ marginBottom: 20 }}
              />

              <Text style={{ fontSize: 14, fontWeight: '600', color: theme.text, marginBottom: 12 }}>
                Select Your Role
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
                {roles.map((role) => (
                  <TouchableOpacity
                    key={role.value}
                    onPress={() => setSelectedRole(role.value)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      borderRadius: 12,
                      backgroundColor:
                        selectedRole === role.value ? theme.primaryLight : theme.backgroundSecondary,
                      borderWidth: 2,
                      borderColor: selectedRole === role.value ? theme.primary : 'transparent',
                    }}
                  >
                    <Ionicons
                      name={role.icon}
                      size={18}
                      color={selectedRole === role.value ? theme.primary : theme.textSecondary}
                    />
                    <Text
                      style={{
                        marginLeft: 6,
                        fontSize: 14,
                        fontWeight: '600',
                        color: selectedRole === role.value ? theme.primary : theme.text,
                      }}
                    >
                      {role.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Button
                title="Create Account"
                onPress={handleSignup}
                loading={isLoading}
                fullWidth
                size="lg"
              />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24 }}>
              <Text style={{ color: 'rgba(255,255,255,0.7)' }}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
                <Text style={{ color: '#fbbf24', fontWeight: '600' }}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}