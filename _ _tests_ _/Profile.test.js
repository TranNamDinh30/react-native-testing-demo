import React from 'react';
import { render, screen, cleanup } from '@testing-library/react-native';
import Profile from '../src/Profile';
import * as useUserModule from '../src/hooks/useUser'; // Import toàn bộ module để spy

afterEach(cleanup);

test('Nâng cao: Hiển thị tên khi Hook trả về dữ liệu thành công', () => {
  // Mock hook trả về trạng thái Success
  jest.spyOn(useUserModule, 'useUser').mockReturnValue({
    data: { name: 'Alice' },
    loading: false,
    error: null,
  });

  render(<Profile />);

  // Kiểm tra xem tên 'Alice' có xuất hiện không
  expect(screen.getByText('Alice')).toBeTruthy();
});

test('Nâng cao: Hiển thị lỗi khi Hook báo lỗi', () => {
  // Mock hook trả về trạng thái Error
  jest.spyOn(useUserModule, 'useUser').mockReturnValue({
    data: null,
    loading: false,
    error: 'Lỗi API',
  });

  render(<Profile />);

  expect(screen.getByText('Lỗi API')).toBeTruthy();
});
test('Hiển thị trình tải khi Hook đang loading', () => {
  // 1. Sử dụng spyOn giống như test case Error ở trên
  jest.spyOn(useUserModule, 'useUser').mockReturnValue({
    data: null,
    loading: true, // Giả lập trạng thái đang tải
    error: null,
  });

  render(<Profile />);

  // 2. Kiểm tra ActivityIndicator qua testID
  expect(screen.getByTestId('loading-indicator')).toBeTruthy();
});