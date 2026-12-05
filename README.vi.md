# BDCU

[English](README.md) | Tiếng Việt

BDCU là nơi vận hành một cộng đồng trên web: website, sự kiện, bài viết, khóa học, form, email và thành viên. Plugin này cho phép trợ lý AI của bạn làm việc trong cộng đồng BDCU của bạn. Plugin kết nối trợ lý với BDCU tại https://mcp.bdcu.vn và bổ sung các skill hướng dẫn trợ lý lập kế hoạch và viết nội dung cùng bạn theo từng bước.

## Bạn có thể làm gì

- Dựng landing page, trang sự kiện hoặc trang chủ cho website của cộng đồng.
- Tạo, định giá và lên lịch sự kiện, kèm lựa chọn tham gia và số lượng người tham gia.
- Viết và lên lịch bài viết, bài tổng kết sự kiện.
- Thiết kế và định giá khóa học, gói coach và sản phẩm số.
- Tạo form khảo sát, form đăng ký, có hoặc không có thanh toán.
- Soạn và gửi email chiến dịch, thiết lập tự động hóa như email chào mừng hoặc email nhắc lịch.
- Thiết lập hạng thành viên, hồ sơ cộng đồng và các space.

## Cài đặt

Dùng cho Claude Code. Plugin đã bao gồm connector.

```
claude plugin marketplace add bdcu/skills
claude plugin install bdcu@bdcu
```

## Cập nhật

Cập nhật danh mục của marketplace, sau đó cập nhật plugin. Khởi động lại Claude Code để skill và connector mới có hiệu lực.

```
claude plugin marketplace update bdcu
claude plugin update bdcu@bdcu
```

## Kiểm tra phiên bản và gỡ cài đặt

Kiểm tra phiên bản đang cài:

```
claude plugin list
```

Gỡ plugin:

```
claude plugin uninstall bdcu@bdcu
```

## Agent khác

Chép các thư mục trong `skills/` vào nơi agent của bạn đọc skills (`.agents/skills`, `.cursor/skills`, `.github/skills` hoặc `~/.gemini/skills`), sau đó thêm connector tại https://mcp.bdcu.vn. Các skill theo chuẩn mở tại agentskills.io.

Lệnh thêm connector:

Claude Code (khi không dùng plugin):

```
claude mcp add --transport http bdcu https://mcp.bdcu.vn --scope user
```

Codex (thêm rồi đăng nhập):

```
codex mcp add bdcu --url https://mcp.bdcu.vn
codex mcp login bdcu
```

Gemini CLI:

```
gemini mcp add --transport http bdcu https://mcp.bdcu.vn
```

## Cách hoạt động

Đăng nhập BDCU ở lần kết nối đầu tiên, sau đó chọn cộng đồng cần làm việc. Trợ lý đọc dữ liệu của cộng đồng đó và lưu bản nháp. Website chỉ thay đổi với công chúng khi bạn chọn Xuất bản trong trình dựng website.

Trợ lý hỏi xác nhận trước khi công khai nội dung, gửi cho thành viên, bật một tự động hóa hoặc thực hiện thao tác liên quan đến thanh toán. Trợ lý chỉ dùng dữ liệu thật của cộng đồng và không tự đặt giá, tên hay lời chứng thực. Nội dung thành viên và khách truy cập đọc được viết bằng tiếng Việt.

Bạn có thể ngắt kết nối bất kỳ lúc nào trong tài khoản BDCU.

## Việc thực hiện trong BDCU Portal

Thành viên và vai trò, tài khoản thanh toán, tài chính, gói sử dụng, tên miền, tải file lên và xóa nội dung do bạn thực hiện trong BDCU Portal. Trợ lý chỉ rõ vị trí thực hiện.

## Skills

- bdcu-automation: Thiết lập tự động hóa: chọn mẫu, soạn email và chỉ bật sau khi người dùng đồng ý. Dùng cho email nhắc lịch, cảm ơn và chào mừng do hệ thống gửi.
- bdcu-club-setup: Tạo cộng đồng hoặc thiết lập hồ sơ, liên kết, giao diện, space và chuyên mục bài viết. Đọc cài đặt trước và hỏi xác nhận khi đổi tên, mã ngắn, địa chỉ hoặc loại cộng đồng.
- bdcu-common-rules: Quy tắc chung cho mọi tác vụ tạo hoặc chỉnh sửa nội dung cộng đồng: chỉ dùng dữ liệu thật, hỏi xác nhận một lần, chỉ lưu bản nháp và luôn kết thúc bằng bước tiếp theo. Dùng cùng skill của tác vụ.
- bdcu-email-campaign: Soạn và gửi email chiến dịch: chọn đối tượng nhận, soạn nội dung, gửi thử và chỉ gửi thật sau khi người dùng xác nhận số lượng người nhận. Dùng cho bản tin và thông báo.
- bdcu-event-writing: Tạo, định giá và công khai sự kiện: thông tin, mô tả, lựa chọn tham gia kèm giá và kiểm tra cấu trúc. Chỉ công khai sau khi người dùng đồng ý.
- bdcu-form-writing: Tạo và đưa form lên: thiết kế câu hỏi, thanh toán nếu có, kiểm tra cấu trúc và chỉ xuất bản sau khi người dùng đồng ý. Dùng cho form khảo sát, đăng ký và đăng ký sự kiện.
- bdcu-landing-page: Tạo hoặc dựng lại landing page, trang sự kiện hoặc trang chủ bằng HTML: brief, thông điệp, chấm điểm theo bộ tiêu chí, xem trước trong cuộc trò chuyện và nhập vào website dưới dạng bản nháp.
- bdcu-membership: Thiết lập hạng thành viên: giá, thời hạn, quyền lợi, mở bán hoặc lưu trữ. Không tự đặt giá và hỏi xác nhận trước khi mở bán.
- bdcu-post-writing: Viết, chỉnh sửa, lên lịch và xuất bản bài viết: tổng kết sự kiện, hướng dẫn hoặc thông báo. Dùng dữ kiện thật, chuyên mục theo space và ảnh minh họa; chỉ xuất bản sau khi người dùng đồng ý.
- bdcu-product-writing: Thiết kế, định giá và mở bán khóa học, gói coach hoặc sản phẩm số: lưu, kiểm tra cấu trúc, trao đổi về giá và chỉ mở bán sau khi người dùng đồng ý.
- bdcu-vietnamese-writing: Viết nội dung tiếng Việt cho cộng đồng: câu ngắn, lợi ích trước, thuật ngữ BDCU cố định. Dùng cho trang, bài viết, mô tả sự kiện và nhãn nút.

## Liên kết

- Hướng dẫn thiết lập: https://docs.bdcu.vn/docs/ai-connect/setup
- Hỗ trợ: hello@bdcu.vn hoặc https://bdcu.vn/contact
- Chính sách quyền riêng tư: https://bdcu.vn/privacy
- Điều khoản sử dụng: https://bdcu.vn/terms
