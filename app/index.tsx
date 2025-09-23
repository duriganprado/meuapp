// 🏠 TELA INICIAL DO APP (LANDING PAGE)
// ========================================
// Esta é a primeira tela que aparece quando o usuário abre o app
// É onde você apresenta seu app e direciona para login/cadastro
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// 1. Esta tela é mostrada ANTES do login
// 2. Aqui você apresenta seu app (nome, logo, descrição)
// 3. Tem botões para ir ao Login ou Cadastro
// 4. Personalize completamente o visual e textos

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
// 🎭 USANDO CONTEXTO MOCK PARA DESENVOLVIMENTO
import { useAuth } from '../contexts/AuthContextFirebase';

export default function LandingScreen() {
  const router = useRouter();
  const { user, loading, suppressAutoRedirect } = useAuth();

  useEffect(() => {
    // Se usuário está logado e não estamos suprimindo redirects, redirecionar para app principal
    if (user && !loading && !(suppressAutoRedirect as boolean)) {
      router.replace('/(tabs)');
    }
  }, [user, loading, suppressAutoRedirect]);

  // �🚀 NAVEGAÇÃO PARA LOGIN
  // =======================
  const goToLogin = () => {
    router.push('/login');
  };

  // 📝 NAVEGAÇÃO PARA CADASTRO
  // ==========================
  const goToSignUp = () => {
    router.push('/signup');
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* 🎨 SEÇÃO DO LOGO E TÍTULO PRINCIPAL */}
      {/* =================================== */}
      <View style={styles.headerSection}>
        
        {/* 📸 LOGO DO SEU APP */}
        <View style={styles.logoContainer}>
          {/* 
          👇 SEU AMIGO DEVE SUBSTITUIR ISTO PELA LOGO REAL:
          <Image 
            source={require('@/assets/images/sua-logo.png')} 
            style={styles.logo}
          />
          */}
          <View style={styles.logoPlaceholder}>
            <Text style={styles.logoText}>SUA LOGO</Text>
            <Text style={styles.logoText}>AQUI</Text>
          </View>
        </View>

        {/* 🏷️ NOME DO SEU APP */}
        <Text style={styles.appName}>
          {/* 👇 SEU AMIGO DEVE TROCAR ESTE NOME */}
          SEU APP INCRÍVEL
        </Text>

        {/* 📄 DESCRIÇÃO DO SEU APP */}
        <Text style={styles.appDescription}>
          {/* 👇 SEU AMIGO DEVE ESCREVER A DESCRIÇÃO DO APP DELE */}
          Aqui vai uma descrição incrível do que seu app faz.
          Explique de forma simples e atrativa para seus usuários!
        </Text>
      </View>

      {/* 🌟 SEÇÃO DE RECURSOS/BENEFÍCIOS */}
      {/* ================================ */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>
          ✨ Por que usar nosso app?
        </Text>

        {/* Recurso 1 */}
        <View style={styles.featureItem}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>🚀</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              {/* 👇 SEU AMIGO PERSONALIZA AQUI */}
              Recurso Incrível #1
            </Text>
            <Text style={styles.featureDescription}>
              Descrição do primeiro recurso do seu app
            </Text>
          </View>
        </View>

        {/* Recurso 2 */}
        <View style={styles.featureItem}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>⚡</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              Recurso Incrível #2
            </Text>
            <Text style={styles.featureDescription}>
              Descrição do segundo recurso do seu app
            </Text>
          </View>
        </View>

        {/* Recurso 3 */}
        <View style={styles.featureItem}>
          <View style={styles.featureIcon}>
            <Text style={styles.featureEmoji}>🎯</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>
              Recurso Incrível #3
            </Text>
            <Text style={styles.featureDescription}>
              Descrição do terceiro recurso do seu app
            </Text>
          </View>
        </View>
      </View>

      {/* 🔐 SEÇÃO DE BOTÕES DE AÇÃO */}
      {/* =========================== */}
      <View style={styles.actionsSection}>
        
        {/* Botão Principal - LOGIN */}
        <TouchableOpacity style={styles.loginButton} onPress={goToLogin}>
          <Text style={styles.loginButtonText}>
            🔑 Fazer Login
          </Text>
        </TouchableOpacity>

        {/* Botão Secundário - CADASTRO */}
        <TouchableOpacity style={styles.signupButton} onPress={goToSignUp}>
          <Text style={styles.signupButtonText}>
            📝 Criar Conta Grátis
          </Text>
        </TouchableOpacity>

        {/* Texto adicional */}
        <Text style={styles.footerText}>
          É rápido, fácil e gratuito! 🎉
        </Text>
      </View>

      {/* 💡 SEÇÃO DE DICAS PARA SEU AMIGO */}
      {/* ================================= */}
      <View style={styles.tipsSection}>
        <View style={styles.tipBox}>
          <Text style={styles.tipTitle}>💡 Dicas para personalizar:</Text>
          <Text style={styles.tipText}>• Substitua "SEU APP INCRÍVEL" pelo nome real</Text>
          <Text style={styles.tipText}>• Adicione sua logo no lugar do placeholder</Text>
          <Text style={styles.tipText}>• Mude as cores no StyleSheet abaixo</Text>
          <Text style={styles.tipText}>• Personalize os recursos/benefícios</Text>
          <Text style={styles.tipText}>• Troque os emojis por ícones reais</Text>
        </View>
      </View>

      {/* Espaçamento final */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

// 🎨 ESTILOS DA TELA INICIAL
// ==========================
// 👇 SEU AMIGO PODE PERSONALIZAR TODAS ESSAS CORES E TAMANHOS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa', // 👈 Cor de fundo principal - MUDE AQUI
  },
  
  // 📸 SEÇÃO DO CABEÇALHO (LOGO + TÍTULO)
  headerSection: {
    alignItems: 'center',
    paddingTop: 80, // Espaço para status bar
    paddingHorizontal: 24,
    paddingBottom: 40,
    backgroundColor: '#007AFF', // 👈 Cor do cabeçalho - MUDE AQUI
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  
  logoContainer: {
    marginBottom: 24,
  },
  
  logoPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff50',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  
  // logo: {
  //   width: 120,
  //   height: 120,
  //   borderRadius: 60,
  // },
  
  logoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    lineHeight: 18,
  },
  
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  
  appDescription: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.95,
    paddingHorizontal: 20,
  },
  
  // 🌟 SEÇÃO DE RECURSOS
  featuresSection: {
    padding: 24,
  },
  
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 24,
  },
  
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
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
  
  featureIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#f0f9ff', // 👈 Cor de fundo dos ícones - MUDE AQUI
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  
  featureEmoji: {
    fontSize: 28,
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
  
  // 🔐 SEÇÃO DE BOTÕES
  actionsSection: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  
  loginButton: {
    backgroundColor: '#007AFF', // 👈 Cor do botão de login - MUDE AQUI
    paddingVertical: 18,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  signupButton: {
    backgroundColor: '#fff',
    paddingVertical: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#007AFF',
    marginBottom: 16,
  },
  
  signupButtonText: {
    color: '#007AFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  footerText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
  
  // 💡 SEÇÃO DE DICAS
  tipsSection: {
    paddingHorizontal: 24,
    paddingBottom: 24,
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
    marginBottom: 12,
  },
  
  tipText: {
    fontSize: 14,
    color: '#166534',
    lineHeight: 22,
    marginBottom: 4,
  },
  
  bottomSpacing: {
    height: 40,
  },
});