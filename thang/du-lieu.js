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
  // Thêm phiếu mới: tải file PDF vào thư mục tai-lieu/ rồi ghi link: "tai-lieu/ten-file.pdf". File trong đó ai có link cũng xem được.
  taiLieu: {
    "Đề ôn tập (6–9)": [
      { lop: 8, ten: "Phiếu ôn tập kiểm tra 15 phút", mota: "Toán 8", link: "tai-lieu/toan8-on-tap-15-phut.pdf" },
      { lop: 8, ten: "Đề thi thử HSG Toán bằng tiếng Anh", mota: "Đề số 1", link: "tai-lieu/toan8-hsg-tieng-anh-de-1.pdf" }
    ],
    "Phiếu bài tập": [
      { lop: 7, ten: "Ba trường hợp bằng nhau của tam giác", mota: "Hình học 7", link: "tai-lieu/toan7-ba-truong-hop-bang-nhau.pdf" },
      { lop: 8, ten: "7 hằng đẳng thức đáng nhớ", mota: "Đại số 8", link: "tai-lieu/toan8-7-hang-dang-thuc.pdf" },
      { lop: 8, ten: "Phân tích đa thức thành nhân tử", mota: "Đại số 8", link: "tai-lieu/toan8-phan-tich-da-thuc.pdf" },
      { lop: 8, ten: "Định lí Thalès trong tam giác", mota: "Hình học 8", link: "tai-lieu/toan8-dinh-li-thales.pdf" },
      { lop: 9, ten: "Phương trình bậc hai, ứng dụng định lí Viète", mota: "Đại số 9", link: "tai-lieu/toan9-phuong-trinh-bac-hai-viete.pdf" }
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

  // ---------- LỊCH DẠY TRONG TUẦN ----------
  // Mỗi buổi ghi lớp theo thứ tự tiết 1, 2, 3, 4, 5. Tiết trống ghi "". Ngày không dạy thì bỏ dòng đó.
  // Coi kiểm tra ghi thêm sau tên lớp: "9A3 coi KT". Có tiết chiều thì thêm: chieu: ["8A1"]
  lichDay: {
    tuan: "Tuần 16, từ 21/12 đến 26/12",
    den: "2026-12-26",   // hết ngày này web tự ghi chú là lịch tuần trước
    lich: {
      "Thứ 2": { sang: ["8A1", "8A1", "", "8A2", "8A2"] },
      "Thứ 4": { sang: ["7A5", "7A5", "7A4", "7A4", ""] },
      "Thứ 5": { sang: ["", "7A5", "7A5", "7A4", "7A4"] },
      "Thứ 6": { sang: ["8A1", "", "8A2", "", ""] },
      "Thứ 7": { sang: ["9A3 coi KT", "8A2", "8A1", "", ""] }
    }
  },

  // Lịch tuần kế tiếp: hết ngày "den" ở trên thì web và widget tự chuyển sang lịch này.
  // Ô ghi "8A1 coi KHTN" là coi kiểm tra; "LP" là làm phách; nghi là lí do nghỉ cả ngày.
  lichTuanSau: {
    tuan: "Tuần 17, từ 28/12 đến 2/1",
    den: "2027-01-02",
    lich: {
      "Thứ 2": { sang: ["8A1 coi KHTN", "8A1 coi KHTN", "8A2 coi GDCD", "", ""], chieu: ["7A5", "7A5", "", "", ""] },
      "Thứ 4": { sang: ["LP", "LP", "LP", "LP", "LP"] },
      "Thứ 5": { sang: ["8A1", "8A1", "", "7A4", "7A4"] },
      "Thứ 6": { nghi: "Nghỉ Tết Dương lịch" },
      "Thứ 7": { sang: ["6A2 coi Công nghệ", "", "", "8A2", "8A2"] }
    }
  },

  // ---------- LỚP CHỦ NHIỆM 8A2: hiện ngay dưới lịch dạy, trống thì tự ẩn ----------
  lop8A2: {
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
        { tu: "Practice makes perfect.", am: "", nghia: "Có công mài sắt, có ngày nên kim.", vidu: "Do one more exercise. Practice makes perfect.", dich: "Làm thêm một bài nữa nhé, luyện nhiều sẽ giỏi." } ],
      [ { tu: "angle", am: "/ˈæŋɡl/", nghia: "góc", vidu: "The two angles are equal.", dich: "Hai góc này bằng nhau." },
        { tu: "improve", am: "/ɪmˈpruːv/", nghia: "tiến bộ, cải thiện", vidu: "My English improves a little every day.", dich: "Tiếng Anh của mình tiến bộ một chút mỗi ngày." },
        { tu: "Any questions so far?", am: "", nghia: "Tới đây có câu hỏi gì không?", vidu: "Any questions so far? No? Let's move on.", dich: "Tới đây có câu hỏi gì không? Không à? Ta đi tiếp." } ],
      [ { tu: "triangle", am: "/ˈtraɪæŋɡl/", nghia: "tam giác", vidu: "Draw a triangle with three equal sides.", dich: "Vẽ một tam giác có ba cạnh bằng nhau." },
        { tu: "give up", am: "/ɡɪv ʌp/", nghia: "bỏ cuộc", vidu: "Don't give up on this problem yet.", dich: "Đừng vội bỏ cuộc với bài này." },
        { tu: "Let me think.", am: "", nghia: "Để mình nghĩ đã.", vidu: "Let me think. I need a minute.", dich: "Để mình nghĩ đã. Mình cần một phút." } ],
      [ { tu: "solve", am: "/sɒlv/", nghia: "giải (bài toán)", vidu: "Can you solve it another way?", dich: "Em giải bằng cách khác được không?" },
        { tu: "patient", am: "/ˈpeɪʃnt/", nghia: "kiên nhẫn", vidu: "Be patient with yourself.", dich: "Hãy kiên nhẫn với chính mình." },
        { tu: "You're on the right track.", am: "", nghia: "Em đang đi đúng hướng rồi.", vidu: "You're on the right track. Keep going.", dich: "Em đang đi đúng hướng rồi. Làm tiếp đi." } ],
      [ { tu: "square root", am: "/ˌskweə ˈruːt/", nghia: "căn bậc hai", vidu: "The square root of nine is three.", dich: "Căn bậc hai của chín là ba." },
        { tu: "review", am: "/rɪˈvjuː/", nghia: "ôn lại", vidu: "We review the lesson before the test.", dich: "Chúng ta ôn lại bài trước khi kiểm tra." },
        { tu: "Could you repeat that?", am: "", nghia: "Bạn nhắc lại được không?", vidu: "Sorry, could you repeat that?", dich: "Xin lỗi, bạn nhắc lại được không?" } ],
      [ { tu: "fraction", am: "/ˈfrækʃn/", nghia: "phân số", vidu: "One half is a fraction.", dich: "Một phần hai là một phân số." },
        { tu: "hand in", am: "/hænd ɪn/", nghia: "nộp (bài)", vidu: "Please hand in your homework on Monday.", dich: "Các em nộp bài tập vào thứ Hai nhé." },
        { tu: "It's up to you.", am: "", nghia: "Tùy bạn.", vidu: "Tea or coffee? It's up to you.", dich: "Trà hay cà phê? Tùy bạn." } ],
      [ { tu: "graph", am: "/ɡrɑːf/", nghia: "đồ thị", vidu: "The graph of this function is a parabola.", dich: "Đồ thị của hàm số này là một parabol." },
        { tu: "confident", am: "/ˈkɒnfɪdənt/", nghia: "tự tin", vidu: "She feels confident before the exam.", dich: "Cô ấy thấy tự tin trước kỳ thi." },
        { tu: "That's a good point.", am: "", nghia: "Ý đó hay đấy.", vidu: "That's a good point. I missed it.", dich: "Ý đó hay đấy. Mình đã bỏ sót." } ],
      [ { tu: "prove", am: "/pruːv/", nghia: "chứng minh", vidu: "Prove that the two triangles are congruent.", dich: "Chứng minh hai tam giác bằng nhau." },
        { tu: "look up", am: "/lʊk ʌp/", nghia: "tra cứu", vidu: "Look up the word if you forget it.", dich: "Quên từ nào thì tra từ đó." },
        { tu: "Here's the thing.", am: "", nghia: "Chuyện là thế này.", vidu: "Here's the thing: we only have ten minutes.", dich: "Chuyện là thế này: ta chỉ còn mười phút." } ],
      [ { tu: "multiply", am: "/ˈmʌltɪplaɪ/", nghia: "nhân", vidu: "Multiply both sides by two.", dich: "Nhân cả hai vế với hai." },
        { tu: "goal", am: "/ɡəʊl/", nghia: "mục tiêu; bàn thắng", vidu: "My goal is to read one page a day.", dich: "Mục tiêu của mình là đọc một trang mỗi ngày." },
        { tu: "So far, so good.", am: "", nghia: "Tới giờ vẫn ổn.", vidu: "How is the new class? So far, so good.", dich: "Lớp mới thế nào? Tới giờ vẫn ổn." } ],
      [ { tu: "divide", am: "/dɪˈvaɪd/", nghia: "chia", vidu: "Divide the cake into six pieces.", dich: "Chia chiếc bánh thành sáu phần." },
        { tu: "pay attention", am: "/ˌpeɪ əˈtenʃn/", nghia: "chú ý", vidu: "Pay attention to the minus sign.", dich: "Chú ý dấu trừ nhé." },
        { tu: "Better late than never.", am: "", nghia: "Muộn còn hơn không.", vidu: "You started today? Better late than never.", dich: "Hôm nay bạn mới bắt đầu à? Muộn còn hơn không." } ],
      [ { tu: "circle", am: "/ˈsɜːkl/", nghia: "đường tròn", vidu: "The circle has a radius of five.", dich: "Đường tròn có bán kính bằng năm." },
        { tu: "reliable", am: "/rɪˈlaɪəbl/", nghia: "đáng tin cậy", vidu: "Use a reliable source.", dich: "Hãy dùng nguồn đáng tin cậy." },
        { tu: "What do you mean by that?", am: "", nghia: "Ý bạn là gì?", vidu: "What do you mean by that? Give me an example.", dich: "Ý bạn là gì? Cho mình một ví dụ." } ],
      [ { tu: "variable", am: "/ˈveəriəbl/", nghia: "biến số", vidu: "Here, x is the variable.", dich: "Ở đây x là biến số." },
        { tu: "work out", am: "/wɜːk aʊt/", nghia: "tính ra; tập thể dục", vidu: "I can't work out the answer.", dich: "Mình chưa tính ra đáp án." },
        { tu: "No worries.", am: "", nghia: "Không sao đâu.", vidu: "You're late? No worries.", dich: "Bạn đến muộn à? Không sao đâu." } ],
      [ { tu: "even number", am: "/ˈiːvn ˈnʌmbə/", nghia: "số chẵn", vidu: "Every even number is divisible by two.", dich: "Mọi số chẵn đều chia hết cho hai." },
        { tu: "curious", am: "/ˈkjʊəriəs/", nghia: "tò mò, ham hiểu biết", vidu: "Curious students ask great questions.", dich: "Học sinh ham hiểu biết hay hỏi những câu rất hay." },
        { tu: "Let's take a break.", am: "", nghia: "Nghỉ một chút nào.", vidu: "We've worked for an hour. Let's take a break.", dich: "Ta làm được một tiếng rồi. Nghỉ một chút nào." } ],
      [ { tu: "prime number", am: "/ˌpraɪm ˈnʌmbə/", nghia: "số nguyên tố", vidu: "Seven is a prime number.", dich: "Bảy là số nguyên tố." },
        { tu: "struggle", am: "/ˈstrʌɡl/", nghia: "chật vật, vật lộn", vidu: "Many students struggle with geometry.", dich: "Nhiều học sinh chật vật với hình học." },
        { tu: "I couldn't agree more.", am: "", nghia: "Mình hoàn toàn đồng ý.", vidu: "Messi is the best. I couldn't agree more.", dich: "Messi là số một. Mình hoàn toàn đồng ý." } ],
      [ { tu: "ratio", am: "/ˈreɪʃiəʊ/", nghia: "tỉ số", vidu: "The ratio of boys to girls is two to three.", dich: "Tỉ số học sinh nam và nữ là hai trên ba." },
        { tu: "schedule", am: "/ˈʃedjuːl/", nghia: "lịch, thời khóa biểu", vidu: "My schedule is full this week.", dich: "Lịch tuần này của mình kín rồi." },
        { tu: "It depends.", am: "", nghia: "Còn tùy.", vidu: "Is it hard? It depends.", dich: "Có khó không? Còn tùy." } ],
      [ { tu: "area", am: "/ˈeəriə/", nghia: "diện tích", vidu: "Find the area of the rectangle.", dich: "Tính diện tích hình chữ nhật." },
        { tu: "catch up", am: "/kætʃ ʌp/", nghia: "đuổi kịp", vidu: "I need the weekend to catch up.", dich: "Mình cần cuối tuần để đuổi kịp." },
        { tu: "Good luck with that!", am: "", nghia: "Chúc may mắn nhé!", vidu: "Your exam is tomorrow? Good luck with that!", dich: "Mai bạn thi à? Chúc may mắn nhé!" } ],
      [ { tu: "perimeter", am: "/pəˈrɪmɪtə/", nghia: "chu vi", vidu: "The perimeter is twenty centimetres.", dich: "Chu vi bằng hai mươi xăng-ti-mét." },
        { tu: "deadline", am: "/ˈdedlaɪn/", nghia: "hạn chót", vidu: "The deadline is Friday.", dich: "Hạn chót là thứ Sáu." },
        { tu: "I'll get back to you.", am: "", nghia: "Mình sẽ trả lời bạn sau.", vidu: "I don't know yet. I'll get back to you.", dich: "Mình chưa biết. Mình sẽ trả lời bạn sau." } ],
      [ { tu: "probability", am: "/ˌprɒbəˈbɪləti/", nghia: "xác suất", vidu: "The probability of heads is one half.", dich: "Xác suất ra mặt ngửa là một phần hai." },
        { tu: "achieve", am: "/əˈtʃiːv/", nghia: "đạt được", vidu: "You can achieve more than you think.", dich: "Bạn có thể đạt được nhiều hơn bạn nghĩ." },
        { tu: "Same here.", am: "", nghia: "Mình cũng vậy.", vidu: "I'm tired. Same here.", dich: "Mình mệt quá. Mình cũng vậy." } ],
      [ { tu: "coordinate", am: "/kəʊˈɔːdɪnət/", nghia: "tọa độ", vidu: "Write the coordinates of point A.", dich: "Viết tọa độ của điểm A." },
        { tu: "bring up", am: "/brɪŋ ʌp/", nghia: "nêu ra, nhắc tới", vidu: "Thanks for bringing that up.", dich: "Cảm ơn bạn đã nêu ra chuyện đó." },
        { tu: "Take it easy.", am: "", nghia: "Cứ thoải mái đi.", vidu: "It's only practice. Take it easy.", dich: "Chỉ là luyện tập thôi. Cứ thoải mái đi." } ],
      [ { tu: "sum", am: "/sʌm/", nghia: "tổng", vidu: "The sum of the angles is 180 degrees.", dich: "Tổng các góc bằng 180 độ." },
        { tu: "effort", am: "/ˈefət/", nghia: "nỗ lực", vidu: "I can see the effort in your work.", dich: "Thầy thấy được nỗ lực trong bài của em." },
        { tu: "That makes sense.", am: "", nghia: "Hợp lí đấy.", vidu: "Oh, that makes sense now.", dich: "À, giờ thì hợp lí rồi." } ],
      [ { tu: "example", am: "/ɪɡˈzɑːmpl/", nghia: "ví dụ", vidu: "Let's start with an easy example.", dich: "Bắt đầu với một ví dụ dễ nhé." },
        { tu: "focus on", am: "/ˈfəʊkəs ɒn/", nghia: "tập trung vào", vidu: "Focus on one step at a time.", dich: "Tập trung vào từng bước một." },
        { tu: "Long time no see!", am: "", nghia: "Lâu lắm không gặp!", vidu: "Long time no see! How's teaching?", dich: "Lâu lắm không gặp! Dạy học thế nào rồi?" } ],
      [ { tu: "volume", am: "/ˈvɒljuːm/", nghia: "thể tích; âm lượng", vidu: "What is the volume of this box?", dich: "Thể tích của chiếc hộp này là bao nhiêu?" },
        { tu: "mistake", am: "/mɪˈsteɪk/", nghia: "lỗi sai", vidu: "Mistakes help us learn.", dich: "Lỗi sai giúp ta học được nhiều hơn." },
        { tu: "Never mind.", am: "", nghia: "Không có gì đâu, bỏ qua đi.", vidu: "Never mind. I found my keys.", dich: "Thôi không sao. Mình tìm thấy chìa khóa rồi." } ],
      [ { tu: "symmetry", am: "/ˈsɪmətri/", nghia: "tính đối xứng", vidu: "A circle has perfect symmetry.", dich: "Đường tròn có tính đối xứng hoàn hảo." },
        { tu: "explain", am: "/ɪkˈspleɪn/", nghia: "giải thích", vidu: "Explain it in your own words.", dich: "Giải thích theo cách của em nhé." },
        { tu: "I'm not sure yet.", am: "", nghia: "Mình chưa chắc.", vidu: "Are you coming? I'm not sure yet.", dich: "Bạn có đến không? Mình chưa chắc." } ],
      [ { tu: "opposite", am: "/ˈɒpəzɪt/", nghia: "đối diện; trái ngược", vidu: "Opposite angles of a parallelogram are equal.", dich: "Các góc đối của hình bình hành bằng nhau." },
        { tu: "get along with", am: "/ɡet əˈlɒŋ wɪð/", nghia: "hòa hợp với", vidu: "He gets along with everyone in class.", dich: "Bạn ấy hòa hợp với mọi người trong lớp." },
        { tu: "Let's call it a day.", am: "", nghia: "Hôm nay tới đây thôi.", vidu: "We finished chapter one. Let's call it a day.", dich: "Xong chương một rồi. Hôm nay tới đây thôi." } ],
      [ { tu: "simplify", am: "/ˈsɪmplɪfaɪ/", nghia: "rút gọn", vidu: "Simplify the expression first.", dich: "Rút gọn biểu thức trước đã." },
        { tu: "research", am: "/rɪˈsɜːtʃ/", nghia: "nghiên cứu", vidu: "Her research is about teaching maths.", dich: "Nghiên cứu của cô ấy về dạy học Toán." },
        { tu: "How's it going?", am: "", nghia: "Dạo này thế nào?", vidu: "Hey, how's it going?", dich: "Này, dạo này thế nào?" } ],
      [ { tu: "estimate", am: "/ˈestɪmeɪt/", nghia: "ước lượng", vidu: "Estimate the answer before you calculate.", dich: "Ước lượng đáp án trước khi tính." },
        { tu: "defend", am: "/dɪˈfend/", nghia: "phòng ngự; bảo vệ", vidu: "She will defend her thesis next year.", dich: "Năm sau cô ấy sẽ bảo vệ luận văn." },
        { tu: "You've got this!", am: "", nghia: "Bạn làm được mà!", vidu: "One more question. You've got this!", dich: "Còn một câu nữa thôi. Bạn làm được mà!" } ],
      [ { tu: "average", am: "/ˈævərɪdʒ/", nghia: "trung bình cộng", vidu: "The class average is eight.", dich: "Điểm trung bình của lớp là tám." },
        { tu: "habit", am: "/ˈhæbɪt/", nghia: "thói quen", vidu: "Reading is a good habit.", dich: "Đọc sách là một thói quen tốt." },
        { tu: "See you around!", am: "", nghia: "Hẹn gặp lại nhé!", vidu: "Great game today. See you around!", dich: "Hôm nay đá hay lắm. Hẹn gặp lại nhé!" } ]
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
