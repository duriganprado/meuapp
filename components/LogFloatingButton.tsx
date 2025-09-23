/**
 * 🔍 BOTÃO FLUTUANTE PARA LOGS
 * ============================
 * 
 * Botão que fica sempre visível para abrir o visualizador de logs
 * Só aparece em modo de desenvolvimento
 */

import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  Platform
} from 'react-native';
import LogViewer from './LogViewer';

export default function LogFloatingButton() {
  const [showLogs, setShowLogs] = useState(false);
  const [scale] = useState(new Animated.Value(1));

  // Só mostrar em desenvolvimento
  if (!__DEV__) {
    return null;
  }

  const handlePress = () => {
    // Animação de toque
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    setShowLogs(true);
  };

  return (
    <>
      <Animated.View style={[styles.floatingButton, { transform: [{ scale }] }]}>
        <TouchableOpacity
          onPress={handlePress}
          style={styles.button}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>📋</Text>
          <Text style={styles.buttonLabel}>LOGS</Text>
        </TouchableOpacity>
      </Animated.View>

      <LogViewer
        visible={showLogs}
        onClose={() => setShowLogs(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 100 : 80,
    right: 20,
    zIndex: 9999,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  buttonText: {
    fontSize: 20,
    lineHeight: 22,
  },
  buttonLabel: {
    fontSize: 8,
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: -2,
  },
});