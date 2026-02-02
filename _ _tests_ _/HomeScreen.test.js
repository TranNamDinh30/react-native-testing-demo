import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../src/HomeScreen';

test('Clicking button navigates to Details screen', () => {
  // 1. Tạo một object giả lập (Mock) cho navigation
  const mockNavigation = {
    navigate: jest.fn(), // Hàm giả để theo dõi
  };

  // 2. Render màn hình Home và truyền navigation giả vào
  const { getByTestId } = render(<HomeScreen navigation={mockNavigation} />);

  // 3. Tìm nút bấm và bấm nó
  const button = getByTestId('go-details-btn');
  fireEvent.press(button);

  // 4. KIỂM TRA QUAN TRỌNG:
  // Xem hàm navigate có được gọi với tham số 'Details' không?
  expect(mockNavigation.navigate).toHaveBeenCalledWith('Details');
});