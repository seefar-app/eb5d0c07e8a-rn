import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions, ImageBackground } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuthStore();
  
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const buttonTranslate = useRef(new Animated.Value(50)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(buttonTranslate, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(buttonOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      const timeout = setTimeout(() => {
        router.replace('/(tabs)');
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [isAuthenticated]);

  const handleGetStarted = () => {
    router.push('/(auth)/login');
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200' }}
      style={{ flex: 1 }}
    >
      <LinearGradient
        colors={['rgba(15,23,42,0.3)', 'rgba(15,23,42,0.85)', 'rgba(15,23,42,0.98)']}
        style={{
          flex: 1,
          paddingTop: insets.top,
          paddingBottom: insets.bottom + 20,
          paddingHorizontal: 24,
        }}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Animated.View
            style={{
              transform: [{ scale: logoScale }],
              opacity: logoOpacity,
              alignItems: 'center',
              marginBottom: 24,
            }}
          >
            <View
              style={{
                width: 120,
                height: 120,
                borderRadius: 36,
                backgroundColor: 'rgba(180,83,9,0.2)',
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 2,
                borderColor: 'rgba(251,191,36,0.3)',
              }}
            >
              <Ionicons name="cafe" size={64} color="#fbbf24" />
            </View>
          </Animated.View>

          <Animated.View style={{ opacity: textOpacity, alignItems: 'center' }}>
            <Text
              style={{
                fontSize: 42,
                fontWeight: '800',
                color: '#ffffff',
                marginBottom: 8,
                letterSpacing: -1,
              }}
            >
              BrewMaster
            </Text>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                color: '#fbbf24',
                marginBottom: 12,
                letterSpacing: 4,
                textTransform: 'uppercase',
              }}
            >
              PRO
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: 'rgba(255,255,255,0.7)',
                textAlign: 'center',
                lineHeight: 24,
                maxWidth: 280,
              }}
            >
              The complete coffee shop management platform for modern cafés
            </Text>
          </Animated.View>
        </View>

        <Animated.View
          style={{
            transform: [{ translateY: buttonTranslate }],
            opacity: buttonOpacity,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 24,
              marginBottom: 32,
            }}
          >
            {[
              { icon: 'analytics-outline', label: 'Analytics' },
              { icon: 'receipt-outline', label: 'Orders' },
              { icon: 'cube-outline', label: 'Inventory' },
            ].map((item, index) => (
              <View key={index} style={{ alignItems: 'center' }}>
                <View
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: 'rgba(251,191,36,0.15)',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 8,
                  }}
                >
                  <Ionicons name={item.icon as any} size={26} color="#fbbf24" />
                </View>
                <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{item.label}</Text>
              </View>
            ))}
          </View>

          <Button
            title="Get Started"
            onPress={handleGetStarted}
            icon="arrow-forward"
            iconPosition="right"
            fullWidth
            size="lg"
          />

          <Text
            style={{
              fontSize: 12,
              color: 'rgba(255,255,255,0.5)',
              textAlign: 'center',
              marginTop: 16,
            }}
          >
            Already have an account?{' '}
            <Text
              style={{ color: '#fbbf24', fontWeight: '600' }}
              onPress={handleGetStarted}
            >
              Sign In
            </Text>
          </Text>
        </Animated.View>
      </LinearGradient>
    </ImageBackground>
  );
}