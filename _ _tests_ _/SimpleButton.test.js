import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SimpleButton from '../src/SimpleButton';

test('SimpleButton shows title and responds to press', () => {
  // 1. Tạo một hàm giả lập để theo dõi sự kiện bấm
  const onPress = jest.fn(); 
  
  // 2. Render nút bấm ra màn hình ảo
  const { getByText, getByTestId } = render(
    <SimpleButton title="Click me" onPress={onPress} />
  );

  // 3. Kiểm tra xem chữ "Click me" có hiện lên không
  const textElement = getByText('Click me');
  expect(textElement).toBeTruthy(); 

  // 4. Tìm nút bấm thông qua testID="btn" (đã thêm ở file nguồn)
  const button = getByTestId('btn'); 
  
  // 5. Giả lập hành động bấm nút
  fireEvent.press(button);

  // 6. Kiểm tra xem hàm onPress có được gọi đúng 1 lần không
  expect(onPress).toHaveBeenCalledTimes(1);
});