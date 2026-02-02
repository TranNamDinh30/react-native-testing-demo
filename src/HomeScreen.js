import React from 'react';
import { View, Button, Text } from 'react-native';

// Component này nhận vào prop 'navigation' từ thư viện React Navigation
const HomeScreen = ({ navigation }) => {
  return (
    <View>
      <Text>Trang chủ</Text>
      <Button
        testID="go-details-btn"
        title="Xem chi tiết"
        // Khi bấm sẽ chuyển sang màn hình Details
        onPress={() => navigation.navigate('Details')}
      />
    </View>
  );
};

export default HomeScreen;