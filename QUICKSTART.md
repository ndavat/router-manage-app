# Quick Start Guide

## Running the Router Manager App

### 1. Start the Development Server
```bash
npm start
```

### 2. Test on Android Device

**Option A: Using Expo Go (Recommended for testing)**
1. Install Expo Go from Google Play Store
2. Make sure your Android device is connected to the same Wi-Fi network as your router (10.0.0.1)
3. Scan the QR code displayed in the terminal
4. The app will load on your device

**Option B: Build for Android**
```bash
npx expo run:android
```

### 3. Test the App Features

1. **Login**: Use credentials `admin/password1`
2. **View Devices**: See all connected devices on your network
3. **Device Management**: Use switches to block/unblock devices (currently simulated)
4. **Router Restart**: Use the restart button (currently simulated)

### 4. Development Mode Features

- **Hot Reload**: Changes to code will automatically update the app
- **Debugging**: Shake device or press Ctrl+M to access developer menu
- **Network Debugging**: Check console for API call logs

## Project Structure

```
router-manage-app/
├── src/
│   ├── components/          # Reusable components
│   ├── screens/            # App screens
│   │   ├── LoginScreen.js  # Login interface
│   │   ├── DashboardScreen.js # Main device management
│   │   └── SettingsScreen.js # Settings and logout
│   ├── services/           # API services
│   │   └── RouterService.js # Router communication
│   ├── context/            # State management
│   │   └── AuthContext.js  # Authentication state
│   └── utils/              # Utility functions
│       └── networkUtils.js # Network helpers
├── App.js                  # Main app component
├── package.json           # Dependencies
└── README.md              # Documentation
```

## Key Features Implemented

✅ **Authentication System**
- Login screen with form validation
- Session management with AsyncStorage
- Automatic authentication checking

✅ **Device Listing**
- Parse connected devices from router HTML
- Display device names, MAC addresses, connection types
- Smart device icon detection based on hostname

✅ **Modern UI**
- React Native Paper components
- Bottom tab navigation
- Pull-to-refresh functionality
- Loading states and error handling

✅ **Router Status**
- Display Wi-Fi network names
- Show security level
- Router restart button with confirmation

## Next Development Steps

⏳ **To Complete Full Functionality:**

1. **Find Device Blocking Endpoints**
   - Explore router admin interface for parental controls or access control
   - Identify API endpoints for blocking/unblocking devices

2. **Implement Router Restart**
   - Find router restart endpoint in admin interface
   - Implement actual restart functionality

3. **Enhanced Session Management**
   - Implement proper cookie handling
   - Add automatic re-authentication

## Testing Notes

- **Network Requirement**: Device must be on same Wi-Fi network as router
- **Router Access**: Ensure router is accessible at 10.0.0.1
- **Credentials**: Default admin/password1 (change if modified)

## Troubleshooting

**Common Issues:**
- **Network Error**: Ensure device is on home Wi-Fi network
- **Authentication Failed**: Check router credentials
- **Device List Empty**: Verify router is accessible and responding

**Debug Commands:**
```bash
# Clear Expo cache
npm run clear

# Start with tunnel (for remote testing)
npm run tunnel

# View detailed logs
npx expo start --dev-client
```

The app is now ready for testing and further development!
