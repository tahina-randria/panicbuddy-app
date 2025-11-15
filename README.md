# 🫁 PanicBuddy

> **Mental health crisis support app connecting people experiencing panic/anxiety with trained volunteers**

[![GitHub](https://img.shields.io/github/license/tahina-randria/panicbuddy-app)](LICENSE)
[![React Native](https://img.shields.io/badge/React%20Native-0.73-blue)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2050-black)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 About

**PanicBuddy** is a mobile application designed to provide immediate support to people experiencing panic attacks or severe anxiety by connecting them with trained volunteers in real-time.

### Mission
Create an accessible, immediate support network for people suffering from anxiety and panic crises, connecting them with trained and caring helpers, while providing self-regulation tools.

### Key Objectives
- ⏱️ Connection with helper < 2 minutes (95% of cases)
- ⭐ User satisfaction > 4.5/5
- 🔒 Platform availability > 99.9%
- 🛡️ 0 major security incidents
- ⚖️ 100% GDPR and health regulations compliance

---

## ✨ Features

### Core Features (MVP)
- 🆘 **SOS Button** - One-tap emergency help request
- 🤝 **Smart Matching** - Intelligent helper/user pairing algorithm
- 🫁 **Breathing Exercises** - Guided 4-7-8, box breathing (works offline)
- 💬 **Secure Chat** - End-to-end encrypted messaging
- 📞 **Emergency Contacts** - Quick access to crisis hotlines
- 📔 **Journal** - Track crises, triggers, and progress
- 🔐 **GDPR Compliant** - Full data protection and privacy

### Coming Soon
- 📱 Audio/Video calls
- 📚 Resource library (articles, videos, podcasts)
- 🎓 Helper training & certification
- 🤖 AI risk detection
- 👥 Support groups
- 💳 Freemium model

---

## 🛠️ Tech Stack

- **Frontend:** React Native 0.73 + Expo SDK 50
- **Language:** TypeScript
- **State Management:** Zustand (planned)
- **Navigation:** React Navigation (planned)
- **Backend:** Firebase (Auth, Firestore, Cloud Functions)
- **Real-time:** Twilio / Firebase Realtime DB
- **Payments:** Stripe (planned)
- **Analytics:** Mixpanel (planned)
- **Monitoring:** Sentry (planned)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tahina-randria/panicbuddy-app.git
   cd panicbuddy-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your phone

### Available Scripts

```bash
npm start          # Start Expo development server
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator
npm run web        # Run in web browser
```

---

## 📁 Project Structure

```
panicbuddy-app/
├── src/
│   ├── screens/          # App screens
│   │   └── HomeScreen.tsx
│   ├── components/       # Reusable components
│   │   └── SOSButton.tsx
│   ├── services/         # Backend services
│   ├── store/            # State management
│   ├── navigation/       # Navigation config
│   ├── constants/        # Design system (colors, spacing, typography)
│   ├── types/            # TypeScript types
│   ├── utils/            # Utility functions
│   └── assets/           # Images, sounds, fonts
├── App.tsx               # App entry point
├── app.json              # Expo config
└── package.json
```

---

## 🗺️ Roadmap

### Phase 1: MVP (Months 1-3)
- [x] Project setup
- [x] Design system
- [x] Home screen + SOS button
- [ ] Breathing exercises
- [ ] Authentication
- [ ] Matching algorithm
- [ ] Real-time chat
- [ ] Emergency resources

### Phase 2: Product-Market Fit (Months 4-6)
- [ ] Audio/Video calls
- [ ] Helper training modules
- [ ] Admin dashboard
- [ ] Freemium paywall
- [ ] Public launch 🚀

### Phase 3: Scale (Months 7-12)
- [ ] Support groups
- [ ] AI chatbot
- [ ] Wearables integration
- [ ] Multi-language
- [ ] B2B features

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🆘 Crisis Resources

If you or someone you know is in crisis:

- 🇫🇷 **France:** 3114 (suicide prevention), 15 (SAMU)
- 🇺🇸 **USA:** 988 (Suicide & Crisis Lifeline)
- 🇬🇧 **UK:** 116 123 (Samaritans)
- 🇨🇦 **Canada:** 1-833-456-4566
- 🌍 **International:** [findahelpline.com](https://findahelpline.com)

---

## 💙 Support the Project

If you find this project helpful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🤝 Contributing code

---

**Built with 💙 to help people in crisis**

**Contact:** [tahina-randria](https://github.com/tahina-randria)
