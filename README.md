# NoTTeam v1.0
Web App quản lý lịch và cuộc hẹn theo nhóm, PWA, tiếng Việt. © 2026 Nguyen Duy Thien.
Bản độc lập từ Lịch Nhóm v2.3, **không có tên, lịch, tài khoản hoặc mật khẩu mặc định**.

## Cài đặt lần đầu
Bản này đã cấu hình Supabase Lich nhom và migration NoTTeam đã được chạy ngày 30/12/2026. Chỉ upload file lên repo notteam, bật Pages và cấu hình Google OAuth; không chạy lại SQL. Giữ nguyên Site URL của dự án chung, chỉ thêm URL redirect của NoTTeam.
1. Tạo repository GitHub mới (ví dụ `NoTTeam`), không ghi đè repo Lịch Nhóm đang chạy. Upload **các file trong ZIP vào thư mục gốc**; Settings → Pages → Deploy from a branch → main → /(root).
2. Tạo dự án Supabase mới (khuyến nghị nhất). Nếu đã chạm giới hạn dự án, có thể dùng chung dự án Lịch Nhóm **sau khi bạn chủ động chọn**, vì NoTTeam dùng schema `notteam_private` và RPC `nt_*` hoàn toàn khác. Không xóa dự án cũ, không chạy SQL reset, không đổi cấu hình Auth nếu một ứng dụng khác đang cần cấu hình đó.
3. Trong Supabase SQL Editor → New query, chạy toàn bộ `setup-notteam.sql`. Trang `NoTTeam-Thiet-Lap.html` có nút sao chép mã. Kết quả dự kiến: `NoTTeam v1.0: ready`. Không tải SQL hoặc trang thiết lập lên repository.
4. Lấy **Project URL** và **Publishable key** trong Connect / Project Settings → API Keys. Mở trang thiết lập ở máy, điền hai giá trị và tải `config.js` mới. Upload đè đúng file config.js vào repo. Tuyệt đối không dùng secret/service_role key.
5. Cấu hình Google OAuth theo hướng dẫn bên dưới. URL GitHub Pages thực tế của bạn là URL đăng nhập và redirect. Chỉ khi thiết lập xong thì nút Google hoạt động.

## Google OAuth (Admin)
- Vào Google Cloud Console: https://console.cloud.google.com/ → tạo/select project.
- Google Auth Platform: thiết lập Branding, Audience (External cho người dùng ngoài tổ chức), cấp phạm vi cơ bản openid, email và profile. Trong chế độ Testing thêm Gmail thử nghiệm; khi sẵn sàng phục vụ công chúng, xuất bản ứng dụng theo yêu cầu Google.
- Clients → Create client → Web application.
- Authorized JavaScript origins: origin của GitHub Pages, ví dụ `https://nodoto-pika.github.io` (không kèm tên repo).
- Authorized redirect URIs: sao chép **Callback URL** từ Supabase Google provider, dạng `https://PROJECT_REF.supabase.co/auth/v1/callback`. Không nhập địa chỉ GitHub Pages vào mục này.
- Supabase Authentication → Providers / Sign In → Google: Enable Google, điền OAuth Client ID và Client Secret vừa tạo **chỉ tại dashboard Supabase**. Không đẩy secret lên GitHub.
- Supabase Authentication → URL Configuration: Site URL = địa chỉ GitHub Pages mới của app, ví dụ `https://nodoto-pika.github.io/notteam/`. Redirect URLs: thêm chính xác URL production có dấu / cuối nếu dùng đường dẫn thư mục, và URL /index.html nếu cho người dùng mở trực tiếp file đó. Chỉ cho phép URL chính chủ. Bật Google signup. Với project dành riêng NoTTeam, tắt Email/password và anonymous sign-in, tắt các provider khác. Không tắt chung signup vì Admin Google cần tạo tài khoản lần đầu.
- Tài liệu chính thức: https://supabase.com/docs/guides/auth/social-sign-in/auth-google và https://supabase.com/docs/guides/auth/redirect-urls
- Thử trước trên Safari/Chrome thường. Trên PWA iPhone, nếu OAuth mở trình duyệt khác làm mất phiên PKCE, đăng nhập trong trình duyệt trước; có thể phải đăng nhập lại trong PWA.

