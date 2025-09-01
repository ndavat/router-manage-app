import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Button,
  List,
  Divider,
} from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import NetworkTest from '../components/NetworkTest';

const SettingsScreen = () => {
  const { logout, user } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: logout,
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Account Information */}
        <Card style={styles.card}>
          <Card.Content>
            <Title>Account Information</Title>
            <List.Item
              title="Username"
              description={user?.username || 'N/A'}
              left={(props) => <List.Icon {...props} icon="account" />}
            />
            <List.Item
              title="Router IP"
              description="10.0.0.1"
              left={(props) => <List.Icon {...props} icon="router-wireless" />}
            />
          </Card.Content>
        </Card>

        {/* App Information */}
        <Card style={styles.card}>
          <Card.Content>
            <Title>App Information</Title>
            <List.Item
              title="Version"
              description="1.0.0"
              left={(props) => <List.Icon {...props} icon="information" />}
            />
            <List.Item
              title="Features"
              description="Device Management, Router Control"
              left={(props) => <List.Icon {...props} icon="feature-search" />}
            />
          </Card.Content>
        </Card>

        {/* Actions */}
        <Card style={styles.card}>
          <Card.Content>
            <Title>Actions</Title>
            <Button
              mode="contained"
              onPress={handleLogout}
              style={styles.logoutButton}
              buttonColor="#f44336"
              icon="logout"
            >
              Logout
            </Button>
          </Card.Content>
        </Card>

        {/* Network Diagnostics */}
        <NetworkTest />

        {/* Help Information */}
        <Card style={styles.card}>
          <Card.Content>
            <Title>Help & Support</Title>
            <Paragraph style={styles.helpText}>
              This app allows you to manage your XFINITY router remotely. 
              You can view connected devices, block/unblock devices, and restart your router.
            </Paragraph>
            <Divider style={styles.divider} />
            <Paragraph style={styles.helpText}>
              <Text style={styles.boldText}>Troubleshooting:</Text>
              {'\n'}• Make sure you're connected to your home Wi-Fi network
              {'\n'}• Check that your router IP is 10.0.0.1
              {'\n'}• Verify your admin credentials are correct
            </Paragraph>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 4,
    borderRadius: 12,
  },
  logoutButton: {
    marginTop: 8,
  },
  helpText: {
    lineHeight: 20,
    color: '#666',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#333',
  },
  divider: {
    marginVertical: 12,
  },
});

export default SettingsScreen;
