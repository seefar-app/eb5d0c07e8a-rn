import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Animated,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { login, isLoading } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const formOpacity = useRef(new Animated.Value(0)).current;
  const formTranslate = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(formOpacity, {
        toValue: 1,
        duration: 600,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.timing(formTranslate, {
        toValue: 0,
        duration: 600,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = async () => {
    setError('');
    
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const success = await login(email, password);
    
    if (success) {
      router.replace('/(tabs)');
    } else {
      setError('Invalid credentials. Try any email/password.');
    }
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1200' }}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['rgba(15,23,42,0.5)', 'rgba(15,23,42,0.95)']}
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

            <View style={{ marginBottom: 40 }}>
              <Text style={{ fontSize: 36, fontWeight: '800', color: '#ffffff', marginBottom: 8 }}>
                Welcome back
              </Text>
              <Text style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)' }}>
                Sign in to manage your coffee shop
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
                  label="Email Address"
                  placeholder="you@example.com"
                  icon="mail-outline"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  containerStyle={{ marginBottom: 20 }}
                />

                <Input
                  label="Password"
                  placeholder="Enter your password"
                  icon="lock-closed-outline"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  containerStyle={{ marginBottom: 12 }}
                />

                <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 24 }}>
                  <Text style={{ fontSize: 14, color: theme.primary, fontWeight: '600' }}>
                    Forgot Password?
                  </Text>
                </TouchableOpacity>

                <Button
                  title="Sign In"
                  onPress={handleLogin}
                  loading={isLoading}
                  fullWidth
                  size="lg"
                />

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: 24,
                  }}
                >
                  <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
                  <Text style={{ marginHorizontal: 16, color: theme.textSecondary, fontSize: 13 }}>
                    or continue with
                  </Text>
                  <View style={{ flex: 1, height: 1, backgroundColor: theme.border }} />
                </View>

                <View style={{ flexDirection: 'row', gap: 12 }}>
                  {['logo-google', 'logo-apple'].map((icon, index) => (
                    <TouchableOpacity
                      key={index}
                      style={{
                        flex: 1,
                        height: 52,
                        borderRadius: 14,
                        backgroundColor: theme.backgroundSecondary,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Ionicons name={icon as any} size={22} color={theme.text} />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 24 }}>
                <Text style={{ color: 'rgba(255,255,255,0.7)' }}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
                  <Text style={{ color: '#fbbf24', fontWeight: '600' }}>Sign Up</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
}