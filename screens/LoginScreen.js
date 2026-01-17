import { View, Text, Button, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');

    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    if (username === 'admin' && password === 'admin') {
      navigation.replace('MainDrawer');
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back 💗</Text>
      <Text style={styles.subtitle}>Login to continue</Text>
      <Text style={styles.subtitle}><b>Username:</b></Text>
      <TextInput
        placeholder="Username"
        type="text"
        placeholderTextColor="#d16ba5"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />
    <Text style={styles.subtitle}><b>Password:</b></Text>
      <TextInput
        placeholder="Password"
        placeholderTextColor="#d16ba5"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    justifyContent: 'center',
    padding: 24,
    alignItems:'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c2185b',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#ad1457',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#f8bbd0',
    width:'50%',
    justifyContent: 'center',
  },
  error: {
    color: '#b00020',
    marginBottom: 10,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#ec407a',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    width:'30%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