## Sử dụng
- Admin: nhấn Tiếp tục với Google, chọn Gmail đã xác minh. Mỗi Gmail có một nhóm riêng; lần đầu vào nhóm hoàn toàn trống; không có mặc định admin/admin123.
- Vào Quản trị, đặt tên nhóm nếu muốn, thêm hồ sơ thành viên và cấp tài khoản Thành viên. Tên đăng nhập 1–40 ký tự chữ cái Latin/số/._-; mật khẩu ít nhất 10 ký tự và tối đa 72 byte. Sao chép mã nhóm và gửi riêng cho từng người cùng tên đăng nhập/mật khẩu. Mã nhóm 16 ký tự không thay thế mật khẩu.
- Thành viên: chọn Thành viên ở màn hình đăng nhập, nhập mã nhóm/tên đăng nhập/mật khẩu do Admin cấp. Không có chức năng tự đăng ký vai trò Admin bằng mật khẩu.
- Tất cả lịch rảnh/bận, lịch hẹn, ghi chú, lịch, danh bạ, thông báo, lịch sử và phân quyền vẫn như bản cũ. Mục “Lịch năm” đổi thành “Lịch”. Admin cấp quyền chỉnh sửa từng mục; lịch đã chốt chỉ Admin sửa. Khởi tạo quyền sửa như bản cũ.
- PWA lưu giao diện offline; dữ liệu và thay đổi chưa gửi chỉ lưu trong phiên tab/PWA đang đăng nhập. Đồng bộ lại trước khi đóng tab; dùng Đăng xuất, hoặc Thoát thiết bị & xóa dữ liệu tạm khi cần rời thiết bị offline. Không lưu nhóm lâu dài vào localStorage.
- Thông báo trong app, chưa có push màn hình khóa. Tên/model thiết bị tùy trình duyệt, không phải serial và không xác định chính xác phần cứng.

## Bảo mật và quyền riêng tư
- Một Gmail Admin → một workspace độc lập; thành viên dùng chung dữ liệu trong workspace do Admin cấp tài khoản. Hai workspace không thể xem/lấy/chỉnh dữ liệu của nhau qua API. Admin nhóm không phải Admin toàn hệ thống. Không có trang xem mọi nhóm.
- Tất cả bảng nằm trong schema riêng, bật RLS và thu hồi quyền trực tiếp từ anon/authenticated. RPC kiểm tra token và suy ra workspace từ account đã xác thực, không tin workspace ID gửi từ client. Lịch, ghi chú, danh bạ, tài khoản, nhật ký, quyền, thông báo và xác nhận sự kiện đều giới hạn theo workspace. Token 256-bit được lưu dưới dạng SHA-256; mật khẩu thành viên được bcrypt hash; có khóa khi sai mật khẩu nhiều lần. Phiên ứng dụng tối đa 7 ngày; phiên Admin gắn với một phiên Supabase Auth; không lưu access/refresh token Google trong web.
- Dữ liệu liên lạc và sinh nhật chia sẻ với thành viên nhóm: chỉ nhập khi có sự đồng ý phù hợp. Admin nhóm có thể xuất JSON, xóa thành viên và xóa tài khoản. Xóa tài khoản thu hồi phiên nhưng không tự xóa hồ sơ danh bạ (hai loại dữ liệu khác nhau).
- Không mã hóa đầu cuối; người có quyền quản trị dự án Supabase vẫn có khả năng truy cập DB. GitHub Pages/Supabase có thể ghi nhật ký vận hành. Giữ bí mật khóa quản trị; không dùng chung service role hoặc OAuth client secret. Không đưa dữ liệu nhóm, file backup, SQL test fixture, hay thông tin bí mật lên GitHub.
- Kiểm tra tích hợp hai Gmail và hai nhóm trước khi công khai. `test-isolation.sql` là bài kiểm tra DB cho **dự án staging riêng** sau khi chạy setup; dữ liệu thử được rollback, không chạy trên dự án production.
- Kiểm tra mock JavaScript đã qua. SQL được kiểm tra cấu trúc và phạm vi truy vấn; chưa triển khai hoặc xác minh Google OAuth thật. Đây chưa phải kiểm toán bảo mật độc lập. Khi mở cho nhiều người, cần kiểm thử thực tế, kiểm tra rate limits, Supabase Security Advisor và giám sát dung lượng/chi phí.
