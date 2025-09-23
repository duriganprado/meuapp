// 📝 TELA DE CADASTRO
// ========================================
// Esta é a tela onde novos usuários criam suas contas
// Contém campos para nome, email e senha, com validação completa
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// 1. Personalize as cores e estilos na seção de StyleSheet
// 2. Troque o texto "Criar Conta" por sua mensagem
// 3. Adicione sua logo onde está marcado
// 4. Modifique as validações conforme sua necessidade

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

export default function SignUpScreen() {
  // 📊 ESTADOS DO COMPONENTE
  // ========================
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { signUp } = useAuth();
  const router = useRouter();

  // ✅ VALIDAÇÃO COMPLETA DOS CAMPOS
  // ================================
  const validateFields = () => {
    if (!name.trim()) {
      Alert.alert('Erro', 'Por favor, digite seu nome');
      return false;
    }
    if (name.trim().length < 2) {
      Alert.alert('Erro', 'O nome deve ter pelo menos 2 caracteres');
      return false;
    }
    if (!email) {
      Alert.alert('Erro', 'Por favor, digite seu email');
      return false;
    }
    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert('Erro', 'Por favor, digite um email válido');
      return false;
    }
    if (!password) {
      Alert.alert('Erro', 'Por favor, digite uma senha');
      return false;
    }
    if (password.length < 6) {
      Alert.alert('Erro', 'A senha deve ter pelo menos 6 caracteres');
      return false;
    }
    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem');
      return false;
    }
    return true;
  };

  // 📝 FUNÇÃO DE CADASTRO
  // =====================
  const handleSignUp = async () => {
    if (!validateFields()) return;

    try {
  setIsLoading(true);
  await signUp(email, password, name.trim());

      // Redirect automatically to the login screen so the user can sign in
      // with the credentials they just created.
      router.push('/login');
    } catch (error: any) {
      console.error('❌ Erro no cadastro:', error.message);
      Alert.alert('Erro no Cadastro', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // 🔙 VOLTAR PARA LOGIN
  // ====================
  const goToLogin = () => {
    router.push('/login');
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
            <Text style={styles.title}>Criar Conta</Text>
            <Text style={styles.subtitle}>
              Preencha os dados para criar sua conta
            </Text>
          </View>

          {/* 📝 FORMULÁRIO DE CADASTRO */}
          {/* ========================= */}
          <View style={styles.formContainer}>
            
            {/* Campo Nome */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nome Completo</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu nome completo"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                placeholderTextColor="#999"
              />
            </View>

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
                placeholder="Digite uma senha (mín. 6 caracteres)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholderTextColor="#999"
              />
            </View>

            {/* Campo Confirmar Senha */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Confirmar Senha</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite a senha novamente"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                placeholderTextColor="#999"
              />
            </View>

            {/* Botão de Cadastro */}
            <TouchableOpacity
              style={[styles.signUpButton, isLoading && styles.disabledButton]}
              onPress={handleSignUp}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.signUpButtonText}>Criar Conta</Text>
              )}
            </TouchableOpacity>

            {/* Link para Login */}
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Já tem uma conta? </Text>
              <TouchableOpacity onPress={goToLogin}>
                <Text style={styles.loginLink}>Fazer Login</Text>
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
    marginBottom: 32,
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
    marginBottom: 16,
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
  signUpButton: {
    backgroundColor: '#22c55e', // 👈 Cor do botão de cadastro (verde)
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 24,
  },
  disabledButton: {
    opacity: 0.6,
  },
  signUpButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 16,
    color: '#6b7280',
  },
  loginLink: {
    fontSize: 16,
    color: '#007AFF', // 👈 Cor do link
    fontWeight: '600',
  },
});