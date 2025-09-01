# Router Manager App

A React Native Expo app for managing your XFINITY router remotely. This app allows you to view connected devices, block/unblock devices, and restart your router from your Android device.

## Features

- 🔐 **Secure Authentication**: Login with your router admin credentials
- 📱 **Device Management**: View all connected devices with details
- 🚫 **Device Control**: Block/unblock specific devices from internet access
- 🔄 **Router Restart**: Remotely restart your router
- 📊 **Real-time Status**: Monitor router status and connected device count
- 🎨 **Modern UI**: Clean, intuitive interface built with React Native Paper

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your Android device
- Access to your home Wi-Fi network (router IP: 10.0.0.1)
- Router admin credentials (default: admin/password1)

## Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open Expo Go on your Android device and scan the QR code

## Router Configuration

The app is configured to work with XFINITY routers at IP address `10.0.0.1`. Make sure:

- You're connected to your home Wi-Fi network
- Your router is accessible at `http://10.0.0.1/index.php`
- You have admin access credentials

## App Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # App screens
│   ├── LoginScreen.js  # Authentication screen
│   ├── DashboardScreen.js # Main device management screen
│   └── SettingsScreen.js # Settings and logout
├── services/           # API services
│   └── RouterService.js # Router communication logic
├── context/            # React Context for state management
│   └── AuthContext.js  # Authentication state
└── utils/              # Utility functions
```

## Key Components

### RouterService.js
Handles all communication with the router including:
- Authentication (`/check.php`)
- Fetching device list (`/index.php`)
- Status updates (`/actionHandler/ajaxSet_index_userbar.php`)
- Device blocking/unblocking (to be implemented)
- Router restart (to be implemented)

### AuthContext.js
Manages authentication state and provides:
- Login/logout functionality
- Session persistence
- Authentication status checking

### DashboardScreen.js
Main screen showing:
- Connected devices list
- Device blocking/unblocking controls
- Router status information
- Router restart button

## API Endpoints Discovered

Based on analysis of the router interface:

- `POST /check.php` - Authentication
- `GET /index.php` - Main dashboard with device list
- `POST /actionHandler/ajaxSet_index_userbar.php` - Status updates

## Current Implementation Status

✅ **Completed:**
- Project setup with Expo and React Native
- Authentication system
- Device listing from router HTML parsing
- Basic UI with navigation
- Router status display

⏳ **To be implemented:**
- Device blocking/unblocking API endpoints
- Router restart API endpoint
- Enhanced error handling
- Offline mode support

## Usage

1. Launch the app on your Android device via Expo Go
2. Enter your router credentials (default: admin/password1)
3. View connected devices on the Dashboard
4. Use the switch next to each device to block/unblock internet access
5. Use the "Restart Router" button to reboot your router
6. Pull down to refresh the device list

## Troubleshooting

- **Cannot connect to router**: Ensure you're on your home Wi-Fi network
- **Authentication fails**: Verify your admin username and password
- **Device list not loading**: Check if router is accessible at 10.0.0.1
- **App crashes**: Clear Expo cache with `npm run clear`

## Development

To continue development:

1. Explore more router endpoints for device blocking functionality
2. Implement proper session management with cookies
3. Add network reachability checks
4. Implement push notifications for router status changes
5. Add dark mode support

## Security Notes

- This app communicates directly with your router over your local network
- No data is sent to external servers
- Credentials are stored locally on your device
- Use only on trusted devices and networks

## License

This project is for personal use. Make sure to comply with your router manufacturer's terms of service.
