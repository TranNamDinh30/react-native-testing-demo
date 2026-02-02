import React from 'react';
// 1. Phải import Text và ActivityIndicator từ react-native
import { Text, ActivityIndicator } from 'react-native';
import { useUser } from './hooks/useUser';

const Profile = () => {
  const { data, loading, error } = useUser();

  if (loading) return <ActivityIndicator testID="loading-indicator" />;
  if (error) return <Text>{error}</Text>;
  
  // 2. data?.name để tránh lỗi crash nếu data null
  return <Text>{data?.name}</Text>;
};

// 3. QUAN TRỌNG: Phải có dòng này để file test nhận được component
export default Profile;