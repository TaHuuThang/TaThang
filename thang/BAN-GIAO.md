# THANG – My Digital Universe: bàn giao

Trang: https://tahuuthang.github.io/TaThang/thang/ (GitHub Pages, nhánh `main`, thư mục `thang/`). Cập nhật lần cuối: 25/12/2026.

## Muốn sửa nội dung
Chỉ mở **`du-lieu.js`**, sửa chữ giữa hai dấu `" "`, lưu lại. Mục để trống sẽ tự ẩn hoặc hiện lời nhắn. Trang thật đổi sau khoảng 1 đến 10 phút.

| Muốn thêm | Sửa ở mục |
|---|---|
| Thành tựu | `thanhTuu` |
| Bài hát (tải .mp3 vào `nhac/`), nghệ sĩ, Spotify | `nhac`, `ngheSi`, `spotify` |
| Thiết bị công nghệ | `thietBi` |
| Rank và ID game | `game` |
| Lịch dạy trong tuần | `lichDay` |
| Nhắc việc, vinh danh 8A2 | `lop8A2` |
| Tiến độ cao học | `caoHoc.phanTram`, `chang` |
| Lịch đấu | `lichDau` |
| YouTube, email | `mangXaHoi` |
| Phiếu, đề PDF (tải vào `tai-lieu/`) | `taiLieu` |
| Dấu mốc | `hanhTrinh` |
| Từ tiếng Anh (20 bộ, mỗi bộ 10 từ, mỗi ngày một bộ) | `tiengAnh.tuVung` |

## Các tệp
- `index.html`: khung 9 không gian, biểu tượng, SEO.
- `giao-dien.css`: màu và bố cục. Mỗi không gian có một màu `--s`; nền sáng nằm dưới `[data-mau=sang]`.
- `ung-dung.js`: điều hướng, bản đồ, nhạc, học liệu, tìm nhanh, huy hiệu, liên hệ.
- `tro-choi.js`: sút phạt, 60 giây, săn tọa độ, cân phương trình, hai tam giác bằng nhau, đố vui bóng đá, máy vẽ đồ thị, máy học. Chỉ tải khi mở không gian cần tới. Câu đố bóng đá nằm trong hàm `doVui`.
- `sw.js`: giúp mở trang khi mất mạng (không lưu nhạc). Cách gỡ ghi ngay đầu tệp.
- `nhac/`: 12 bài ghép từ nhạc CC0 của Abstraction trong `../nhac/`.

Sửa tệp .css hoặc .js thì đổi luôn số `?v=...` của tệp đó (trong `index.html`; riêng `tro-choi.js` nằm trong `ung-dung.js`) để trình duyệt lấy bản mới.

## Quy tắc cần giữ
- Không đụng vào tệp của THANG MATH STUDIO ở gốc kho.
- Không thêm nút giả, số liệu bịa hay nhạc không có quyền dùng.
- Link cũ `#lam-viec`, `#giai-tri` vẫn phải chạy. Giữ cả nền sáng lẫn nền tối.
- Mỗi lần sửa: thử 390, 820, 1440 px, cả hai nền; kiểm tra bàn phím và tương phản chữ.

## Việc nên làm tiếp
1. Thử trên iPhone và iPad thật: phát nhạc khi khóa màn hình, kéo bản đồ, mở Messenger. (Đã thử trên lõi WebKit 2.52: hiển thị, chuyển trang và phát nhạc đều chạy.)
2. 7 phiếu và đề đã công khai dạng PDF. 14 KHBG vẫn là link Drive riêng: chờ chủ trang quyết định công khai hay ẩn. Trước khi đăng tài liệu mới, kiểm tra tên học sinh, đáp án và link ẩn trong PDF.
3. Điền dữ liệu còn trống trong bảng trên.
4. Thêm video bài giảng vào `taiLieu`. Muốn thêm trình chiếu cho khối mới: gắn `data-chieu="id-khối"` vào một nút.

## Prompt cho phiên sau
> Tiếp tục nâng cấp trang https://tahuuthang.github.io/TaThang/thang/ (kho TaHuuThang/TaThang, thư mục thang/). Đọc thang/BAN-GIAO.md trước, giữ các quy tắc trong đó, rồi làm lần lượt mục "Việc nên làm tiếp". Tự kiểm tra ở cỡ điện thoại, máy tính bảng, máy tính với cả hai nền, sau đó đưa lên GitHub và cập nhật lại tệp bàn giao.
