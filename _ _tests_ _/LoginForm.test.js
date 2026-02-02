import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import LoginForm from '../src/LoginForm';

test('Hiển thị lỗi khi đăng nhập sai', () => {
  render(<LoginForm />);

  // Sửa đúng theo tiếng Việt trong file LoginForm.js
  const usernameInput = screen.getByPlaceholderText('Nhập tên đăng nhập');
  const passwordInput = screen.getByPlaceholderText('Nhập mật khẩu');
  const loginButton = screen.getByText('Đăng nhập');

  fireEvent.changeText(usernameInput, 'sai_user');
  fireEvent.changeText(passwordInput, 'sai_pass');
  fireEvent.press(loginButton);

  // Thông báo lỗi thì bạn đã viết đúng rồi
  expect(screen.getByText('Sai tài khoản hoặc mật khẩu')).toBeTruthy();
});
test('Hiển thị thông báo thành công khi nhập đúng admin', () => {
  render(<LoginForm />);

  const usernameInput = screen.getByTestId('username-input');
  const passwordInput = screen.getByTestId('password-input');
  const loginButton = screen.getByTestId('login-button');

  // Nhập đúng thông tin
  fireEvent.changeText(usernameInput, 'admin');
  fireEvent.changeText(passwordInput, '123456');
  fireEvent.press(loginButton);

  // Kiểm tra thông báo thành công
  expect(screen.getByText('Đăng nhập thành công!')).toBeTruthy();
});
test('Hiển thị thông báo thành công khi nhập đúng admin/123456', () => {
  render(<LoginForm />);

  const usernameInput = screen.getByTestId('username-input');
  const passwordInput = screen.getByTestId('password-input');
  const loginButton = screen.getByTestId('login-button');

  // Nhập thông tin chính xác
  fireEvent.changeText(usernameInput, 'admin');
  fireEvent.changeText(passwordInput, '123456');
  fireEvent.press(loginButton);

  // Kiểm tra thông báo thành công xuất hiện
  expect(screen.getByText('Đăng nhập thành công!')).toBeTruthy();
});