/**
 * Configuração para suprimir warnings de desenvolvimento desnecessários
 * 
 * Este arquivo configura o ambiente para reduzir ruído de warnings
 * que são conhecidos e não afetam a funcionalidade da aplicação
 */

// Configurar warnings do React Native Web para desenvolvimento
if (__DEV__) {
  // Suprimir warnings específicos que são conhecidos e não problemáticos
  const originalWarn = console.warn;
  console.warn = (...args: any[]) => {
    // Suprimir warnings específicos de shadow deprecation
    const message = args[0];
    if (typeof message === 'string') {
      // Warnings que podemos ignorar em desenvolvimento
      const ignoredWarnings = [
        '"shadow*" style props are deprecated',
        '"textShadow*" style props are deprecated',
      ];
      
      const shouldIgnore = ignoredWarnings.some(warning => 
        message.includes(warning)
      );
      
      if (shouldIgnore) {
        return; // Não mostrar este warning
      }
    }
    
    // Mostrar todos os outros warnings normalmente
    originalWarn.apply(console, args);
  };
}

export default {};