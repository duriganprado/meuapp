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
  ActivityIndicator,
} from 'react-native';
// 🎭 USANDO CONTEXTO MOCK PARA DESENVOLVIMENTO
import { useAuth } from '../contexts/AuthContextFirebase';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

  // 🚪 FUNÇÃO DE LOGOUT
  // ===================
  const handleLogout = () => {
    Alert.alert(
      'Confirmar Logout',
      'Tem certeza que deseja sair da sua conta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
              try {
              setIsLoggingOut(true);
              await logout();
              // Redirect to the landing page (entrance)
              router.replace('/');
            } catch (error: any) {
              console.error('❌ Erro no logout:', error.message);
              Alert.alert('Erro', 'Não foi possível fazer logout. Tente novamente.');
            } finally {
              setIsLoggingOut(false);
            }
          },
        },
      ]
    );
  };

  // 📝 FUNÇÃO PARA EDITAR PERFIL (EXEMPLO)
  // ======================================
  const handleEditProfile = () => {
    Alert.alert(
      '🚧 Em Desenvolvimento',
      'A funcionalidade de editar perfil será implementada em breve!\n\nSeu amigo pode desenvolver esta funcionalidade.',
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* 🎨 CABEÇALHO DO PERFIL */}
      {/* ====================== */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          {/* 
          📸 SEU AMIGO PODE ADICIONAR FOTO DO USUÁRIO AQUI:
          <Image 
            source={user?.photoURL ? { uri: user.photoURL } : require('@/assets/images/default-avatar.png')} 
            style={styles.avatar}
          />
          */}
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || '?'}
            </Text>
          </View>
        </View>
        
        <Text style={styles.userName}>
          {user?.displayName || 'Usuário'}
        </Text>
        <Text style={styles.userEmail}>
          {user?.email}
        </Text>
      </View>

      {/* 📊 INFORMAÇÕES DO PERFIL */}
      {/* ======================== */}
      <View style={styles.infoContainer}>
        <Text style={styles.sectionTitle}>📋 Informações da Conta</Text>
        
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nome:</Text>
            <Text style={styles.infoValue}>
              {user?.displayName || 'Não informado'}
            </Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue}>{user?.email}</Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Conta criada em:</Text>
            <Text style={styles.infoValue}>
              {/* 🎭 Mock: dados simulados */}
              {new Date().toLocaleDateString('pt-BR')}
            </Text>
          </View>
          
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Último acesso:</Text>
            <Text style={styles.infoValue}>
              {/* 🎭 Mock: dados simulados */}
              {new Date().toLocaleDateString('pt-BR')}
            </Text>
          </View>
        </View>
      </View>

      {/* ⚙️ AÇÕES DO PERFIL */}
      {/* ================== */}
      <View style={styles.actionsContainer}>
        <Text style={styles.sectionTitle}>⚙️ Ações</Text>
        
        {/* Botão Editar Perfil */}
        <TouchableOpacity style={styles.actionButton} onPress={handleEditProfile}>
          <Text style={styles.actionButtonText}>✏️ Editar Perfil</Text>
          <Text style={styles.actionArrow}>→</Text>
        </TouchableOpacity>
        
        {/* Botão Logout */}
        <TouchableOpacity 
          style={[styles.actionButton, styles.logoutButton]} 
          onPress={handleLogout}
          disabled={isLoggingOut}
        >
          <Text style={[styles.actionButtonText, styles.logoutButtonText]}>
            {isLoggingOut ? '⏳ Saindo...' : '🚪 Sair da Conta'}
          </Text>
          {!isLoggingOut && <Text style={styles.logoutArrow}>→</Text>}
        </TouchableOpacity>
      </View>

      {/* 💡 DICAS PARA EXPANSÃO */}
      {/* ====================== */}
      <View style={styles.tipsContainer}>
        <Text style={styles.sectionTitle}>💡 Ideias para Expansão</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipText}>
            • Adicionar upload de foto de perfil
          </Text>
          <Text style={styles.tipText}>
            • Implementar edição de dados pessoais
          </Text>
          <Text style={styles.tipText}>
            • Adicionar configurações de privacidade
          </Text>
          <Text style={styles.tipText}>
            • Criar histórico de atividades
          </Text>
          <Text style={styles.tipText}>
            • Implementar tema escuro/claro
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
    backgroundColor: '#007AFF', // 👈 Cor do cabeçalho
    padding: 24,
    paddingTop: 60, // Espaço para a status bar
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  // avatar: {
  //   width: 80,
  //   height: 80,
  //   borderRadius: 40,
  // },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  infoContainer: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    flex: 1,
  },
  infoValue: {
    fontSize: 16,
    color: '#6b7280',
    flex: 1,
    textAlign: 'right',
  },
  actionsContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  actionButton: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  actionArrow: {
    fontSize: 18,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#fee2e2', // 👈 Cor de fundo do botão de logout
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  logoutButtonText: {
    color: '#dc2626', // 👈 Cor do texto do logout
  },
  logoutArrow: {
    fontSize: 18,
    color: '#dc2626',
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