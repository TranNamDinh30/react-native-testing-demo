// 1. Import expect từ thư viện gốc của Jest
import { expect } from '@jest/globals';

// 2. Gán nó vào biến toàn cục (để file test nào cũng nhìn thấy)
global.expect = expect;

// 3. Cấu hình Mock cho Fetch API
import fetchMock from 'jest-fetch-mock';
fetchMock.enableMocks();

// Lưu ý: Tạm thời bỏ dòng "import ... extend-expect" vì nó gây xung đột
// khi expect chưa được khởi tạo kịp. Các bài test hiện tại của bạn
// chưa cần dùng đến nó nên có thể bỏ qua.