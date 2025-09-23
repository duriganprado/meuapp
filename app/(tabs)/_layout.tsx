import { Tabs } from 'expo-router';
import React from 'react';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// 📱 NAVEGAÇÃO POR ABAS (TABS)
// ========================================
// Este arquivo configura as abas principais do app
// Aqui seu amigo pode adicionar mais abas conforme necessário
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// 1. Para adicionar uma nova aba, crie um arquivo na pasta (tabs)
// 2. Adicione um novo Tabs.Screen aqui
// 3. Escolha um ícone apropriado
// 4. Personalize as cores se desejar

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
      }}>
      
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <span style={{ color, fontSize: 20 }}>🏠</span>,
        }}
      />
      
      <Tabs.Screen
        name="home"
        options={{
          title: 'Principal',
          tabBarIcon: ({ color }) => <span style={{ color, fontSize: 20 }}>🏡</span>,
        }}
      />
      
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explorar',
          tabBarIcon: ({ color }) => <span style={{ color, fontSize: 20 }}>🔍</span>,
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color }) => <span style={{ color, fontSize: 20 }}>👤</span>,
        }}
      />
    </Tabs>
  );
}
