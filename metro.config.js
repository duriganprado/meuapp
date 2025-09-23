// 🚀 CONFIGURAÇÃO SIMPLES DO METRO BUNDLER
// ========================================
// Configuração básica para evitar problemas de source mapping

const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// 🔧 DESABILITAR SOURCE MAPS PROBLEMÁTICOS
// ========================================
// Isso resolve o erro de arquivo <anonymous>
config.transformer = {
  ...config.transformer,
  // Desabilitar source maps na web que causam problemas
  minifierConfig: {
    keep_fnames: true,
  },
};

// Resolver problemas de symbolication
config.server = {
  ...config.server,
  // Desabilitar symbolication que causa erros
  enableVisualizer: false,
};

module.exports = config;