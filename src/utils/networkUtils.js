/**
 * Network utility functions for router communication
 */

/**
 * Check if device is connected to local network
 * @returns {Promise<boolean>} Network connectivity status
 */
export const checkNetworkConnectivity = async () => {
  try {
    const response = await fetch('http://10.0.0.1/', {
      method: 'HEAD',
      timeout: 5000,
    });
    return response.status >= 200 && response.status < 300;
  } catch (error) {
    return false;
  }
};

/**
 * Validate MAC address format
 * @param {string} mac MAC address to validate
 * @returns {boolean} Validation result
 */
export const isValidMacAddress = (mac) => {
  const macRegex = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
  return macRegex.test(mac);
};

/**
 * Format MAC address consistently
 * @param {string} mac MAC address to format
 * @returns {string} Formatted MAC address
 */
export const formatMacAddress = (mac) => {
  if (!mac) return '';
  return mac.toUpperCase().replace(/[-]/g, ':');
};

/**
 * Parse device name from hostname
 * @param {string} hostname Raw hostname from router
 * @returns {string} Cleaned device name
 */
export const parseDeviceName = (hostname) => {
  if (!hostname) return 'Unknown Device';
  
  // Remove common prefixes and clean up the name
  let name = hostname.trim();
  
  // Replace common patterns
  name = name.replace(/^android-/, 'Android Device ');
  name = name.replace(/^iPhone-/, 'iPhone ');
  name = name.replace(/^iPad-/, 'iPad ');
  
  return name;
};

/**
 * Get device type icon based on hostname or connection type
 * @param {string} hostname Device hostname
 * @param {string} connectionType Connection type (Wi-Fi, Ethernet, etc.)
 * @returns {string} Icon name for the device
 */
export const getDeviceIcon = (hostname, connectionType) => {
  const name = hostname.toLowerCase();
  
  // Mobile devices
  if (name.includes('iphone') || name.includes('android') || name.includes('samsung') || 
      name.includes('moto') || name.includes('pixel')) {
    return 'cellphone';
  }
  
  // Tablets
  if (name.includes('ipad') || name.includes('tablet')) {
    return 'tablet';
  }
  
  // Smart TVs and streaming devices
  if (name.includes('tv') || name.includes('roku') || name.includes('chromecast') || 
      name.includes('firestick') || name.includes('appletv')) {
    return 'television';
  }
  
  // Computers
  if (name.includes('desktop') || name.includes('laptop') || name.includes('pc') || 
      name.includes('macbook') || name.includes('imac')) {
    return 'desktop-tower-monitor';
  }
  
  // Gaming consoles
  if (name.includes('xbox') || name.includes('playstation') || name.includes('nintendo') || 
      name.includes('switch')) {
    return 'gamepad-variant';
  }
  
  // IoT devices
  if (name.includes('echo') || name.includes('alexa') || name.includes('google') || 
      name.includes('nest') || name.includes('home')) {
    return 'home-automation';
  }
  
  // Default based on connection type
  if (connectionType && connectionType.includes('Wi-Fi')) {
    return 'wifi';
  } else if (connectionType && connectionType.includes('Ethernet')) {
    return 'ethernet';
  }
  
  return 'devices';
};

/**
 * Format connection type for display
 * @param {string} connectionType Raw connection type from router
 * @returns {string} Formatted connection type
 */
export const formatConnectionType = (connectionType) => {
  if (!connectionType) return 'Unknown';
  
  return connectionType
    .replace('Wi-Fi 5G', 'Wi-Fi 5GHz')
    .replace('Wi-Fi 2.4G', 'Wi-Fi 2.4GHz')
    .replace('Wi-Fi', 'Wi-Fi');
};

/**
 * Create a delay for testing purposes
 * @param {number} ms Milliseconds to delay
 * @returns {Promise} Promise that resolves after delay
 */
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
