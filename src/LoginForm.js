import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === '123456') {
      setMessage('Đăng nhập thành công!');
    } else {
      setMessage('Sai tài khoản hoặc mật khẩu');
    }
  };

  return (
    <View style={styles.container}>
      {/* Ô nhập Username */}
      <TextInput
        testID="username-input"
        placeholder="Nhập tên đăng nhập"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />

      {/* Ô nhập Password */}
      <TextInput
        testID="password-input"
        placeholder="Nhập mật khẩu"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      {/* Nút Login */}
      <Button testID="login-button" title="Đăng nhập" onPress={handleLogin} />

      {/* Thông báo kết quả */}
      {message ? <Text testID="message-text">{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 8, borderRadius: 5 }
});

export default LoginForm;