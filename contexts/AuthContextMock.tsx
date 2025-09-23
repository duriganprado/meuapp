// 🔐 CONTEXTO DE AUTENTICAÇÃO PARA DESENVOLVIMENTO
// ===============================================
// Este é um contexto mock que simula Firebase sem precisar de credenciais reais
// Perfeito para desenvolvimento e testes
//
// 📝 INSTRUÇÕES PARA SEU AMIGO:
// - Use este arquivo durante desenvolvimento
// - Quando configurar Firebase real, substitua pelo AuthContext original

import React, { createContext, useContext, useEffect, useState } from 'react';
import { log } from '../utils/logger';

// 📋 TIPOS DE DADOS
// ================
export interface MockUser {
  uid: string;
  email: string;
  displayName: string;
  emailVerified: boolean;
}

export interface AuthContextData {
  user: MockUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

// 🏗️ CONTEXTO
// ===========
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

// 🎯 PROVIDER DE AUTENTICAÇÃO MOCK
// ================================
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  // Simular carregamento inicial
  useEffect(() => {
    setIsMounted(true);
    log.info('AUTH', 'Iniciando contexto de autenticação mock');
    log.debug('AUTH', 'Estado inicial', { user: user?.email || null, loading });
    
    const timer = setTimeout(() => {
      log.info('AUTH', 'Finalizando carregamento inicial');
      setLoading(false);
      log.info('AUTH', 'Sistema de autenticação mock carregado');
    }, 1000);

    return () => {
      log.debug('AUTH', 'Limpando timer do useEffect');
      clearTimeout(timer);
      setIsMounted(false);
    };
  }, []);

  // Log sempre que o estado mudar
  useEffect(() => {
    log.debug('AUTH', 'Estado mudou', { 
      user: user ? user.email : null, 
      loading 
    });
  }, [user, loading]);

  // 🔑 FUNÇÃO DE LOGIN SIMULADA
  // ===========================
  const signIn = async (email: string, password: string) => {
    try {
      if (isMounted) setLoading(true);
      log.info('AUTH', 'Iniciando login', { email });
      
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simular validação simples
      if (!email || !password) {
        throw new Error('Email e senha são obrigatórios');
      }
      
      if (password.length < 6) {
        throw new Error('Senha deve ter pelo menos 6 caracteres');
      }
      
      // Criar usuário mock
      const mockUser: MockUser = {
        uid: `mock-user-${Date.now()}`,
        email: email,
        displayName: email.split('@')[0],
        emailVerified: true
      };
      
      if (isMounted) setUser(mockUser);
      log.info('AUTH', 'Login realizado com sucesso', { email });
      
    } catch (error) {
      log.error('AUTH', 'Erro no login', { email, error: (error as Error).message });
      throw error;
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  // 📝 FUNÇÃO DE CADASTRO SIMULADA
  // ==============================
  const signUp = async (email: string, password: string, name?: string) => {
    try {
      if (isMounted) setLoading(true);
      log.info('AUTH', 'Iniciando cadastro', { email, name });
      
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simular validação
      if (!email || !password) {
        throw new Error('Email e senha são obrigatórios');
      }
      
      if (password.length < 6) {
        throw new Error('Senha deve ter pelo menos 6 caracteres');
      }
      
      // Simular verificação de email duplicado
      if (email === 'admin@test.com') {
        throw new Error('Este email já está em uso');
      }
      
      // Criar usuário mock
      const mockUser: MockUser = {
        uid: `mock-user-${Date.now()}`,
        email: email,
        displayName: name || email.split('@')[0],
        emailVerified: false
      };
      
      if (isMounted) setUser(mockUser);
      log.info('AUTH', 'Cadastro realizado com sucesso', { email, name });
      
    } catch (error) {
      log.error('AUTH', 'Erro no cadastro', { email, error: (error as Error).message });
      throw error;
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  // 🚪 FUNÇÃO DE LOGOUT SIMULADA
  // ============================
  const logout = async () => {
    try {
      if (isMounted) setLoading(true);
      log.info('AUTH', 'Iniciando logout');
      
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (isMounted) setUser(null);
      log.info('AUTH', 'Logout realizado com sucesso');
      
    } catch (error) {
      log.error('AUTH', 'Erro no logout', { error: (error as Error).message });
      throw error;
    } finally {
      if (isMounted) setLoading(false);
    }
  };

  // 📤 VALOR DO CONTEXTO
  // ====================
  const value: AuthContextData = {
    user,
    loading,
    signIn,
    signUp,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// 🪝 HOOK PARA USAR O CONTEXTO
// ============================
export function useAuth(): AuthContextData {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  
  return context;
}

// 📤 EXPORTAÇÃO PADRÃO
// ====================
export default AuthProvider;