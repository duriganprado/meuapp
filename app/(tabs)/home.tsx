// 🏠 TELA PRINCIPAL DO APP (HOME - LOGADO)
// =========================================
// Esta é a tela HOME que aparece após o usuário fazer login
// É o primeiro contato do usuário com o app autenticado
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// 1. Esta é a tela HOME do seu app (APÓS LOGIN)
// 2. Aqui você mostra o conteúdo principal autenticado
// 3. Personalize completamente o visual e conteúdo
// 4. Adicione suas funcionalidades principais aqui

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContextFirebase';

export default function MainHomeScreen() {
  // 👤 PEGANDO INFORMAÇÕES DO USUÁRIO LOGADO
  // ==========================================
  const { user } = useAuth();
  const firstName =
    user?.displayName || (user?.email ? String(user.email).split('@')[0].split(/[\.\-_]/)[0] : null);

  return (
    <ScrollView style={styles.container}>
      
      {/* 👋 SEÇÃO DE BOAS-VINDAS */}
      {/* ======================= */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>
          Olá, {firstName || 'Usuário'}! 👋
        </Text>
        <Text style={styles.welcomeSubtitle}>
          {/* 👇 SEU AMIGO DEVE PERSONALIZAR ESTA MENSAGEM */}
          Bem-vindo ao seu app incrível!
        </Text>
      </View>

      {/* 🎨 SEÇÃO DO HEADER CUSTOMIZÁVEL */}
      {/* ================================ */}
      <View style={styles.headerCustomizable}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>SUA LOGO</Text>
          <Text style={styles.logoText}>AQUI</Text>
        </View>
        <Text style={styles.headerText}>
          {/* 👇 SEU AMIGO COLOCA O TÍTULO PRINCIPAL AQUI */}
          SEU CONTEÚDO PRINCIPAL VAI AQUI
        </Text>
      </View>

      {/* 📋 SEÇÃO DE CARDS/FUNCIONALIDADES */}
      {/* ================================== */}
      <View style={styles.cardsSection}>
        <Text style={styles.sectionTitle}>
          🚀 Funcionalidades do App
        </Text>

        {/* Card 1 - Exemplo */}
        <TouchableOpacity style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardEmoji}>📊</Text>
            <Text style={styles.cardTitle}>
              {/* 👇 SEU AMIGO PERSONALIZA AQUI */}
              Funcionalidade 1
            </Text>
          </View>
          <Text style={styles.cardDescription}>
            Descrição da primeira funcionalidade do seu app.
            Toque para acessar!
          </Text>
        </TouchableOpacity>

        {/* Card 2 - Exemplo */}
        <TouchableOpacity style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardEmoji}>🎯</Text>
            <Text style={styles.cardTitle}>
              Funcionalidade 2
            </Text>
          </View>
          <Text style={styles.cardDescription}>
            Descrição da segunda funcionalidade do seu app.
            Personalize completamente!
          </Text>
        </TouchableOpacity>

        {/* Card 3 - Exemplo */}
        <TouchableOpacity style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardEmoji}>⚡</Text>
            <Text style={styles.cardTitle}>
              Funcionalidade 3
            </Text>
          </View>
          <Text style={styles.cardDescription}>
            Descrição da terceira funcionalidade do seu app.
            Adicione quantos cards precisar!
          </Text>
        </TouchableOpacity>
      </View>

      {/* 💡 SEÇÃO DE DICAS PERSONALIZÁVEIS */}
      {/* ================================== */}
      <View style={styles.tipsSection}>
        <View style={styles.tipBox}>
          <Text style={styles.tipTitle}>💡 Área Personalizável</Text>
          <Text style={styles.tipText}>
            👇 Esta seção é completamente customizável:
          </Text>
          <Text style={styles.tipText}>• Adicione suas próprias funcionalidades</Text>
          <Text style={styles.tipText}>• Mude as cores e estilos</Text>
          <Text style={styles.tipText}>• Substitua os cards por seu conteúdo</Text>
          <Text style={styles.tipText}>• Adicione navegação para outras telas</Text>
        </View>
      </View>

      {/* 🎨 SEÇÃO PARA CONTEÚDO CUSTOMIZADO */}
      {/* =================================== */}
      <View style={styles.customSection}>
        <Text style={styles.customTitle}>
          🎨 SUA ÁREA CUSTOMIZADA
        </Text>
        <View style={styles.customPlaceholder}>
          <Text style={styles.customPlaceholderText}>
            👆 Substitua esta área pelo seu conteúdo específico
          </Text>
          <Text style={styles.customPlaceholderSubtext}>
            Pode ser: lista de itens, gráficos, botões, formulários, etc.
          </Text>
        </View>
      </View>

      {/* Espaçamento final */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

// 🎨 ESTILOS DA TELA HOME
// =======================
// 👇 SEU AMIGO PODE PERSONALIZAR TODAS ESSAS CORES E TAMANHOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', // 👈 Cor de fundo - MUDE AQUI
  },
  
  // 👋 SEÇÃO DE BOAS-VINDAS
  welcomeSection: {
    backgroundColor: '#007AFF', // 👈 Cor do cabeçalho - MUDE AQUI
    padding: 24,
    paddingTop: 60, // Espaço para status bar
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  
  welcomeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  
  welcomeSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  
  // 🎨 HEADER CUSTOMIZÁVEL
  headerCustomizable: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f9ff', // 👈 Cor do placeholder da logo - MUDE AQUI
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#007AFF20',
  },
  
  logoText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    lineHeight: 14,
  },
  
  headerText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  
  // 📋 SEÇÃO DE CARDS
  cardsSection: {
    padding: 16,
  },
  
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  cardEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  
  // 💡 SEÇÃO DE DICAS
  tipsSection: {
    padding: 16,
  },
  
  tipBox: {
    backgroundColor: '#e8f5e8', // 👈 Cor de fundo das dicas - MUDE AQUI
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#22c55e', // 👈 Cor da borda das dicas - MUDE AQUI
  },
  
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#166534',
    marginBottom: 8,
  },
  
  tipText: {
    fontSize: 14,
    color: '#166534',
    lineHeight: 22,
    marginBottom: 4,
  },
  
  // 🎨 SEÇÃO CUSTOMIZADA
  customSection: {
    padding: 16,
  },
  
  customTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 16,
  },
  
  customPlaceholder: {
    backgroundColor: '#fff9e6', // 👈 Cor de fundo da área customizada - MUDE AQUI
    padding: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#fbbf24', // 👈 Cor da borda da área customizada - MUDE AQUI
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  
  customPlaceholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#92400e',
    textAlign: 'center',
    marginBottom: 8,
  },
  
  customPlaceholderSubtext: {
    fontSize: 14,
    color: '#92400e',
    textAlign: 'center',
    lineHeight: 20,
  },
  
  bottomSpacing: {
    height: 24,
  },
});