import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  RefreshControl,
  Alert,
  ScrollView,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  List,
  Switch,
  Button,
  Chip,
  FAB,
  ActivityIndicator,
  Divider,
} from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import RouterService from '../services/RouterService';
import { getDeviceIcon, formatConnectionType, parseDeviceName } from '../utils/networkUtils';

const DashboardScreen = () => {
  const [devices, setDevices] = useState([]);
  const [routerInfo, setRouterInfo] = useState({});
  const [routerStatus, setRouterStatus] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { logout } = useAuth();

  useEffect(() => {
    loadRouterData();
  }, []);

  const loadRouterData = async () => {
    try {
      setIsLoading(true);
      const data = await RouterService.getRouterStatus();
      setDevices(data.devices || []);
      setRouterInfo(data.routerInfo || {});
      setRouterStatus(data.status || {});
    } catch (error) {
      console.error('Failed to load router data:', error);
      Alert.alert('Error', 'Failed to load router data. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadRouterData();
    setIsRefreshing(false);
  }, []);

  const handleDeviceToggle = async (device, block) => {
    const action = block ? 'block' : 'unblock';
    
    Alert.alert(
      `${block ? 'Block' : 'Unblock'} Device`,
      `Are you sure you want to ${action} ${device.hostName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: action.charAt(0).toUpperCase() + action.slice(1),
          style: block ? 'destructive' : 'default',
          onPress: async () => {
            try {
              const success = await RouterService.toggleDeviceBlock(device.macAddress, block);
              if (success) {
                // Update local state
                setDevices(prev => 
                  prev.map(d => 
                    d.id === device.id 
                      ? { ...d, isBlocked: block }
                      : d
                  )
                );
                Alert.alert('Success', `Device ${action}ed successfully`);
              } else {
                Alert.alert('Error', `Failed to ${action} device`);
              }
            } catch (error) {
              Alert.alert('Error', `Failed to ${action} device`);
            }
          },
        },
      ]
    );
  };

  const handleRouterRestart = () => {
    Alert.alert(
      'Restart Router',
      'Are you sure you want to restart the router? This will temporarily disconnect all devices.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Restart',
          style: 'destructive',
          onPress: async () => {
            try {
              const success = await RouterService.restartRouter();
              if (success) {
                Alert.alert(
                  'Router Restarting', 
                  'The router is restarting. This may take a few minutes.'
                );
              } else {
                Alert.alert('Error', 'Failed to restart router');
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to restart router');
            }
          },
        },
      ]
    );
  };

  const getConnectionTypeIcon = (type) => {
    if (type.includes('Wi-Fi')) return 'wifi';
    if (type.includes('Ethernet')) return 'ethernet';
    return 'devices';
  };

  const getConnectionTypeColor = (type) => {
    if (type.includes('5G')) return '#4CAF50';
    if (type.includes('2.4')) return '#2196F3';
    return '#757575';
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Paragraph style={styles.loadingText}>Loading router data...</Paragraph>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />
        }
      >
        {/* Router Status Card */}
        <Card style={styles.statusCard}>
          <Card.Content>
            <Title>Router Status</Title>
            <View style={styles.statusContainer}>
              <View style={styles.statusItem}>
                <Paragraph>Wi-Fi (2.4G): {routerInfo.ssid24 || 'N/A'}</Paragraph>
                <Paragraph>Wi-Fi (5G): {routerInfo.ssid5 || 'N/A'}</Paragraph>
                <Paragraph>Security: {routerInfo.securityLevel || 'N/A'}</Paragraph>
              </View>
              <Button
                mode="contained"
                onPress={handleRouterRestart}
                style={styles.restartButton}
                buttonColor="#f44336"
              >
                Restart Router
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Connected Devices Card */}
        <Card style={styles.devicesCard}>
          <Card.Content>
            <View style={styles.devicesHeader}>
              <Title>Connected Devices</Title>
              <Chip icon="devices" mode="outlined">
                {devices.length} devices
              </Chip>
            </View>
            
            {devices.length === 0 ? (
              <Paragraph style={styles.noDevicesText}>
                No devices connected
              </Paragraph>
            ) : (
              devices.map((device, index) => (
                <View key={device.id}>
                  <List.Item
                    title={device.hostName}
                    description={`${device.macAddress} • ${device.connectionType}`}
                    left={(props) => (
                      <List.Icon
                        {...props}
                        icon={getDeviceIcon(device.hostName, device.connectionType)}
                        color={getConnectionTypeColor(device.connectionType)}
                      />
                    )}
                    right={() => (
                      <View style={styles.deviceActions}>
                        <Paragraph style={styles.statusText}>
                          {device.isBlocked ? 'Blocked' : 'Active'}
                        </Paragraph>
                        <Switch
                          value={!device.isBlocked}
                          onValueChange={(value) => 
                            handleDeviceToggle(device, !value)
                          }
                          color="#4CAF50"
                        />
                      </View>
                    )}
                  />
                  {index < devices.length - 1 && <Divider />}
                </View>
              ))
            )}
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Floating Action Button for Refresh */}
      <FAB
        style={styles.fab}
        icon="refresh"
        onPress={loadRouterData}
        loading={isLoading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  statusCard: {
    marginBottom: 16,
    elevation: 4,
    borderRadius: 12,
  },
  statusContainer: {
    marginTop: 8,
  },
  statusItem: {
    marginBottom: 16,
  },
  restartButton: {
    alignSelf: 'flex-start',
  },
  devicesCard: {
    marginBottom: 80, // Space for FAB
    elevation: 4,
    borderRadius: 12,
  },
  devicesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  noDevicesText: {
    textAlign: 'center',
    color: '#666',
    fontStyle: 'italic',
    marginVertical: 20,
  },
  deviceActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusText: {
    fontSize: 12,
    color: '#666',
    minWidth: 50,
    textAlign: 'right',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#f85f01',
  },
});

export default DashboardScreen;
