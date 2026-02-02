import { renderHook, waitFor } from '@testing-library/react-native';
import { useUser } from '../src/hooks/useUser';

// Giả lập hàm fetch toàn cục
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ name: 'Alice' }),
  })
);

test('Nên trả về dữ liệu thành công', async () => {
  const { result } = renderHook(() => useUser());

  // Đợi cho đến khi trạng thái loading từ true chuyển sang false
  await waitFor(() => expect(result.current.loading).toBe(false));

  expect(result.current.data.name).toBe('Alice');
  expect(result.current.error).toBeNull();
});
test('Nên trả về lỗi khi fetch thất bại', async () => {
  // Giả lập fetch trả về lỗi
  global.fetch = jest.fn(() => Promise.reject("Network error"));

  const { result } = renderHook(() => useUser());

  // Đợi hook xử lý xong (loading chuyển sang false)
  await waitFor(() => expect(result.current.loading).toBe(false));

  // Kiểm tra xem error đã có giá trị chưa (dòng 16-17)
  expect(result.current.error).toBeTruthy();
  expect(result.current.data).toBeNull();
});