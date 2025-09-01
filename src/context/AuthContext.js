import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RouterService from '../services/RouterService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);
      const authenticated = await RouterService.isAuthenticated();
      setIsAuthenticated(authenticated);
      
      if (authenticated) {
        setUser({ username: 'admin' }); // We know the username is admin
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (username, password) => {
    try {
      setIsLoading(true);
      console.log('AuthContext: Starting login process');
      
      const success = await RouterService.authenticate(username, password);
      
      if (success) {
        console.log('AuthContext: Login successful');
        setIsAuthenticated(true);
        setUser({ username });
        await AsyncStorage.setItem('router_username', username);
        return { success: true };
      } else {
        console.log('AuthContext: Login failed - invalid credentials');
        return { success: false, error: 'Invalid credentials or network error' };
      }
    } catch (error) {
      console.error('AuthContext: Login error:', error);
      
      // Provide more specific error messages
      let errorMessage = 'Network error. Please check your connection.';
      
      if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
        errorMessage = 'Cannot reach router. Make sure you\'re connected to your home Wi-Fi network.';
      } else if (error.code === 'ECONNREFUSED') {
        errorMessage = 'Router not responding. Check if router is online and accessible at 10.0.0.1.';
      } else if (error.code === 'TIMEOUT') {
        errorMessage = 'Connection timeout. Router may be slow to respond.';
      }
      
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsAuthenticated(false);
      setUser(null);
      await AsyncStorage.multiRemove(['router_session', 'router_username']);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const value = {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout,
    checkAuthStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
