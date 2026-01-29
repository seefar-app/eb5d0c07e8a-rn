import { Text, TextProps, TextStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'title' | 'subtitle' | 'caption' | 'label';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export function ThemedText({
  style,
  variant = 'default',
  weight = 'normal',
  ...props
}: ThemedTextProps) {
  const theme = useTheme();

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontWeight: weight === 'normal' ? '400' : weight === 'medium' ? '500' : weight === 'semibold' ? '600' : '700',
    };

    switch (variant) {
      case 'title':
        return { ...baseStyle, fontSize: 28, fontWeight: '700', color: theme.text };
      case 'subtitle':
        return { ...baseStyle, fontSize: 20, fontWeight: '600', color: theme.text };
      case 'secondary':
        return { ...baseStyle, fontSize: 14, color: theme.textSecondary };
      case 'caption':
        return { ...baseStyle, fontSize: 12, color: theme.textSecondary };
      case 'label':
        return { ...baseStyle, fontSize: 12, fontWeight: '600', color: theme.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5 };
      default:
        return { ...baseStyle, fontSize: 16, color: theme.text };
    }
  };

  return <Text style={[getTextStyle(), style]} {...props} />;
}