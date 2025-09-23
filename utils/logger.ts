/**
 * 🚀 SISTEMA DE LOGGING ORGANIZADO
 * ================================
 * 
 * Este sistema cria logs organizados e fáceis de acompanhar
 * Salva logs em arquivo e também mostra no console de forma limpa
 */

interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  category: string;
  message: string;
  data?: any;
}

class Logger {
  private logs: LogEntry[] = [];
  private maxLogs = 1000; // Máximo de logs em memória

  private formatTimestamp(): string {
    return new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZone: 'America/Sao_Paulo'
    });
  }

  private addLog(level: LogEntry['level'], category: string, message: string, data?: any) {
    const logEntry: LogEntry = {
      timestamp: this.formatTimestamp(),
      level,
      category,
      message,
      data
    };

    // Adicionar ao array de logs
    this.logs.push(logEntry);

    // Manter apenas os logs mais recentes
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }

    // Mostrar no console com formatação limpa
    this.displayLog(logEntry);
  }

  private displayLog(entry: LogEntry) {
    const emoji = {
      INFO: '📝',
      WARN: '⚠️',
      ERROR: '❌',
      DEBUG: '🔍'
    }[entry.level];

    const prefix = `${emoji} [${entry.timestamp}] ${entry.category}:`;
    
    try {
      if (entry.data) {
        console.log(prefix, entry.message, entry.data);
      } else {
        console.log(prefix, entry.message);
      }
    } catch (error) {
      // Fallback caso console.log falhe
      if (__DEV__) {
        console.info(prefix, entry.message);
      }
    }
  }

  // Métodos públicos para logging
  info(category: string, message: string, data?: any) {
    this.addLog('INFO', category, message, data);
  }

  warn(category: string, message: string, data?: any) {
    this.addLog('WARN', category, message, data);
  }

  error(category: string, message: string, data?: any) {
    this.addLog('ERROR', category, message, data);
  }

  debug(category: string, message: string, data?: any) {
    if (__DEV__) {
      this.addLog('DEBUG', category, message, data);
    }
  }

  // Obter todos os logs
  getAllLogs(): LogEntry[] {
    return [...this.logs];
  }

  // Obter logs por categoria
  getLogsByCategory(category: string): LogEntry[] {
    return this.logs.filter(log => log.category === category);
  }

  // Obter logs por nível
  getLogsByLevel(level: LogEntry['level']): LogEntry[] {
    return this.logs.filter(log => log.level === level);
  }

  // Limpar logs
  clearLogs() {
    this.logs = [];
    console.clear();
    this.info('SYSTEM', 'Logs limpos');
  }

  // Exportar logs como texto para análise
  exportLogsAsText(): string {
    return this.logs.map(log => {
      const dataStr = log.data ? ` | Data: ${JSON.stringify(log.data)}` : '';
      return `[${log.timestamp}] ${log.level} - ${log.category}: ${log.message}${dataStr}`;
    }).join('\n');
  }

  // Salvar logs em um estado global para debug
  getDebugInfo() {
    return {
      totalLogs: this.logs.length,
      recentLogs: this.logs.slice(-10),
      categories: [...new Set(this.logs.map(log => log.category))],
      errors: this.logs.filter(log => log.level === 'ERROR'),
      warnings: this.logs.filter(log => log.level === 'WARN')
    };
  }
}

// Instância global do logger
const logger = new Logger();

// Exportar métodos para uso fácil
export const log = {
  info: (category: string, message: string, data?: any) => logger.info(category, message, data),
  warn: (category: string, message: string, data?: any) => logger.warn(category, message, data),
  error: (category: string, message: string, data?: any) => logger.error(category, message, data),
  debug: (category: string, message: string, data?: any) => logger.debug(category, message, data),
  
  // Métodos utilitários
  clear: () => logger.clearLogs(),
  export: () => logger.exportLogsAsText(),
  debug_info: () => logger.getDebugInfo(),
  all: () => logger.getAllLogs()
};

// Exportar também o logger completo
export default logger;

// 🎯 EXEMPLOS DE USO:
// ===================
// log.info('AUTH', 'Usuário fez login', { email: 'user@test.com' });
// log.error('API', 'Falha na requisição', { status: 404 });
// log.debug('NAVIGATION', 'Navegando para tela', { screen: 'home' });