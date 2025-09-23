import React from 'react';
import { View, ViewProps } from 'react-native';

// Componente leve ThemedView usado por componentes que foram simplificados durante cleanup.
// Mantém compatibilidade com o projeto web/expo sem adicionar dependências extras.

export type ThemedViewProps = ViewProps;

export function ThemedView(props: ThemedViewProps) {
  const { children, style, ...rest } = props;
  return (
    <View style={style} {...rest}>
      {children}
    </View>
  );
}

export default ThemedView;
