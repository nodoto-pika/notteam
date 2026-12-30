# NoTTeam v3.0

Web app quản lý lịch, cuộc hẹn, ghi chú, liên lạc, thông báo và nhóm, hỗ trợ iOS, Android và máy tính. © 2026 NoTTeam.

## Sử dụng

- Đăng nhập tại [NoTTeam](https://nodoto-pika.github.io/notteam/). Tài khoản cá nhân dùng email, tên đăng nhập hoặc ID (dạng Nt - 000000), kèm mật khẩu. Bỏ trống mã nhóm. Tài khoản do trưởng nhóm cấp cần cả mã nhóm.
- Tạo tài khoản bằng email và xác minh email, hoặc đăng nhập Google/Facebook khi nhà cung cấp đã được thiết lập.
- Cài đặt tài khoản: tên hiển thị, ảnh đại diện và một lượt đổi tên đăng nhập duy nhất. Tên đăng nhập cá nhân không được trùng nhau.
- Tạo nhiều nhóm, chuyển nhóm, mời bằng ID/email, hoặc gửi yêu cầu bằng ID nhóm (NTG-...). Trưởng nhóm duyệt yêu cầu, quản lý quyền, kích thành viên, xóa nhóm của mình.
- Chủ ứng dụng và quản trị viên được chỉ định có trang Quản trị ứng dụng riêng. Chủ có thể thêm đồng chủ và quản trị viên; quản trị viên hỗ trợ người dùng không được tự cấp quyền chủ.

## Triển khai

Kho này là frontend GitHub Pages, dùng Supabase project hiện có và schema private dành riêng NoTTeam, API RPC kiểm tra quyền. Edge Function `notteam-account` phân giải ID/username phía server và xác thực qua Supabase Auth. Không lưu mật khẩu, khóa bí mật hoặc dữ liệu người dùng trong repo. Không chạy lại reset SQL trong môi trường đang sử dụng.

## Email quản trị

Email khóa/xóa/mở khóa được xếp hàng. Muốn gửi qua Brevo: xác minh địa chỉ gửi trong Brevo, tạo API key và lưu **chỉ trong Supabase Edge Functions Secrets** dưới tên `BREVO_API_KEY`; đặt `NT_MAIL_FROM` bằng địa chỉ gửi đã xác thực. Mở Quản trị ứng dụng → Email để gửi lại hàng đợi. Khi đã cấu hình, thao tác trên giao diện tự thử gửi email. Không đưa API key vào GitHub hay config.js.

## Quyền riêng tư

Dữ liệu nhóm được giới hạn theo vai trò và thành viên. Quản trị ứng dụng chỉ xem metadata phục vụ hỗ trợ và thống kê, không xem nội dung lịch riêng. Xóa tài khoản NoTTeam thu hồi quyền và phiên ứng dụng; danh tính xác thực dùng chung có thể vẫn được giữ. Hoạt động trực tuyến được ước tính từ tín hiệu truy cập trong 2 phút, không phải theo dõi thiết bị ngoài app. Không có mã hóa đầu cuối.

Liên hệ: support.notapp@gmail.com.
