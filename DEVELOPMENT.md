# Development Guide - Router Manager App

## Next Steps for Implementation

### 1. Finding Device Blocking Endpoints

To implement device blocking/unblocking functionality, you need to explore the router's admin interface further:

**Steps to discover endpoints:**

1. Login to router web interface manually at `http://10.0.0.1/index.php`
2. Look for "Parental Controls", "Access Control", or "Device Management" sections
3. Use browser developer tools to monitor network requests when blocking/unblocking devices
4. Common endpoints to check:
   - `/actionHandler/ajaxSet_access_control.php`
   - `/actionHandler/ajaxSet_parental_controls.php`
   - `/actionHandler/ajaxSet_device_management.php`

**PowerShell commands to explore:**
```powershell
# Check for more actionHandler endpoints
Invoke-WebRequest -Uri "http://10.0.0.1/" -WebSession $session | Select-String -Pattern "actionHandler" -AllMatches

# Look for device management pages
$pages = @("parental_controls.php", "access_control.php", "device_management.php", "connected_devices.php")
foreach ($page in $pages) {
    try {
        $response = Invoke-WebRequest -Uri "http://10.0.0.1/$page" -WebSession $session
        Write-Host "Found: $page - Status: $($response.StatusCode)"
    } catch {
        Write-Host "Not found: $page"
    }
}
```

### 2. Router Restart Implementation

Similarly, find the router restart endpoint:

**Common patterns:**
- Look for "Administration", "System", or "Maintenance" sections
- Check for endpoints like:
  - `/actionHandler/ajaxSet_restart.php`
  - `/actionHandler/ajaxSet_system.php`
  - `/restart.php`

### 3. Enhanced RouterService Implementation

Once you find the actual endpoints, update the RouterService methods:

```javascript
// Example implementation for device blocking
async toggleDeviceBlock(macAddress, block) {
  try {
    const response = await this.axiosInstance.post(
      '/actionHandler/ajaxSet_access_control.php', // Replace with actual endpoint
      {
        action: block ? 'block' : 'unblock',
        mac_address: macAddress,
        // Add other required parameters based on router API
      }
    );
    
    return response.status === 200;
  } catch (error) {
    console.error('Failed to toggle device block:', error);
    return false;
  }
}

// Example implementation for router restart
async restartRouter() {
  try {
    const response = await this.axiosInstance.post(
      '/actionHandler/ajaxSet_restart.php', // Replace with actual endpoint
      {
        action: 'restart',
        // Add other required parameters
      }
    );
    
    return response.status === 200;
  } catch (error) {
    console.error('Failed to restart router:', error);
    return false;
  }
}
```

### 4. Session Management

Improve session handling by managing cookies properly:

```javascript
// In RouterService.js
constructor() {
  this.cookies = '';
  // ... existing code
}

async authenticate(username, password) {
  // ... existing auth code
  
  // Extract and store cookies from response
  const setCookieHeader = response.headers['set-cookie'];
  if (setCookieHeader) {
    this.cookies = setCookieHeader.join('; ');
    // Set cookie for future requests
    this.axiosInstance.defaults.headers.common['Cookie'] = this.cookies;
  }
}
```

### 5. Network Reachability

Add network checking before making requests:

```javascript
// In RouterService.js
import { checkNetworkConnectivity } from '../utils/networkUtils';

async makeRequest(method, url, data) {
  const isConnected = await checkNetworkConnectivity();
  if (!isConnected) {
    throw new Error('Router not reachable. Please check your network connection.');
  }
  
  // ... proceed with request
}
```

### 6. Enhanced Error Handling

Add specific error types and handling:

```javascript
// Create src/utils/errors.js
export class RouterError extends Error {
  constructor(message, type, statusCode) {
    super(message);
    this.type = type;
    this.statusCode = statusCode;
  }
}

export const ERROR_TYPES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  AUTH_ERROR: 'AUTH_ERROR',
  ROUTER_ERROR: 'ROUTER_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
};
```

### 7. Testing Strategy

Test the app thoroughly:

1. **Network Tests:**
   - Test with Wi-Fi connected to router
   - Test with mobile data (should fail gracefully)
   - Test with no network connection

2. **Authentication Tests:**
   - Test with correct credentials
   - Test with wrong credentials
   - Test session expiry

3. **Device Management Tests:**
   - Test with different device types
   - Test blocking/unblocking functionality
   - Test with devices that disconnect/reconnect

4. **Router Control Tests:**
   - Test router restart functionality
   - Test app behavior during router restart

### 8. Performance Optimizations

1. **Caching:**
   - Cache device list for offline viewing
   - Implement background refresh

2. **UI Optimizations:**
   - Add skeleton loading states
   - Implement pull-to-refresh
   - Add haptic feedback for actions

3. **Memory Management:**
   - Cleanup timers and subscriptions
   - Optimize image loading

### 9. Security Enhancements

1. **Input Validation:**
   - Validate MAC addresses
   - Sanitize user inputs

2. **Secure Storage:**
   - Use encrypted storage for credentials
   - Implement auto-logout on app backgrounding

3. **Network Security:**
   - Implement certificate pinning if router supports HTTPS
   - Add request signing if available

### 10. Additional Features

Consider adding these features:

1. **Device Nicknames:** Allow users to rename devices
2. **Usage Statistics:** Show data usage per device (if available)
3. **Scheduling:** Schedule device blocking/unblocking
4. **Notifications:** Alert when new devices connect
5. **Backup/Restore:** Save and restore router settings
6. **Dark Mode:** Theme switching
7. **Widget:** Android widget for quick status

## Debugging Tips

1. **Use Expo DevTools:**
   ```bash
   npx expo start --dev-client
   ```

2. **Enable Network Debugging:**
   ```javascript
   // Add to RouterService.js for debugging
   this.axiosInstance.interceptors.request.use(request => {
     console.log('Starting Request:', request);
     return request;
   });
   ```

3. **Monitor Router Logs:**
   - Check router's system logs if accessible
   - Monitor network traffic with tools like Wireshark

4. **Test on Physical Device:**
   - Always test on actual Android device
   - Use `adb logcat` for detailed logs

## Common Issues and Solutions

1. **CORS Issues:**
   - Router might block cross-origin requests
   - Solution: Ensure requests appear to come from same origin

2. **Session Timeout:**
   - Router sessions may expire quickly
   - Solution: Implement automatic re-authentication

3. **Network Discovery:**
   - Router IP might be different (192.168.1.1, 192.168.0.1)
   - Solution: Add IP discovery feature

4. **Rate Limiting:**
   - Router might limit request frequency
   - Solution: Add request throttling

## Deployment Checklist

Before releasing:

- [ ] Test all features with actual router
- [ ] Verify authentication works correctly
- [ ] Test device blocking/unblocking
- [ ] Test router restart functionality
- [ ] Verify error handling
- [ ] Test on multiple Android devices
- [ ] Update app icons and splash screen
- [ ] Write user documentation
- [ ] Test app store compliance
- [ ] Add crash reporting (Sentry)

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [Axios Documentation](https://axios-http.com/)
- [XFINITY Router Documentation](https://www.xfinity.com/support/devices)
