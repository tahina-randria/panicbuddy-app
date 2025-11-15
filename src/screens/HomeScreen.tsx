/**
 * HomeScreen - Écran principal de PanicBuddy
 * Affiche le bouton SOS et l'état de l'utilisateur
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { SOSButton } from '../components/SOSButton';
import { Colors, Spacing, Typography } from '../constants';

export const HomeScreen: React.FC = () => {
  const handleSOSPress = () => {
    // TODO: Implémenter la logique de matching
    Alert.alert(
      'Recherche d\'un aidant...',
      'Nous cherchons quelqu\'un pour t\'aider. Respire calmement en attendant.',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'OK' },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Bonjour 👋</Text>
        <Text style={styles.subtitle}>Comment te sens-tu aujourd'hui ?</Text>
      </View>

      {/* Main Content - SOS Button */}
      <View style={styles.mainContent}>
        <SOSButton onPress={handleSOSPress} />

        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            Si tu ressens de l'anxiété ou une crise de panique,
            appuie sur le bouton ci-dessus.
          </Text>
          <Text style={styles.infoSubtext}>
            Un aidant bienveillant sera là pour toi en moins de 2 minutes.
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🫁 Exercices de respiration
        </Text>
        <Text style={styles.footerText}>
          📚 Ressources
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  greeting: {
    fontSize: Typography.fontSize.xxxl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.fontSize.lg,
    color: Colors.text.secondary,
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  infoCard: {
    marginTop: Spacing.xxl,
    padding: Spacing.lg,
    backgroundColor: Colors.background.secondary,
    borderRadius: 16,
    maxWidth: 400,
  },
  infoText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
    textAlign: 'center',
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.md,
    marginBottom: Spacing.sm,
  },
  infoSubtext: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: Typography.lineHeight.normal * Typography.fontSize.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },
  footerText: {
    fontSize: Typography.fontSize.md,
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.medium,
  },
});

export default HomeScreen;
