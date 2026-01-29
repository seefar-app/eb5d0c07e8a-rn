import { View, ViewProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'card' | 'secondary';
}

export function ThemedView({ style, variant = 'default', ...props }: ThemedViewProps) {
  const theme = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'card':
        return theme.card;
      case 'secondary':
        return theme.backgroundSecondary;
      default:
        return theme.background;
    }
  };

  return <View style={[{ backgroundColor: getBackgroundColor() }, style]} {...props} />;
}