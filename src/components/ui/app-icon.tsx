import { palette } from '@/src/core/theme/tokens';
import { ComponentType } from 'react';

type Props = {
  icon: ComponentType<any>;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export function AppIcon({ icon: Icon, size = 18, color = palette.text, strokeWidth = 2.2 }: Props) {
  return <Icon size={size} color={color} stroke={color} strokeWidth={strokeWidth} />;
}
