/**
 * PanicBuddy Design System - Colors
 * Palette apaisante pour réduire l'anxiété
 */

export const Colors = {
  // Primary - Couleurs apaisantes (bleu/vert)
  primary: {
    main: '#4A90E2',      // Bleu calme
    light: '#7AB8FF',     // Bleu clair
    dark: '#2E5C8A',      // Bleu foncé
    contrast: '#FFFFFF',  // Texte sur primary
  },

  // Secondary - Accent doux
  secondary: {
    main: '#5FD3BC',      // Vert menthe apaisant
    light: '#8EEBD7',     // Vert clair
    dark: '#3FA68F',      // Vert foncé
    contrast: '#FFFFFF',
  },

  // SOS Button - Attention mais pas agressif
  sos: {
    main: '#FF6B6B',      // Rouge-orangé doux
    light: '#FF8E8E',
    dark: '#E55555',
    contrast: '#FFFFFF',
  },

  // Backgrounds
  background: {
    primary: '#FFFFFF',   // Fond principal
    secondary: '#F7F9FC', // Fond secondaire
    tertiary: '#EDF2F7',  // Fond tertiaire
    dark: '#1A202C',      // Dark mode
  },

  // Text
  text: {
    primary: '#2D3748',   // Texte principal
    secondary: '#718096', // Texte secondaire
    disabled: '#A0AEC0',  // Texte désactivé
    inverse: '#FFFFFF',   // Texte sur fond foncé
  },

  // Semantic colors
  success: '#48BB78',     // Vert succès
  warning: '#F6AD55',     // Orange avertissement
  error: '#F56565',       // Rouge erreur
  info: '#4299E1',        // Bleu info

  // Status
  status: {
    available: '#48BB78',    // Aidant disponible
    busy: '#F6AD55',         // Aidant occupé
    offline: '#CBD5E0',      // Aidant hors ligne
    inCrisis: '#F56565',     // En crise
  },

  // Grayscale
  gray: {
    50: '#F7FAFC',
    100: '#EDF2F7',
    200: '#E2E8F0',
    300: '#CBD5E0',
    400: '#A0AEC0',
    500: '#718096',
    600: '#4A5568',
    700: '#2D3748',
    800: '#1A202C',
    900: '#171923',
  },

  // Transparent overlays
  overlay: {
    light: 'rgba(255, 255, 255, 0.9)',
    medium: 'rgba(0, 0, 0, 0.5)',
    dark: 'rgba(0, 0, 0, 0.8)',
  },
};

export default Colors;
