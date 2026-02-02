import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const SimpleButton = ({ title, onPress }) => {
  return (
    // PHẢI CÓ testID="btn" thì file test mới tìm thấy nút để bấm
    <TouchableOpacity testID="btn" onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 10,
    backgroundColor: '#007bff',
    borderRadius: 5,
  },
  text: {
    color: 'white',
    textAlign: 'center',
  },
});

export default SimpleButton;