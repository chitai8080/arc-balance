Bạn là một AI coding agent. Hãy xây dựng giao diện web Unified Balance theo hướng dẫn App Kit tại link sau:
https://docs.arc.io/app-kit/unified-balance

Mục tiêu:
- Chỉ làm frontend (không viết backend server, không tạo API riêng).
- Dùng App Kit của Circle để triển khai luồng Unified Balance theo đúng docs.
- Tạo duy nhất 1 màn hình đơn giản, gọn, dễ dùng.

Yêu cầu chức năng bắt buộc:
1. Kết nối ví (Connect Wallet).
2. Ngắt kết nối ví (Disconnect Wallet).
3. Hiển thị số dư USDC khả dụng:
	- Số dư ví theo chain nguồn đang chọn.
	- Số dư Unified Balance hiện tại (nếu SDK hỗ trợ truy vấn trực tiếp).
4. Có form thao tác Unified Balance cơ bản trên cùng màn hình:
	- Form Deposit into Unified Balance:
		- Chọn chain nguồn.
		- Nhập số lượng USDC.
		- Nút Deposit.
	- Form Spend from Unified Balance:
		- Chọn chain đích.
		- Nhập địa chỉ nhận (recipient address).
		- Nhập số lượng USDC.
		- Nút Spend.
5. Hiển thị trạng thái giao dịch theo từng bước nếu SDK trả về (ví dụ: approve, deposit, burn, fetchAttestation, mint, completed).
6. Sau mỗi thao tác Deposit/Spend thành công, tự động refresh số dư ví và Unified Balance.

Ràng buộc kỹ thuật:
- Chỉ frontend, không thêm backend.
- Sử dụng package chính: @circle-fin/app-kit.
- Ưu tiên adapter frontend/browser wallet phù hợp với docs App Kit Unified Balance.
- Luồng chính cần bám theo API Unified Balance của SDK (ưu tiên các hàm như deposit, spend và hàm đọc balance nếu có trong phiên bản SDK đang dùng).
- Code tách rõ component, tránh dồn toàn bộ logic vào một file duy nhất.
- Có xử lý state loading, error, success rõ ràng cho từng action (connect, deposit, spend, refresh balance).
- UI text phải dùng tiếng Anh.

Yêu cầu UI/UX:
- Một trang duy nhất.
- Bố cục tối giản: vùng kết nối ví + vùng thông tin số dư + vùng Deposit + vùng Spend + vùng log trạng thái.
- Responsive cơ bản cho desktop và mobile.
- Không cần thiết kế phức tạp.

Kết quả đầu ra mong muốn:
1. Mã nguồn frontend chạy được.
2. Hướng dẫn chạy ngắn gọn (install + run).
3. Danh sách biến môi trường cần thiết (nếu có) và cách cấu hình tối thiểu.
4. Nêu rõ phần nào đang mock (nếu có) và phần nào đã hoạt động thật theo ví người dùng.
5. Nêu rõ giới hạn hiện tại nếu một số bước phụ thuộc chain/testnet hoặc giới hạn của browser wallet adapter.

Tiêu chí hoàn thành:
- Người dùng có thể connect/disconnect ví.
- Người dùng thấy được số dư ví và Unified Balance (hoặc thông báo rõ nếu SDK/adapter không hỗ trợ đọc trực tiếp).
- Người dùng thao tác Deposit và Spend ngay trên một màn hình.
- Có log trạng thái giao dịch để theo dõi tiến trình.
- Không có backend code.
