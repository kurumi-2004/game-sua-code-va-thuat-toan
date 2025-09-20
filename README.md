# Trò Chơi Sửa Code và Thuật Toán

Ứng dụng web giúp người chơi luyện tập kỹ năng sửa lỗi code và tối ưu thuật toán thông qua các bài tập thực hành.

## Tính Năng Chính

- **Hai chế độ chơi**: Sửa Code và Thuật Toán
- **Hệ thống đăng nhập/đăng ký**: Lưu trữ tiến trình người chơi
- **Lưu trữ theo IP**: Tự động lưu tiến trình ngay cả khi không đăng nhập
- **Nhiều màn chơi đa dạng**: Từ cơ bản đến nâng cao
- **Hệ thống gợi ý**: Hỗ trợ người chơi khi gặp khó khăn
- **Tính điểm thông minh**: Dựa trên thời gian và số lần sử dụng gợi ý
- **Giao diện thân thiện**: Thiết kế hiện đại, dễ sử dụng

## Cách Chơi

### Chế Độ Sửa Code
1. Chọn màn chơi từ danh sách
2. Đọc mô tả và yêu cầu của màn chơi
3. Sửa code để khắc phục lỗi
4. Nhấn "Chạy Code" để kiểm tra kết quả
5. Nếu cần, sử dụng "Gợi ý" để được hướng dẫn

### Chế Độ Thuật Toán
1. Chọn bài toán thuật toán từ danh sách
2. Đọc yêu cầu và ràng buộc của bài toán
3. Viết code để giải quyết bài toán
4. Nhấn "Chạy Code" để kiểm tra kết quả với các test case
5. Tối ưu thuật toán để đạt điểm cao hơn

## Cài Đặt và Chạy

```bash
# Cài đặt các thư viện cần thiết
pip install -r requirements.txt

# Chạy ứng dụng
python server.py
```

Sau khi chạy, truy cập ứng dụng tại: http://localhost:5000

## Đăng Nhập và Lưu Trữ

- **Đăng ký tài khoản**: Tạo tài khoản để lưu tiến trình
- **Đăng nhập**: Truy cập tiến trình đã lưu từ bất kỳ thiết bị nào
- **Lưu trữ theo IP**: Tự động lưu tiến trình ngay cả khi không đăng nhập

## Công Nghệ Sử Dụng

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Flask (Python)
- **Editor**: CodeMirror (nâng cao)
- **Syntax Highlighting**: Prism.js
- **Lưu trữ**: LocalStorage (client-side)

## Đóng Góp

Mọi đóng góp đều được hoan nghênh! Vui lòng tạo issue hoặc pull request để cải thiện ứng dụng.

## Giấy Phép

Dự án được phân phối dưới giấy phép MIT.