# TOW IT 🚗

> **Roadside Rescue, Anytime.**

A comprehensive mobile application for roadside assistance, built with React Native & Expo. Designed for Pakistan with localized emergency services, mock API data, and a modern dark-mode-first UI.

---

## 🎯 Features

### Authentication
- ✅ Login with email/password
- ✅ Sign up with validation
- ✅ Forgot password flow
- ✅ Google Login option (placeholder)

### Vehicle Management
- ✅ 6 vehicle types (Car, Bike, Truck, Bus, EV, Other)
- ✅ Add vehicle details (model, number plate, fuel type)
- ✅ Multiple vehicle support
- ✅ Quick vehicle selector on dashboard

### 12 Core Services
| # | Service | Description |
|---|---------|-------------|
| 1 | Call Mechanic | Find nearby mechanics |
| 2 | Tow Truck | Request towing |
| 3 | Petrol Pumps | Find fuel stations |
| 4 | Nearby Hotels | Rest & stay |
| 5 | Ambulance | Medical emergency |
| 6 | Battery Jump | Jump start service |
| 7 | Flat Tire | Tire assistance |
| 8 | Fuel Delivery | Get fuel delivered |
| 9 | Car Wash | Nearby car washes |
| 10 | EV Charging | Charging stations |
| 11 | Police | Emergency contact |
| 12 | Share Location | Live GPS sharing |

### Emergency SOS Mode
- ✅ One-tap emergency activation
- ✅ 5-second countdown with cancel
- ✅ Auto-call Rescue 1122
- ✅ Quick-call Police 15 & Ambulance 115
- ✅ Location sharing
- ✅ Vibration feedback

### Additional Features
- ✅ Service history with ratings
- ✅ Booking tracking (5-step status)
- ✅ Dark/Light mode
- ✅ Profile management
- ✅ Payment method placeholders (Cash/Card/JazzCash/EasyPaisa)
- ✅ Push notification structure

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo SDK 54 |
| Navigation | Expo Router (file-based) |
| State Management | Zustand |
| Icons | @expo/vector-icons |
| Forms | Manual validation with state |
| Animations | react-native-reanimated, Animated API |
| Storage | AsyncStorage + SecureStore |
| Backend | Mock API layer |

---

## 📂 Project Structure

```
tow-it/
├── app/                    # Expo Router screens
│   ├── (auth)/             # Login, Signup, Forgot Password
│   ├── (onboarding)/       # Vehicle setup
│   ├── (tabs)/             # Dashboard, Map, History, Profile
│   ├── service/            # Service detail, Booking
│   └── emergency.tsx       # SOS emergency mode
├── components/             # Reusable UI
│   ├── ui/                 # Button, Input, Card, LoadingSpinner
│   ├── ServiceCard.tsx
│   ├── VehicleCard.tsx
│   ├── ServiceProviderCard.tsx
│   ├── EmergencyButton.tsx
│   ├── BookingTracker.tsx
│   └── ThemeToggle.tsx
├── constants/              # Theme, services, config
├── stores/                 # Zustand state stores
└── lib/                    # Mock API, utilities
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app (on your phone) OR an emulator

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/tow-it.git

# Navigate to the project
cd tow-it

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running on Device
1. Install **Expo Go** from App Store / Google Play
2. Scan the QR code shown in the terminal
3. The app will load on your device

### Running on Emulator
```bash
# iOS Simulator (macOS only)
npx expo start --ios

# Android Emulator
npx expo start --android

# Web browser
npx expo start --web
```

---

## 🎨 Design System

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Emergency Orange | `#FF6B35` | Primary actions, branding |
| Deep Navy | `#1E3A5F` | Secondary, professional elements |
| Teal Green | `#00D4AA` | Success, available states |
| Danger Red | `#FF3B30` | Emergency, SOS |
| Dark Background | `#0D1117` | Dark mode background |
| Light Background | `#F8F9FD` | Light mode background |

### Typography
- System font (default Inter when available)
- Sizes: 11px–36px scale
- Weights: Regular (400) to ExtraBold (800)

---

## 📦 Git Setup

```bash
# Initialize
git init
git add .
git commit -m "feat: initial TOW IT app - complete UI with 12 services"

# Connect to GitHub
git remote add origin https://github.com/YOUR_USERNAME/tow-it.git
git branch -M main
git push -u origin main
```

### Commit Messages
```
feat: add emergency SOS mode with countdown
fix: resolve vehicle card selection state
style: update dashboard grid spacing
docs: add installation guide
refactor: extract common hooks
```

---

## 📱 Screenshots

The app includes:
- Animated splash screen
- Modern auth flow
- 2-column service dashboard
- Interactive mock map
- Booking status tracker
- Emergency SOS mode
- Dark/Light theme

---

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ in Pakistan 🇵🇰
