// 🏠 TELA PRINCIPAL (HOME)
// ========================================
// Esta é a primeira tela que o usuário vê após fazer login
// Aqui você pode colocar o conteúdo principal do seu app
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// 1. Personalize a mensagem de boas-vindas
// 2. Adicione cards com funcionalidades do seu app
// 3. Troque as cores no StyleSheet
// 4. Adicione sua logo onde está marcado

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContextFirebase';

export default function HomeScreen() {
  const { user } = useAuth();

  // 🎯 FUNÇÕES DE EXEMPLO
  // =====================
  // SEU AMIGO PODE SUBSTITUIR ESSAS FUNÇÕES PELAS FUNCIONALIDADES REAIS DO APP
  
  const handleFeature1 = () => {
    Alert.alert('Funcionalidade 1', 'Aqui você pode implementar uma funcionalidade específica do seu app!');
  };

  const handleFeature2 = () => {
    Alert.alert('Funcionalidade 2', 'Esta é outra funcionalidade que seu amigo pode personalizar!');
  };

  const handleFeature3 = () => {
    Alert.alert('Funcionalidade 3', 'Mais uma funcionalidade para ser desenvolvida!');
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* 🎨 CABEÇALHO DE BOAS-VINDAS */}
      {/* =========================== */}
      <View style={styles.header}>
        {/* 
        📸 SEU AMIGO PODE ADICIONAR UMA LOGO AQUI:
        <Image 
          source={require('@/assets/images/logo.png')} 
          style={styles.logo}
        />
        */}
        <Text style={styles.welcomeText}>
          Olá, {user?.displayName || 'Usuário'}! 👋
        </Text>
        <Text style={styles.subwelcomeText}>
          Bem-vindo ao seu app personalizado
        </Text>
      </View>
      {/* 📊 SEÇÃO DE ESTATÍSTICAS */}
      {/* ======================== */}
      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>📊 Estatísticas</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>42</Text>
            <Text style={styles.statLabel}>Total de Itens</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>7</Text>
            <Text style={styles.statLabel}>Esta Semana</Text>
          </View>
        </View>
      </View>

      {/* 🚀 FUNCIONALIDADES PRINCIPAIS */}
      {/* ============================= */}
      <View style={styles.featuresContainer}>
        <Text style={styles.sectionTitle}>🚀 Funcionalidades</Text>
        
        {/* Card 1 */}
        <TouchableOpacity style={styles.featureCard} onPress={handleFeature1}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>📱</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Funcionalidade 1</Text>
            <Text style={styles.featureDescription}>
              Descrição da primeira funcionalidade que seu amigo vai implementar
            </Text>
          </View>
          <Text style={styles.featureArrow}>→</Text>
        </TouchableOpacity>

        {/* Card 2 */}
        <TouchableOpacity style={styles.featureCard} onPress={handleFeature2}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>⚡</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Funcionalidade 2</Text>
            <Text style={styles.featureDescription}>
              Aqui vai a descrição da segunda funcionalidade
            </Text>
          </View>
          <Text style={styles.featureArrow}>→</Text>
        </TouchableOpacity>

        {/* Card 3 */}
        <TouchableOpacity style={styles.featureCard} onPress={handleFeature3}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>🎯</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Funcionalidade 3</Text>
            <Text style={styles.featureDescription}>
              Mais uma funcionalidade para ser personalizada
            </Text>
          </View>
          <Text style={styles.featureArrow}>→</Text>
        </TouchableOpacity>
      </View>

      {/* 💡 DICAS PARA PERSONALIZAÇÃO */}
      {/* ============================ */}
      <View style={styles.tipsContainer}>
        <Text style={styles.sectionTitle}>💡 Dicas de Personalização</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipText}>
            • Troque os emojis dos cards pelas suas próprias imagens
          </Text>
          <Text style={styles.tipText}>
            • Modifique as cores no arquivo de estilos
          </Text>
          <Text style={styles.tipText}>
            • Substitua as funções de exemplo pelas suas funcionalidades
          </Text>
          <Text style={styles.tipText}>
            • Adicione mais cards conforme necessário
          </Text>
        </View>
      </View>

      {/* Espaçamento final */}
      <View style={styles.bottomSpacing} />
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
    padding: 24,
    paddingTop: 60, // Espaço para a status bar
    backgroundColor: '#007AFF', // 👈 Cor do cabeçalho
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  // logo: {
  //   width: 60,
  //   height: 60,
  //   alignSelf: 'center',
  //   marginBottom: 16,
  // },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subwelcomeText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.9,
  },
  statsContainer: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF', // 👈 Cor dos números
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  featuresContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  featureCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f9ff', // 👈 Cor de fundo dos ícones
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureEmoji: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  featureArrow: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  tipsContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  tipCard: {
    backgroundColor: '#e8f5e8', // 👈 Cor de fundo das dicas
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#22c55e', // 👈 Cor da borda das dicas
  },
  tipText: {
    fontSize: 14,
    color: '#166534', // 👈 Cor do texto das dicas
    lineHeight: 22,
    marginBottom: 8,
  },
  bottomSpacing: {
    height: 24,
  },
});
