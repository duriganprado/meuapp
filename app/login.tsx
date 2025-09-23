// 🔑 TELA DE LOGIN
// ========================================
// Esta é a tela onde o usuário faz login no app
// Contém campos para email e senha, validação e integração com Firebase
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// 1. Personalize as cores e estilos na seção de StyleSheet
// 2. Troque o texto "Bem-vindo de volta!" por sua mensagem
// 3. Adicione sua logo onde está marcado
// 4. Modifique as mensagens de erro se desejar

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
// � Usar o provider Firebase (ou o placeholder defensivo) em runtime
import { useAuth } from '../contexts/AuthContextFirebase';

export default function LoginScreen() {
  
  // 📊 ESTADOS DO COMPONENTE
  // ========================
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { signIn } = useAuth();
  const router = useRouter();

  // ✅ VALIDAÇÃO DOS CAMPOS
  // =======================
  const validateFields = () => {
    if (!email) {
      Alert.alert('Erro', 'Por favor, digite seu email');
      return false;
    }
    if (!password) {
      Alert.alert('Erro', 'Por favor, digite sua senha');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Erro', 'A senha deve ter pelo menos 6 caracteres');
      return false;
    }
    return true;
  };

  // 🔐 FUNÇÃO DE LOGIN
  // ==================
  const handleLogin = async () => {
    if (!validateFields()) return;

    try {
      setIsLoading(true);
  await signIn(email, password);
      
      // Navegação será tratada automaticamente pelo AuthGuard
    } catch (error: any) {
      console.error('❌ Erro no login:', error.message);
      Alert.alert('Erro no Login', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 📝 NAVEGAR PARA CADASTRO
  // ========================
  const goToSignUp = () => {
    router.push('/signup');
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          
          {/* 🎨 ÁREA DO LOGO E TÍTULO */}
          {/* ======================== */}
          <View style={styles.headerContainer}>
            {/* 
            📸 SEU AMIGO PODE ADICIONAR UMA LOGO AQUI:
            <Image 
              source={require('@/assets/images/logo.png')} 
              style={styles.logo}
            />
            */}
            <Text style={styles.title}>Bem-vindo de volta!</Text>
            <Text style={styles.subtitle}>
              Entre com sua conta para continuar
            </Text>
          </View>

          {/* 📝 FORMULÁRIO DE LOGIN */}
          {/* ====================== */}
          <View style={styles.formContainer}>
            
            {/* Campo Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                placeholderTextColor="#999"
              />
            </View>

            {/* Campo Senha */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Senha</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholderTextColor="#999"
              />
            </View>

            {/* Botão de Login */}
            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.disabledButton]}
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loginButtonText}>Entrar</Text>
              )}
            </TouchableOpacity>

            {/* Link para Cadastro */}
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Não tem uma conta? </Text>
              <TouchableOpacity onPress={goToSignUp}>
                <Text style={styles.signupLink}>Cadastre-se</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  scrollContainer: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  // logo: {
  //   width: 80,
  //   height: 80,
  //   marginBottom: 24,
  // },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a', // 👈 Cor do título
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280', // 👈 Cor do subtítulo
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151', // 👈 Cor dos labels
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb', // 👈 Cor da borda dos inputs
    color: '#1a1a1a',
  },
  loginButton: {
    backgroundColor: '#007AFF', // 👈 Cor do botão principal
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 24,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  signupText: {
    fontSize: 16,
    color: '#6b7280',
  },
  signupLink: {
    fontSize: 16,
    color: '#007AFF', // 👈 Cor do link
    fontWeight: '600',
  },
});