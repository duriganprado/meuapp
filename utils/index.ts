// 🛠️ FUNÇÕES UTILITÁRIAS ESSENCIAIS
// =================================

// 📅 UTILITÁRIOS DE DATA
export const formatDateBR = (date: Date): string => {
  return date.toLocaleDateString('pt-BR');
};

export const formatDateTime = (date: Date): string => {
  return date.toLocaleString('pt-BR');
};

// ✅ UTILITÁRIOS DE VALIDAÇÃO
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isStrongPassword = (password: string): boolean => {
  return password.length >= 6;
};

// 📱 UTILITÁRIOS DE FORMATAÇÃO
export const capitalizeFirst = (text: string): string => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};