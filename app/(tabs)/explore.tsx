// 👤 TELA DE PERFIL DO USUÁRIO
// ========================================
// Esta tela mostra as informações do usuário logado
// e permite fazer logout
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// 1. Personalize as informações mostradas
// 2. Adicione mais dados do usuário se necessário
// 3. Troque as cores no StyleSheet
// 4. Adicione funcionalidades como editar perfil

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContextFirebase';

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container}>
      
      {/* 🎨 CABEÇALHO */}
      {/* ============ */}
      <View style={styles.header}>
        <Text style={styles.title}>🔍 Explorar</Text>
        <Text style={styles.subtitle}>
          Descubra funcionalidades e conteúdos interessantes
        </Text>
      </View>

      {/* 📋 CONTEÚDO DE EXEMPLO */}
      {/* ====================== */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>📱 Recursos Disponíveis</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🔥 Firebase Authentication</Text>
          <Text style={styles.cardDescription}>
            Sistema completo de autenticação com login e cadastro
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🧭 React Navigation</Text>
          <Text style={styles.cardDescription}>
            Navegação fluida entre telas com tabs e stack navigator
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📱 Expo Framework</Text>
          <Text style={styles.cardDescription}>
            Desenvolvimento multiplataforma para iOS, Android e Web
          </Text>
        </View>

        <View style={styles.tipContainer}>
          <Text style={styles.tipTitle}>💡 Dica para seu amigo</Text>
          <Text style={styles.tipText}>
            Esta tela pode ser personalizada para mostrar conteúdos específicos do seu app, 
            como notícias, produtos, artigos ou qualquer outro tipo de informação.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

// 🎨 ESTILOS DA TELA
// ==================
// SEU AMIGO PODE PERSONALIZAR TODAS ESSAS CORES E TAMANHOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', // 👈 Cor de fundo principal
  },
  header: {
    backgroundColor: '#007AFF', // 👈 Cor do cabeçalho
    padding: 24,
    paddingTop: 60, // Espaço para a status bar
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    opacity: 0.9,
  },
  content: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  tipContainer: {
    backgroundColor: '#e8f5e8', // 👈 Cor de fundo das dicas
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#22c55e', // 👈 Cor da borda das dicas
    marginTop: 8,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#166534', // 👈 Cor do título das dicas
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#166534', // 👈 Cor do texto das dicas
    lineHeight: 20,
  },
});
