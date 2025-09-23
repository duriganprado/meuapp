/**
 * 🔍 VISUALIZADOR DE LOGS NO APP
 * ==============================
 * 
 * Componente que mostra os logs diretamente na tela do app
 * Útil para acompanhar o que está acontecendo em tempo real
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Share,
  Alert
} from 'react-native';
import { log } from '../utils/logger';

interface LogViewerProps {
  visible: boolean;
  onClose: () => void;
}

export default function LogViewer({ visible, onClose }: LogViewerProps) {
  const [logs, setLogs] = useState<any[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'INFO' | 'WARN' | 'ERROR' | 'DEBUG'>('ALL');

  useEffect(() => {
    if (visible) {
      // Atualizar logs quando o modal abrir
      const interval = setInterval(() => {
        setLogs(log.all());
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [visible]);

  const filteredLogs = logs.filter(logEntry => {
    if (filter === 'ALL') return true;
    return logEntry.level === filter;
  });

  const exportLogs = async () => {
    try {
      const logsText = log.export();
      await Share.share({
        message: logsText,
        title: 'App Logs'
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível exportar os logs');
    }
  };

  const clearLogs = () => {
    Alert.alert(
      'Limpar Logs',
      'Tem certeza que deseja limpar todos os logs?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Limpar', style: 'destructive', onPress: () => log.clear() }
      ]
    );
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR': return '#ff4444';
      case 'WARN': return '#ffaa00';
      case 'INFO': return '#44aaff';
      case 'DEBUG': return '#888888';
      default: return '#666666';
    }
  };

  const getLevelEmoji = (level: string) => {
    switch (level) {
      case 'ERROR': return '❌';
      case 'WARN': return '⚠️';
      case 'INFO': return '📝';
      case 'DEBUG': return '🔍';
      default: return '📄';
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>📋 Logs do App</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* Filtros */}
        <View style={styles.filters}>
          {['ALL', 'INFO', 'WARN', 'ERROR', 'DEBUG'].map(level => (
            <TouchableOpacity
              key={level}
              style={[
                styles.filterButton,
                filter === level && styles.filterButtonActive
              ]}
              onPress={() => setFilter(level as any)}
            >
              <Text style={[
                styles.filterText,
                filter === level && styles.filterTextActive
              ]}>
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Ações */}
        <View style={styles.actions}>
          <TouchableOpacity onPress={exportLogs} style={styles.actionButton}>
            <Text style={styles.actionText}>📤 Exportar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={clearLogs} style={styles.actionButton}>
            <Text style={styles.actionText}>🗑️ Limpar</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de Logs */}
        <ScrollView style={styles.logsList} showsVerticalScrollIndicator={false}>
          {filteredLogs.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>Nenhum log encontrado</Text>
            </View>
          ) : (
            filteredLogs.slice(-100).reverse().map((logEntry, index) => (
              <View key={index} style={styles.logItem}>
                <View style={styles.logHeader}>
                  <Text style={styles.logTime}>{logEntry.timestamp}</Text>
                  <View style={[
                    styles.logLevel,
                    { backgroundColor: getLevelColor(logEntry.level) }
                  ]}>
                    <Text style={styles.logLevelText}>
                      {getLevelEmoji(logEntry.level)} {logEntry.level}
                    </Text>
                  </View>
                </View>
                <Text style={styles.logCategory}>{logEntry.category}</Text>
                <Text style={styles.logMessage}>{logEntry.message}</Text>
                {logEntry.data && (
                  <Text style={styles.logData}>
                    Data: {JSON.stringify(logEntry.data, null, 2)}
                  </Text>
                )}
              </View>
            ))
          )}
        </ScrollView>

        {/* Footer com estatísticas */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Total: {logs.length} logs | Filtrados: {filteredLogs.length}
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 18,
    color: '#666666',
  },
  filters: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#007AFF',
  },
  filterText: {
    fontSize: 12,
    color: '#666666',
  },
  filterTextActive: {
    color: '#ffffff',
  },
  actions: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  actionText: {
    fontSize: 14,
    color: '#333333',
  },
  logsList: {
    flex: 1,
    padding: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999999',
  },
  logItem: {
    backgroundColor: '#ffffff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  logTime: {
    fontSize: 12,
    color: '#666666',
    fontFamily: 'monospace',
  },
  logLevel: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  logLevelText: {
    fontSize: 10,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  logCategory: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 2,
  },
  logMessage: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 4,
  },
  logData: {
    fontSize: 12,
    color: '#777777',
    fontFamily: 'monospace',
    backgroundColor: '#f8f8f8',
    padding: 8,
    borderRadius: 4,
  },
  footer: {
    padding: 12,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  footerText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
});