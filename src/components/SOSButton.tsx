/**
 * SOSButton - Le composant principal de PanicBuddy
 * Gros bouton rouge pour déclencher une demande d'aide
 */

import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  View,
  Platform,
} from 'react-native';
import { Colors, Spacing, Typography, BorderRadius } from '../constants';

interface SOSButtonProps {
  onPress: () => void;
  disabled?: boolean;
}

export const SOSButton: React.FC<SOSButtonProps> = ({ onPress, disabled = false }) => {
  const [scaleAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={0.9}
        style={[
          styles.button,
          disabled && styles.buttonDisabled,
        ]}
      >
        <View style={styles.pulseOuter} />
        <View style={styles.pulseMiddle} />

        <View style={styles.content}>
          <Text style={styles.emoji}>🆘</Text>
          <Text style={styles.mainText}>J'AI BESOIN D'AIDE</Text>
          <Text style={styles.subText}>Appuie ici</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const BUTTON_SIZE = 280;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: Colors.sos.main,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: Colors.sos.dark,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  buttonDisabled: {
    backgroundColor: Colors.gray[400],
    opacity: 0.6,
  },
  pulseOuter: {
    position: 'absolute',
    width: BUTTON_SIZE + 40,
    height: BUTTON_SIZE + 40,
    borderRadius: (BUTTON_SIZE + 40) / 2,
    backgroundColor: Colors.sos.light,
    opacity: 0.2,
  },
  pulseMiddle: {
    position: 'absolute',
    width: BUTTON_SIZE + 20,
    height: BUTTON_SIZE + 20,
    borderRadius: (BUTTON_SIZE + 20) / 2,
    backgroundColor: Colors.sos.light,
    opacity: 0.3,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: Spacing.md,
  },
  mainText: {
    fontSize: Typography.fontSize.xxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.sos.contrast,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  subText: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.regular,
    color: Colors.sos.contrast,
    opacity: 0.9,
  },
});

export default SOSButton;
