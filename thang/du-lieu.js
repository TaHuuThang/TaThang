/* ╔══════════════════════════════════════════════════════════════╗
   ║  DATA_CONFIG: CHỈ CẦN SỬA CHỮ TRONG KHỐI NÀY                 ║
   ║  • Sửa phần nằm giữa hai dấu " "                             ║
   ║  • link: ""  → nút sẽ báo "chưa gắn link" cho đến khi bạn điền║
   ║  • anh: ""   → dùng hình vẽ sẵn; có ảnh thì ghi "ten-anh.jpg" ║
   ╚══════════════════════════════════════════════════════════════╝ */
const DATA_CONFIG = {

  // ---------- GIỚI THIỆU ----------
  anhDaiDien: "chan-dung.webp",   // đổi ảnh: tải ảnh mới lên cùng thư mục rồi ghi tên file vào đây
  soAo: "#10",
  vaiTro: ["Giáo viên Toán THCS", "GVCN 8A2", "Cao học ĐH Hải Phòng", "TikTok Creator", "Culé & Gamer"],

  // ---------- WEB CỦA MÌNH (hinh: "hoc" | "game") ----------
  webCuaMinh: [
    { ten: "THANG MATH LEARNING", mota: "Tự học Toán 8 theo sách Kết nối tri thức: 74 bài học, 1.622 câu hỏi luyện tập, có thử thách và huy hiệu.", nut: "Vào học", hinh: "hoc", link: "https://tahuuthang.github.io/math-learning/" },
    { ten: "THANG MATH STUDIO", mota: "8 trò chơi Toán cho lớp học và THANG ARENA, đấu trường trực tuyến vào phòng bằng mã PIN.", nut: "Mở studio", hinh: "game", link: "https://tahuuthang.github.io/TaThang/" }
  ],

  // ---------- MY PROFILE: thành tựu ----------
  // Mỗi dòng: { nam: "2026", ten: "Tên thành tựu", mota: "Nơi trao hoặc ghi chú" }. Trống thì tự ẩn.
  thanhTuu: [],

  // ---------- MY WORKSPACE ----------
  duAn: [
    { ten: "THANG MATH STUDIO", mota: "Bộ trò chơi Toán cho lớp học kèm THANG ARENA, đấu trường trực tuyến nhiều người chơi. Học sinh vào phòng bằng mã PIN, máy chiếu có nhạc và bục trao giải.", so: [["8", "trò chơi"], ["1.26", "phiên bản"]], ky: ["React", "Supabase", "Service worker", "Web Audio"], link: "https://tahuuthang.github.io/TaThang/", ma: "https://github.com/TaHuuThang/TaThang" },
    { ten: "THANG MATH LEARNING", mota: "Nền tảng tự học Toán 8 theo sách Kết nối tri thức. Có bản chạy máy chủ cho trường và bản HTML mở thẳng không cần mạng.", so: [["74", "bài học"], ["1.622", "câu hỏi"]], ky: ["React 19", "TypeScript", "Node.js", "PostgreSQL", "KaTeX"], link: "https://tahuuthang.github.io/math-learning/", ma: "https://github.com/TaHuuThang/math-learning" },
    { ten: "My Digital Universe", mota: "Chính trang bạn đang xem. Viết tay bằng HTML, CSS và JavaScript, không dùng thư viện ngoài.", so: [["9", "không gian"], ["0", "thư viện ngoài"]], ky: ["HTML", "CSS", "JavaScript", "SVG", "Canvas"], link: "", ma: "https://github.com/TaHuuThang/TaThang/tree/main/thang" }
  ],
  khoGitHub: "TaHuuThang/TaThang",   // web tự lấy các lần cập nhật mới nhất của kho này

  // ---------- MY MUSIC ----------
  // Muốn thêm bài: tải file .mp3 vào thư mục nhac/ rồi thêm một dòng. Chỉ đăng nhạc bạn có quyền sử dụng.
  // hinh: ba số tạo ra bìa, mỗi bìa là một đồ thị; dai: số giây
  nhac: [
    { ma: "lift-you-up", ten: "Lift You Up", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Hành trình vũ trụ", dai: 100, mau: "#5B8DEF", hinh: [5, 2, 1], loai: "soi" },
    { ma: "distant-skyline", ten: "Distant Skyline", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Mật mã cổ", dai: 97, mau: "#3FB6A8", hinh: [3, 4, 0], loai: "em" },
    { ma: "workshop", ten: "Workshop", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Thư viện cổ bí ẩn", dai: 90, mau: "#C98B4B", hinh: [7, 3, 1], loai: "em" },
    { ma: "never-miss", ten: "Never Miss", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Thành trì phòng thủ", dai: 82, mau: "#E2574C", hinh: [4, 1, 0], loai: "soi" },
    { ma: "sugar-rush", ten: "Sugar Rush", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Đường đua tốc độ", dai: 102, mau: "#F06FA7", hinh: [8, 3, 1], loai: "soi" },
    { ma: "forbidden-luxuries", ten: "Forbidden Luxuries", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Đại chiến các đội", dai: 86, mau: "#D9A520", hinh: [5, 4, 0], loai: "soi" },
    { ma: "schmoovin", ten: "Schmoovin", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Thành phố nhộn nhịp", dai: 101, mau: "#6FBF4B", hinh: [6, 5, 1], loai: "em" },
    { ma: "cloak-of-darkness", ten: "Cloak of Darkness", nguoi: "Abstraction", album: "Tám trò chơi", ghi: "Trận chiến với Rồng", dai: 82, mau: "#8B93A8", hinh: [9, 4, 0], loai: "soi" },
    { ma: "super-retro-lounge", ten: "Super Retro Lounge", nguoi: "Abstraction", album: "THANG ARENA", ghi: "Phòng chờ", dai: 96, mau: "#E88A3C", hinh: [2, 3, 1], loai: "em" },
    { ma: "crushing-it", ten: "Crushing It", nguoi: "Abstraction", album: "THANG ARENA", ghi: "Lúc trả lời", dai: 92, mau: "#C2355B", hinh: [7, 2, 0], loai: "soi" },
    { ma: "sunburn", ten: "Sunburn", nguoi: "Abstraction", album: "THANG ARENA", ghi: "Bảng xếp hạng", dai: 87, mau: "#F2B632", hinh: [12, 5, 1], loai: "soi" },
    { ma: "have-a-great-summer", ten: "Have A Great Summer", nguoi: "Abstraction", album: "THANG ARENA", ghi: "Bục vinh quang", dai: 96, mau: "#3E9BDC", hinh: [3, 2, 0], loai: "em" }
  ],
  // Nghệ sĩ yêu thích: { ten: "Tên nghệ sĩ", link: "https://open.spotify.com/artist/..." }. Trống thì tự ẩn.
  ngheSi: [],
  // Playlist Spotify của bạn: dán link chia sẻ, ví dụ "https://open.spotify.com/playlist/...". Trống thì tự ẩn.
  spotify: [],

  // ---------- MY COLLECTION: thiết bị ----------
  // { ten: "Tên máy", mota: "Dùng để làm gì", anh: "ten-anh.jpg" }. Trống thì tự ẩn.
  thietBi: [],

  // ---------- MY JOURNEY ----------
  // loai: "hoc" | "viec" | "san-pham". Mới nhất để trên cùng.
  hanhTrinh: [
    { luc: "25/12/2026", loai: "san-pham", ten: "Mở My Digital Universe", mota: "Trang cá nhân lên GitHub và thành chín không gian." },
    { luc: "24/12/2026", loai: "san-pham", ten: "THANG MATH STUDIO 1.26", mota: "THANG ARENA có nhạc nền suốt phiên trên máy chiếu." },
    { luc: "23/12/2026", loai: "san-pham", ten: "12 con giáp vào sân", mota: "Học sinh chọn nhân vật, tự đặt tên và lên bục trao giải." },
    { luc: "14/12/2026", loai: "san-pham", ten: "Nhạc cho 8 trò chơi", mota: "Bản 1.20 có nhạc nền thu âm kiểu game show." },
    { luc: "28/11/2026", loai: "san-pham", ten: "Vào phòng bằng điện thoại", mota: "Học sinh nhập mã PIN là vào trận, không cần cài gì." },
    { luc: "27/11/2026", loai: "san-pham", ten: "THANG ARENA ra đời", mota: "Đấu trường Toán học thi đấu trực tuyến nhiều người." },
    { luc: "26/10/2026", loai: "san-pham", ten: "Dòng code đầu tiên lên GitHub", mota: "Bản đầu của THANG MATH STUDIO." },
    { luc: "Năm học 2026–2027", loai: "viec", ten: "Chủ nhiệm lớp 8A2", mota: "Giáo viên Toán tại Trường THCS Bạch Đằng, Hải Phòng." },
    { luc: "Đang học", loai: "hoc", ten: "Cao học tại Đại học Hải Phòng", mota: "PP & LL dạy học Toán THPT, lớp K10A." }
  ],

  // ---------- TÀI LIỆU TOÁN (lop: 6, 7, 8 hoặc 9) ----------
  taiLieu: {
    "Đề ôn tập (6–9)": [
      { lop: 8, ten: "Phiếu ôn tập kiểm tra 15 phút", mota: "Toán 8", link: "https://claude.ai/artifact/NNqhSjzzhPBrPL2cY9ZPNL" },
      { lop: 8, ten: "Đề thi thử HSG Toán bằng tiếng Anh", mota: "Đề số 1", link: "https://claude.ai/artifact/QkokS82x9o1mVDe3UvaDiz" }
    ],
    "Phiếu bài tập": [
      { lop: 7, ten: "Ba trường hợp bằng nhau của tam giác", mota: "Hình học 7", link: "https://claude.ai/artifact/VWkkQDXM52dvDJqLiZ7BAf" },
      { lop: 8, ten: "7 hằng đẳng thức đáng nhớ", mota: "Đại số 8", link: "https://claude.ai/artifact/Y1PnKsZ14fwDNWECwPXESM" },
      { lop: 8, ten: "Phân tích đa thức thành nhân tử", mota: "Đại số 8", link: "https://claude.ai/artifact/ANrQQy5wiyrDWTVLo3HQFt" },
      { lop: 8, ten: "Định lí Thalès trong tam giác", mota: "Hình học 8", link: "https://claude.ai/artifact/FNKCnYMLFvf5jo3UUZuDri" },
      { lop: 9, ten: "Phương trình bậc hai, ứng dụng định lí Viète", mota: "Đại số 9", link: "https://claude.ai/artifact/2XTiRRNVPbZtrXyW3w5cbq" }
    ],
    "KHBG": [
      { lop: 7, ten: "Thứ tự thực hiện phép tính", mota: "Tiết 12, 13, Bài 4", link: "https://drive.google.com/file/d/1V80xWAKB1efmazg-AwUyFgfSjItv_JlG/view" },
      { lop: 8, ten: "Đơn thức", mota: "Đại số, tiết 1, 2", link: "https://drive.google.com/file/d/1OF1ri6tiACjfb4D5tMd2IKa7OgdZkMjN/view" },
      { lop: 8, ten: "Luyện tập chung", mota: "Đại số, tiết 11, 12", link: "https://drive.google.com/file/d/1Bj7fsA2GAUdrtR5bhUUldPEId_rXFU_w/view" },
      { lop: 8, ten: "Bài tập cuối chương I", mota: "Đại số, tiết 13", link: "https://drive.google.com/file/d/1rh2jwjSoEIhrxJbViGYoPIr6E1POmpBR/view" },
      { lop: 8, ten: "Hiệu hai bình phương", mota: "Đại số, tiết 29, 30, Bài 6", link: "https://drive.google.com/file/d/1HeH8G5at39Q2iHkz9CZOKhVNNXUPZa80/view" },
      { lop: 8, ten: "Lập phương của một tổng, một hiệu", mota: "Đại số, tiết 31, 32, Bài 7", link: "https://drive.google.com/file/d/1P9fsvowiG5Pduf4HmiwbIZvWjPoPMyz4/view" },
      { lop: 8, ten: "Ôn tập giữa kì I", mota: "Đại số, tiết 34", link: "https://drive.google.com/file/d/1Fpr8zOAoU34O2C1Gh38eOgk5Qw3j9rST/view" },
      { lop: 8, ten: "Tứ giác", mota: "Hình học, tiết 14, Bài 10", link: "https://drive.google.com/file/d/1wS1Y17Irotj5ZY5TEbs2RIBKdH31K88u/view" },
      { lop: 8, ten: "Hình thang cân", mota: "Hình học, tiết 15, 16, Bài 11", link: "https://drive.google.com/file/d/1qaoc2Ud8mktUjeUtugd3UAhVqMp5XWlU/view" },
      { lop: 8, ten: "Luyện tập tứ giác và hình thang cân", mota: "Hình học, tiết 17", link: "https://drive.google.com/file/d/15sUtXWz4qtLAGVV6pJS_zv0Foft-KBO2/view" },
      { lop: 8, ten: "Hình bình hành", mota: "Hình học, tiết 18 đến 20, Bài 12", link: "https://drive.google.com/file/d/1qTN3y5eP-2_cG3Yr4DAEGv9uNclcAciQ/view" },
      { lop: 8, ten: "Luyện tập chung", mota: "Hình học, tiết 21, 22", link: "https://drive.google.com/file/d/12q2mQPb1ue76X7skdmVeSsuVqym8ecJp/view" },
      { lop: 8, ten: "Hình chữ nhật", mota: "Hình học, tiết 23, Bài 13", link: "https://drive.google.com/file/d/1MW8af3Dqt7sBRLVDav_VbgHciuRNz4X5/view" },
      { lop: 8, ten: "Luyện tập chung", mota: "Hình học, tiết 26, 27", link: "https://drive.google.com/file/d/1cNgz6YUxoRXQVIAOBr0R5nbokuzsISD7/view" }
    ],
    // Ví dụ một dòng: { lop: 8, ten: "Định lí Thalès", mota: "Hình học 8", link: "https://..." }
    "Video bài giảng": []
  },

  // ---------- BẢNG TIN LỚP 8A2 ----------
  // Để trống thì khối này tự ẩn. Mẫu thời khóa biểu: "Thứ 2": ["Chào cờ", "Toán"],
  lop8A2: {
    thoiKhoaBieu: {},
    nhacViec: [],   // { han: "Thứ 2", viec: "Nộp phiếu bài tập" }
    vinhDanh: []    // { ten: "Minh Anh", lydo: "Tiến bộ môn Toán" }, chỉ ghi tên gọi
  },

  // ---------- CAO HỌC ----------
  caoHoc: {
    truong: "Đại học Hải Phòng",
    lop: "PP & LL dạy học Toán THPT, lớp K10A",
    phanTram: null,   // điền số thật, ví dụ 45. Để null thì khối này ẩn
    chang: [
      { ten: "Học phần chung", xong: false },
      { ten: "Học phần chuyên ngành", xong: false },
      { ten: "Luận văn", xong: false },
      { ten: "Bảo vệ", xong: false }
    ]
  },

  // ---------- TIẾNG ANH ----------
  tiengAnh: {
    chuoiNgay: 0,          // số ngày liên tiếp hiện có
    // Mỗi nhóm 3 từ là một ngày, web tự xoay vòng theo ngày
    tuVung: [
      [ { tu: "persevere", am: "/ˌpɜːsɪˈvɪə/", nghia: "kiên trì", vidu: "She persevered until the last problem was solved.", dich: "Cô ấy kiên trì đến khi giải xong bài cuối cùng." },
        { tu: "figure out", am: "/ˈfɪɡər aʊt/", nghia: "tìm ra, hiểu ra", vidu: "Let's figure out the pattern together.", dich: "Cùng nhau tìm ra quy luật nhé." },
        { tu: "Does that make sense?", am: "", nghia: "Các em hiểu chứ?", vidu: "We move x to the left side. Does that make sense?", dich: "Ta chuyển x sang vế trái. Các em hiểu chứ?" } ],
      [ { tu: "equation", am: "/ɪˈkweɪʒn/", nghia: "phương trình", vidu: "This equation has two solutions.", dich: "Phương trình này có hai nghiệm." },
        { tu: "keep up with", am: "/kiːp ʌp wɪð/", nghia: "theo kịp", vidu: "I read every night to keep up with the class.", dich: "Tối nào mình cũng đọc để theo kịp lớp." },
        { tu: "Take your time.", am: "", nghia: "Cứ từ từ nhé.", vidu: "Take your time. There is no rush.", dich: "Cứ từ từ nhé, không phải vội." } ],
      [ { tu: "parallel", am: "/ˈpærəlel/", nghia: "song song", vidu: "These two lines are parallel.", dich: "Hai đường thẳng này song song." },
        { tu: "encourage", am: "/ɪnˈkʌrɪdʒ/", nghia: "khích lệ", vidu: "A good teacher encourages questions.", dich: "Giáo viên giỏi khích lệ học sinh đặt câu hỏi." },
        { tu: "I'm working on it.", am: "", nghia: "Mình đang làm đây.", vidu: "My thesis? I'm working on it.", dich: "Luận văn à? Mình đang làm đây." } ],
      [ { tu: "assist", am: "/əˈsɪst/", nghia: "kiến tạo; hỗ trợ", vidu: "He finished the season with ten assists.", dich: "Anh ấy kết thúc mùa giải với mười kiến tạo." },
        { tu: "come from behind", am: "/kʌm frəm bɪˈhaɪnd/", nghia: "lội ngược dòng", vidu: "Barça came from behind to win.", dich: "Barça lội ngược dòng giành chiến thắng." },
        { tu: "Practice makes perfect.", am: "", nghia: "Có công mài sắt, có ngày nên kim.", vidu: "Do one more exercise. Practice makes perfect.", dich: "Làm thêm một bài nữa nhé, luyện nhiều sẽ giỏi." } ]
    ]
  },

  // ---------- TIKTOK (link: "" → bấm vào sẽ mở kênh; có link video thì dán vào) ----------
  tiktok: [
    { chuDe: "Xem trên kênh", ten: "Chuyện bóng đá", link: "", anh: "" },
    { chuDe: "Xem trên kênh", ten: "Chuyện học sinh cấp 2", link: "", anh: "" },
    { chuDe: "Xem trên kênh", ten: "Barça và Messi", link: "", anh: "" },
    { chuDe: "Xem trên kênh", ten: "Chuyện học sinh cấp 3", link: "", anh: "" }
  ],

  // ---------- KỆ AFFILIATE: món nào có link mới hiện (hinh: "sach" | "thuoc" | "giay" | "bong") ----------
  affiliate: [
    { ten: "Sách tham khảo Toán 8", nhom: "Sách", hinh: "sach", link: "", anh: "" },
    { ten: "Bộ compa, thước, ê ke", nhom: "Học tập", hinh: "thuoc", link: "", anh: "" },
    { ten: "Giày sân cỏ nhân tạo", nhom: "Đá bóng", hinh: "giay", link: "", anh: "" },
    { ten: "Bóng số 5 tập luyện", nhom: "Đá bóng", hinh: "bong", link: "", anh: "" }
  ],

  // ---------- CÂU TRÍCH DẪN ----------
  trichDan: { cau: "Bạn phải chiến đấu để chạm tới ước mơ. Bạn phải hi sinh và nỗ lực hết mình vì nó.", nguoi: "Lionel Messi" },

  // ---------- LỊCH ĐẤU (giờ Việt Nam). Web tự chọn trận gần nhất chưa đá ----------
  // chuaChotGio: true → chỉ hiện ngày
  lichDau: [
    { doi: "Barça", nha: "Espanyol",       khach: "FC Barcelona", giai: "La Liga",          luc: "2027-01-03T03:00" },
    { doi: "Barça", nha: "Sporting Gijón", khach: "FC Barcelona", giai: "Copa del Rey",     luc: "2027-01-08T03:00" },
    { doi: "Barça", nha: "Osasuna",        khach: "FC Barcelona", giai: "La Liga",          luc: "2027-01-11T03:00" },
    { doi: "Barça", nha: "Sporting CP",    khach: "FC Barcelona", giai: "Champions League", luc: "2027-01-21T03:00" },
    { doi: "Barça", nha: "FC Barcelona",   khach: "Como",         giai: "Champions League", luc: "2027-01-28T03:00" },
    { doi: "Messi", nha: "Inter Miami",    khach: "FC Cincinnati", giai: "MLS",             luc: "2027-02-20T06:00", chuaChotGio: true }
  ],

  // ---------- GAME ----------
  // Ô nào để "" thì không hiện
  game: [
    { ten: "eFootball", kieu: "efootball", rank: "", nhan1: "Team Color", gt1: "", nhan2: "Lối chơi", gt2: "", id: "" },
    { ten: "FC Online", kieu: "fconline", rank: "", nhan1: "Team Color", gt1: "", nhan2: "Sơ đồ", gt2: "", id: "" },
    { ten: "Liên Quân Mobile", kieu: "lienquan", rank: "", nhan1: "Tướng tủ", gt1: "", nhan2: "Vị trí", gt2: "", id: "" }
  ],

  // ---------- MẠNG XÃ HỘI ----------
  mangXaHoi: { tiktok: "https://www.tiktok.com/@huuthanggg22", facebook: "https://www.facebook.com/thang.goal.1", youtube: "", email: "" }
};
