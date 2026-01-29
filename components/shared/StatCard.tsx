import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  trend?: { value: number; isPositive: boolean };
  gradient?: boolean;
  gradientColors?: string[];
}

export function StatCard({
  title,
  value,
  subtitle,
  icon,
  trend,
  gradient = false,
  gradientColors,
}: StatCardProps) {
  const theme = useTheme();

  if (gradient) {
    return (
      <Card
        variant="gradient"
        gradientColors={gradientColors || ['#1e1b4b', '#312e81']}
        style={{ flex: 1, minHeight: 140 }}
      >
        <View>
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              backgroundColor: 'rgba(255,255,255,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <Ionicons name={icon} size={22} color="#ffffff" />
          </View>
          <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
            {title}
          </Text>
          <Text style={{ fontSize: 28, fontWeight: '700', color: '#ffffff' }}>
            {value}
          </Text>
          {subtitle && (
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>
              {subtitle}
            </Text>
          )}
          {trend && (
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
              <Ionicons
                name={trend.isPositive ? 'trending-up' : 'trending-down'}
                size={14}
                color={trend.isPositive ? '#4ade80' : '#f87171'}
              />
              <Text
                style={{
                  fontSize: 12,
                  color: trend.isPositive ? '#4ade80' : '#f87171',
                  fontWeight: '600',
                  marginLeft: 4,
                }}
              >
                {trend.value}%
              </Text>
            </View>
          )}
        </View>
      </Card>
    );
  }

  return (
    <Card variant="elevated" style={{ flex: 1, padding: 16, minHeight: 120 }}>
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          backgroundColor: theme.primaryLight,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 10,
        }}
      >
        <Ionicons name={icon} size={20} color={theme.primary} />
      </View>
      <Text style={{ fontSize: 12, color: theme.textSecondary, marginBottom: 4 }}>
        {title}
      </Text>
      <Text style={{ fontSize: 22, fontWeight: '700', color: theme.text }}>
        {value}
      </Text>
      {trend && (
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <Ionicons
            name={trend.isPositive ? 'trending-up' : 'trending-down'}
            size={12}
            color={trend.isPositive ? theme.success : theme.error}
          />
          <Text
            style={{
              fontSize: 11,
              color: trend.isPositive ? theme.success : theme.error,
              fontWeight: '600',
              marginLeft: 2,
            }}
          >
            {trend.value}%
          </Text>
        </View>
      )}
    </Card>
  );
}