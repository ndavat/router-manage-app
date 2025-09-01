import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Button, Card, Title, Paragraph } from 'react-native-paper';

const NetworkTest = () => {
  const [testing, setTesting] = useState(false);
  const [lastTest, setLastTest] = useState(null);

  const testRouterConnection = async () => {
    setTesting(true);
    try {
      console.log('Testing router connectivity...');
      
      // Simple fetch test to router
      const response = await fetch('http://10.0.0.1/index.php', {
        method: 'GET',
        headers: {
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      });
      
      console.log('Test response status:', response.status);
      console.log('Test response headers:', response.headers);
      
      const responseText = await response.text();
      console.log('Response text length:', responseText.length);
      console.log('Contains XFINITY:', responseText.includes('XFINITY'));
      
      if (response.status === 200 && responseText.includes('XFINITY')) {
        setLastTest({ success: true, message: 'Router is reachable!' });
        Alert.alert('Success', 'Router connection test passed!');
      } else {
        setLastTest({ success: false, message: `Unexpected response: ${response.status}` });
        Alert.alert('Warning', 'Router responded but may not be the expected interface');
      }
    } catch (error) {
      console.error('Network test failed:', error);
      const errorMsg = error.message || 'Unknown network error';
      setLastTest({ success: false, message: errorMsg });
      Alert.alert('Network Test Failed', errorMsg);
    } finally {
      setTesting(false);
    }
  };

  const testAuthentication = async () => {
    setTesting(true);
    try {
      console.log('Testing authentication...');
      
      const formData = 'username=admin&password=password1';
      
      const response = await fetch('http://10.0.0.1/check.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
        body: formData,
      });
      
      console.log('Auth test response status:', response.status);
      const responseText = await response.text();
      console.log('Auth response length:', responseText.length);
      console.log('Contains login form:', responseText.includes('form action=\"check.php\"'));
      
      if (response.status === 200) {
        const hasLoginForm = responseText.includes('form action=\"check.php\"');
        if (!hasLoginForm) {
          setLastTest({ success: true, message: 'Authentication successful!' });
          Alert.alert('Success', 'Authentication test passed!');
        } else {
          setLastTest({ success: false, message: 'Authentication failed - still seeing login form' });
          Alert.alert('Auth Failed', 'Invalid credentials or authentication error');
        }
      } else {
        setLastTest({ success: false, message: `Auth failed with status: ${response.status}` });
        Alert.alert('Auth Error', `Server responded with status: ${response.status}`);
      }
    } catch (error) {
      console.error('Auth test failed:', error);
      const errorMsg = error.message || 'Unknown authentication error';
      setLastTest({ success: false, message: errorMsg });
      Alert.alert('Auth Test Failed', errorMsg);
    } finally {
      setTesting(false);
    }
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title>Network Diagnostics</Title>
        <Paragraph style={styles.description}>
          Use these tests to debug router connectivity issues.
        </Paragraph>
        
        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={testRouterConnection}
            loading={testing}
            disabled={testing}
            style={styles.button}
          >
            Test Router Connection
          </Button>
          
          <Button
            mode="outlined"
            onPress={testAuthentication}
            loading={testing}
            disabled={testing}
            style={styles.button}
          >
            Test Authentication
          </Button>
        </View>
        
        {lastTest && (
          <View style={styles.resultContainer}>
            <Paragraph style={[
              styles.resultText,
              { color: lastTest.success ? '#4CAF50' : '#f44336' }
            ]}>
              {lastTest.success ? '✅' : '❌'} {lastTest.message}
            </Paragraph>
          </View>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 16,
    elevation: 4,
  },
  description: {
    marginBottom: 16,
    color: '#666',
  },
  buttonContainer: {
    gap: 8,
  },
  button: {
    marginBottom: 8,
  },
  resultContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  resultText: {
    fontWeight: 'bold',
  },
});

export default NetworkTest;
