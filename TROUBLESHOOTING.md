# Troubleshooting Guide - Router Manager App

## Login Error Solutions

### 1. Network Connectivity Issues

The most common cause of login errors is network connectivity. The app can only work when your Android device is connected to the same Wi-Fi network as your router.

**Check:**
- ✅ Your Android device is connected to your home Wi-Fi (not mobile data)
- ✅ Router is accessible at IP address `10.0.0.1`
- ✅ No VPN is interfering with local network access

**Test commands (PowerShell):**
```powershell
# Test if router is reachable
Test-NetConnection -ComputerName 10.0.0.1 -Port 80

# Test HTTP access
Invoke-WebRequest -Uri "http://10.0.0.1/index.php" -Method GET
```

### 2. Authentication Errors

**Symptoms:** "Authentication failed" or "Invalid credentials" messages

**Solutions:**

1. **Verify Credentials:**
   - Default username: `admin`
   - Default password: `password1`
   - Try logging in via web browser first: `http://10.0.0.1/index.php`

2. **Check Router Response:**
   - Router might be using different authentication mechanism
   - Some routers require additional parameters

3. **Session Management:**
   - Router might require specific cookies or session tokens
   - Clear app data and try again

### 3. Common Error Messages and Solutions

#### "Network Error" / "Cannot reach router"
- **Cause:** Device not on home Wi-Fi network
- **Solution:** Connect to your home Wi-Fi network where router is accessible

#### "Connection timeout"
- **Cause:** Router is slow to respond or overloaded
- **Solution:** Wait and try again, or restart router physically

#### "Invalid credentials"
- **Cause:** Wrong username/password or authentication format issue
- **Solution:** 
  1. Verify credentials by logging in via web browser
  2. Check if router has custom authentication

#### "CORS Error" or "Access Denied"
- **Cause:** Router blocking requests from mobile app
- **Solution:** This is expected in some environments, test on actual device connected to home network

### 4. Debugging Steps

#### Step 1: Use Network Diagnostics
1. Open the app and go to Settings tab
2. Use "Network Diagnostics" section
3. Run "Test Router Connection" first
4. Then run "Test Authentication"
5. Check console logs for detailed error information

#### Step 2: Manual Testing
Test router access manually:

```javascript
// Test in browser console or React Native debugger
fetch('http://10.0.0.1/index.php')
  .then(response => response.text())
  .then(html => console.log('Router accessible:', html.includes('XFINITY')))
  .catch(error => console.error('Connection failed:', error));
```

#### Step 3: Check Router Settings
1. Access router via web browser: `http://10.0.0.1/index.php`
2. Login with admin/password1
3. Check if there are any access restrictions
4. Verify that "Remote Management" or "API Access" is enabled

### 5. Alternative Router IPs

If `10.0.0.1` doesn't work, try these common router IPs:

```javascript
const COMMON_ROUTER_IPS = [
  '10.0.0.1',     // XFINITY default
  '192.168.1.1',  // Most common
  '192.168.0.1',  // Second most common
  '192.168.1.254', // Some ISP routers
  '10.1.1.1',     // Some business routers
];
```

**Test each IP:**
```powershell
$ips = @('10.0.0.1', '192.168.1.1', '192.168.0.1', '192.168.1.254')
foreach ($ip in $ips) {
    try {
        $response = Invoke-WebRequest -Uri "http://$ip/index.php" -TimeoutSec 5
        Write-Host "Router found at: $ip - Status: $($response.StatusCode)"
    } catch {
        Write-Host "No router at: $ip"
    }
}
```

### 6. React Native Specific Issues

#### Metro Bundler Network Issues
- **Cause:** Expo development server interfering with router requests
- **Solution:** Use tunnel mode: `npm run tunnel`

#### iOS Simulator Network Limitations
- **Cause:** iOS Simulator has network restrictions
- **Solution:** Test on physical Android device only

#### AsyncStorage Issues
- **Cause:** Storage permission or corruption
- **Solution:** Clear app data in Expo Go settings

### 7. Router-Specific Solutions

#### XFINITY Routers
- Default credentials: `admin/password1`
- Some models require password reset if changed
- Check for firmware updates that might change API

#### Security Settings
- Router might have "Remote Access" disabled
- Check firewall settings
- Verify MAC address filtering isn't blocking device

### 8. Development Environment Setup

#### Recommended Testing Setup:
1. **Physical Android Device:** Connect to home Wi-Fi
2. **Expo Go App:** Latest version from Play Store
3. **Same Network:** Device and router on same subnet
4. **No VPN:** Disable any VPN connections

#### Alternative Testing:
```bash
# Use tunnel mode for remote testing
npm run tunnel

# Clear cache if issues persist
npm run clear
```

### 9. Advanced Debugging

#### Enable Request/Response Logging:
Add to `RouterService.js`:

```javascript
constructor() {
  // ... existing code
  
  // Add request interceptor for debugging
  this.axiosInstance.interceptors.request.use(
    (config) => {
      console.log('🚀 Request:', {
        method: config.method,
        url: config.url,
        data: config.data,
        headers: config.headers
      });
      return config;
    },
    (error) => {
      console.error('Request error:', error);
      return Promise.reject(error);
    }
  );

  // Add response interceptor for debugging  
  this.axiosInstance.interceptors.response.use(
    (response) => {
      console.log('✅ Response:', {
        status: response.status,
        headers: response.headers,
        data: response.data?.slice?.(0, 200) + '...' // Truncate long responses
      });
      return response;
    },
    (error) => {
      console.error('❌ Response error:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
      return Promise.reject(error);
    }
  );
}
```

### 10. Getting Help

If issues persist:

1. **Check Console Logs:** Look for detailed error messages in Expo DevTools
2. **Test in Browser:** Verify router works in web browser first
3. **Network Analysis:** Use network monitoring tools to see actual requests
4. **Router Documentation:** Check manufacturer's API documentation
5. **Community Support:** Search for router model specific solutions

## Quick Fixes Checklist

- [ ] Device connected to home Wi-Fi network (not mobile data)
- [ ] Router accessible via web browser at `http://10.0.0.1/index.php`
- [ ] Correct credentials: `admin/password1`
- [ ] No VPN interfering with local network
- [ ] Latest Expo Go app installed
- [ ] App has network permissions
- [ ] Router is online and responding
- [ ] No firewall blocking access
- [ ] Expo development server running correctly
