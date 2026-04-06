# Inventory Manager (Ellatech Take-Home Exercise)

A sleek, modern React Native application built with **Expo**, **NativeWind**, and **Lucide Icons** for managing users, products, and inventory stock levels.

## 🚀 Features

- **User Registration**: Simple form to capture email and full name.
- **Product Management**: SKU-based product registration (SKU, Name, Price, Quantity).
- **Stock Adjustment**: Interactive modal to increase or decrease stock levels (prevents negative stock).
- **Inventory Overview**: Real-time status list with last updated timestamps.
- **Activity Log**: Full transaction history with pagination ("Load More").
- **Premium Design**: Dark mode aesthetic with custom color palette, smooth transitions, and modern UI components.

## 🛠️ Tech Stack

- **Framework**: Expo (React Native)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Icons**: Lucide React Native
- **Navigation**: React Navigation (Bottom Tabs)
- **State Management**: React Context API + Hooks (useState, useEffect)

## 📦 Setup & Installation

1. **Clone the repository** (if not already in the directory)
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm start
   ```
4. **Run on your device**:
   - For **Web**: Press `w` in the terminal.
   - For **Android**: Press `a` (requires Android Studio/Emulator).
   - For **iOS**: Press `i` (requires macOS and Xcode/Simulator).

## 💡 Implementation Approach

### State Management
I chose the **React Context API** for state management to avoid prop-drilling while keeping the application lightweight. This approach centralizes users, products, and transactions in a single source of truth (`AppContext.js`), which is ideal for a "no-backend" requirement.

### Styling & UX
- Used **NativeWind** for consistent, rapidly-built styling.
- Implemented a **Bottom Tab Navigation** for an intuitive mobile experience.
- Added **Input Validation** on all forms to ensure data integrity (e.g., email regex, numeric checks for price/quantity).
- Included **Feedback Loops** (Alerts) for success/failure actions.

### Trade-offs & Improvements
- **Local Persistence**: Currently, data is lost on app refresh. In a production environment, I'd use `AsyncStorage` or `SQLite` for local persistence.
- **Complexity**: For a larger app, I'd move to **Redux Toolkit** or **Zustand** for more granular state control.
- **Animations**: While I used `Modal` and some basic styling, adding `framer-motion` (web) or `moti` (native) would further enhance the premium feel.
