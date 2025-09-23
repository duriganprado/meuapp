// 🎨 ESTILOS GLOBAIS ESSENCIAIS
// =============================

import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// 🎨 CORES PRINCIPAIS
export const Colors = {
  primary: '#007AFF',
  secondary: '#5856D6', 
  accent: '#FF9500',
  
  background: '#f8f9fa',
  surface: '#ffffff',
  card: '#ffffff',
  
  text: '#1a1a1a',
  textSecondary: '#666666',
  textLight: '#999999',
  
  border: '#e0e0e0',
  error: '#ff4444',
  success: '#00c851',
  warning: '#ffaa00',
};

// 📏 ESPAÇAMENTOS
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

// 🔤 TIPOGRAFIA
export const Typography = {
  small: { fontSize: 12 },
  body: { fontSize: 16 },
  title: { fontSize: 20, fontWeight: 'bold' as const },
  header: { fontSize: 24, fontWeight: 'bold' as const },
};

// 🎯 ESTILOS COMUNS
export const CommonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: Spacing.md,
    marginVertical: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  
  buttonText: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
  
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
    backgroundColor: Colors.surface,
  },
});