import React from 'react';
import { Text, TextProps } from 'react-native';

type IconSymbolProps = {
  name?: string;
  size?: number;
  color?: string;
} & TextProps;

export function IconSymbol({ name, size = 20, color = '#000', style, ...rest }: IconSymbolProps) {
  // Minimal placeholder: render an emoji or name short for web/dev
  const display = name ? name.charAt(0).toUpperCase() : '◦';
  return (
    <Text {...rest} style={[{ fontSize: size, color }, style]}>
      {display}
    </Text>
  );
}

export default IconSymbol;
