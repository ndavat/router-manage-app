import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://10.0.0.1';
const TIMEOUT = 10000;

class RouterService {
  constructor() {
    this.axiosInstance = axios.create({
      baseURL: BASE_URL,
      timeout: TIMEOUT,
      withCredentials: true,
    });

    // Add response interceptor to handle session expiry
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Session expired, clear stored session
          AsyncStorage.removeItem('router_session');
        }
        return Promise.reject(error);
      }
    );
  }

  /**
   * Authenticate with the router
   * @param {string} username 
   * @param {string} password 
   * @returns {Promise<boolean>} Authentication success
   */
  async authenticate(username, password) {
    try {
      console.log('Attempting authentication with:', { username: username.toLowerCase(), baseURL: BASE_URL });
      
      // Manually encode form data for React Native compatibility
      const formData = `username=${encodeURIComponent(username.toLowerCase())}&password=${encodeURIComponent(password)}`;
      
      console.log('Sending form data:', formData);

      const response = await this.axiosInstance.post('/check.php', formData, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      console.log('Authentication response status:', response.status);
      console.log('Response headers:', response.headers);
      
      if (response.status === 200) {
        // Check if login was successful by looking at response
        const responseText = response.data.toString();
        console.log('Response contains login form:', responseText.includes('Please login to view'));
        
        // If we get redirected or see the main page, login was successful
        const isLoginSuccessful = !responseText.includes('Username cannot be blank') && 
                                 !responseText.includes('Password cannot be blank') &&
                                 !responseText.includes('Invalid username or password') &&
                                 !responseText.includes('<form action="check.php"');
        
        console.log('Login successful:', isLoginSuccessful);
        
        if (isLoginSuccessful) {
          // Store session info if needed
          const cookies = response.headers['set-cookie'];
          if (cookies) {
            console.log('Storing cookies:', cookies);
            await AsyncStorage.setItem('router_session', JSON.stringify(cookies));
            // Set cookies for future requests
            this.axiosInstance.defaults.headers.common['Cookie'] = cookies.join('; ');
          }
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error('Authentication failed with error:', error.message);
      console.error('Error details:', {
        code: error.code,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data
      });
      return false;
    }
  }

  /**
   * Get router status and device information
   * @returns {Promise<Object>} Router status and connected devices
   */
  async getRouterStatus() {
    try {
      const response = await this.axiosInstance.get('/index.php');
      const html = response.data;

      // Parse connected devices from HTML
      const devices = this.parseDevicesFromHTML(html);
      
      // Get detailed status via AJAX endpoint
      const configInfo = JSON.stringify({
        target: "sta_inet,sta_wifi,sta_moca,sta_fire",
        status: "true,true,false,Low",
        user_type: "admin"
      });
      
      const statusFormData = `configInfo=${encodeURIComponent(configInfo)}`;
      
      const statusResponse = await this.axiosInstance.post(
        '/actionHandler/ajaxSet_index_userbar.php',
        statusFormData,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      return {
        devices,
        status: statusResponse.data,
        routerInfo: this.parseRouterInfo(html)
      };
    } catch (error) {
      console.error('Failed to get router status:', error);
      throw error;
    }
  }

  /**
   * Parse connected devices from HTML content
   * @param {string} html 
   * @returns {Array} Array of connected devices
   */
  parseDevicesFromHTML(html) {
    const devices = [];
    
    // Regular expression to match device table rows
    const deviceRowRegex = /<tr class='form-row[^']*'>[\s\S]*?<td[^>]*headers='host-name'>([^<]+)<\/td>[\s\S]*?<td[^>]*headers='mac-address'>([^<]+)<\/td>[\s\S]*?<td[^>]*headers='connection-type'>([^<]+)<\/td>/g;
    
    let match;
    while ((match = deviceRowRegex.exec(html)) !== null) {
      const [, hostName, macAddress, connectionType] = match;
      
      devices.push({
        id: macAddress.replace(/:/g, ''), // Use MAC as unique ID
        hostName: hostName.trim(),
        macAddress: macAddress.trim(),
        connectionType: connectionType.trim(),
        isConnected: true, // All listed devices are connected
        isBlocked: false, // We'll need to determine this from other endpoints
      });
    }

    return devices;
  }

  /**
   * Parse router information from HTML
   * @param {string} html 
   * @returns {Object} Router information
   */
  parseRouterInfo(html) {
    const info = {};
    
    // Extract Wi-Fi SSIDs
    const ssid24Match = html.match(/Wi-Fi SSID \(2\.4 GHz\):<\/span><span[^>]*>([^<]+)<\/span>/);
    const ssid5Match = html.match(/Wi-Fi SSID \(5 GHz\):<\/span><span[^>]*>([^<]+)<\/span>/);
    
    if (ssid24Match) info.ssid24 = ssid24Match[1].trim();
    if (ssid5Match) info.ssid5 = ssid5Match[1].trim();
    
    // Extract security level
    const securityMatch = html.match(/Firewall Security Level:<\/span> <span[^>]*>([^<]+)<\/span>/);
    if (securityMatch) info.securityLevel = securityMatch[1].trim();
    
    return info;
  }

  /**
   * Block or unblock a device
   * @param {string} macAddress 
   * @param {boolean} block 
   * @returns {Promise<boolean>} Success status
   */
  async toggleDeviceBlock(macAddress, block) {
    try {
      // This would typically involve finding the device management page
      // and making the appropriate API call. Since we need to explore more
      // of the router interface, this is a placeholder implementation.
      
      // For now, we'll simulate the action
      console.log(`${block ? 'Blocking' : 'Unblocking'} device ${macAddress}`);
      
      // In a real implementation, this would make an API call to the router
      // to block/unblock the device. The exact endpoint would need to be
      // discovered by exploring the router's admin interface.
      
      return true;
    } catch (error) {
      console.error('Failed to toggle device block:', error);
      return false;
    }
  }

  /**
   * Restart the router
   * @returns {Promise<boolean>} Success status
   */
  async restartRouter() {
    try {
      // This would involve finding the router restart endpoint
      // and making the appropriate API call.
      
      console.log('Restarting router...');
      
      // In a real implementation, this would make an API call to restart the router
      // The exact endpoint would need to be discovered by exploring the router's admin interface.
      
      return true;
    } catch (error) {
      console.error('Failed to restart router:', error);
      return false;
    }
  }

  /**
   * Check if user is authenticated
   * @returns {Promise<boolean>} Authentication status
   */
  async isAuthenticated() {
    try {
      const response = await this.axiosInstance.get('/index.php');
      // If we get the login form, we're not authenticated
      return !response.data.includes('Please login to view');
    } catch (error) {
      return false;
    }
  }
}

export default new RouterService();
