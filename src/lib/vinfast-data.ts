// Toàn bộ dữ liệu xe & chính sách - đại lý có thể chỉnh sửa tại đây.
export type Bike = {
  name: string;
  price: string;
  specs: string[];
  tag?: string;
};

export type Segment = {
  id: string;
  label: string;
  description: string;
  bikes: Bike[];
};

export const SEGMENTS: Segment[] = [
  {
    id: "premium",
    label: "Cao cấp",
    description: "Sức mạnh & công nghệ đỉnh cao",
    bikes: [
      {
        name: "Vento S",
        price: "49.200.000đ",
        specs: ["Pin LFP 3.5kWh", "89 km/h", "160 km/lần sạc", "ABS · PAAK"],
        tag: "Bán chạy",
      },
      {
        name: "Theon S",
        price: "56.900.000đ",
        specs: ["Pin LFP 3.5kWh", "99 km/h", "150 km/lần sạc", "ABS 2 bánh · PAAK"],
        tag: "Flagship",
      },
    ],
  },
  {
    id: "mid",
    label: "Trung cấp",
    description: "Cân bằng giữa hiệu năng và chi phí",
    bikes: [
      {
        name: "Vero X",
        price: "34.900.000đ",
        specs: ["Pin LFP 2.4kWh", "70 km/h", "262 km/lần sạc", "Smartkey"],
      },
      {
        name: "Viper",
        price: "39.900.000đ",
        specs: ["2 pin LFP 1.5kWh (đổi pin)", "70 km/h", "156 km/lần sạc", "Smartkey"],
      },
    ],
  },
  {
    id: "standard",
    label: "Phổ thông",
    description: "Lựa chọn kinh tế cho gia đình",
    bikes: [
      {
        name: "Evo Grand",
        price: "23.900.000đ",
        specs: ["Pin LFP 2.4kWh", "70 km/h", "262 km/lần sạc", "Đèn Full LED"],
      },
      {
        name: "Feliz 2025",
        price: "27.900.000đ",
        specs: ["Pin LFP 2.4kWh", "70 km/h", "262 km/lần sạc"],
      },
      {
        name: "Feliz II",
        price: "24.900.000đ",
        specs: ["2 pin LFP 1.5kWh", "70 km/h", "Đổi pin 2 phút", "Kết nối app"],
      },
      {
        name: "VinFast Evo (thuê pin)",
        price: "19.990.000đ",
        specs: ["Đổi pin 2 phút", "Kết nối thông minh", "Tiết kiệm chi phí"],
        tag: "Thuê pin",
      },
    ],
  },
  {
    id: "student",
    label: "Học sinh – Sinh viên",
    description: "Không cần bằng lái",
    bikes: [
      {
        name: "Evo Lite",
        price: "22.600.000đ",
        specs: ["49 km/h", "165 km/lần sạc", "Đổi pin 2 phút"],
        tag: "MỚI",
      },
      {
        name: "Feliz Lite",
        price: "25.900.000đ",
        specs: ["48 km/h", "262 km/lần sạc"],
      },
      {
        name: "Evo Grand Lite",
        price: "19.900.000đ",
        specs: ["48 km/h", "198 km/lần sạc"],
      },
      {
        name: "Flazz Max",
        price: "20.600.000đ",
        specs: ["48 km/h", "85 km/lần sạc", "Từ 14.990.000đ (thuê pin)"],
        tag: "Đổi pin",
      },
      {
        name: "Zgoo",
        price: "15.900.000đ",
        specs: ["39 km/h", "70 km/lần sạc"],
      },
      {
        name: "Amio S",
        price: "13.900.000đ",
        specs: ["25 km/h", "65 km/lần sạc", "Chống nước IP67"],
      },
    ],
  },
];

export const PROMOS = [
  {
    title: "Mãnh liệt vì tương lai xanh",
    desc: "Giảm 6% cho toàn bộ dòng xe HOẶC hỗ trợ lãi suất cố định 6%/năm trong 2 năm.",
    icon: "leaf",
    tone: "eco" as const,
  },
  {
    title: "Mua xe 0 đồng",
    desc: "Sở hữu xe ngay không cần vốn ban đầu, thủ tục đơn giản.",
    icon: "wallet",
    tone: "primary" as const,
  },
  {
    title: "Hỗ trợ 2% lệ phí trước bạ",
    desc: "Tặng thêm LPTB 2% – tiết kiệm hàng triệu đồng.",
    icon: "receipt",
    tone: "promo" as const,
  },
  {
    title: "Sạc pin & đổi pin miễn phí",
    desc: "Miễn phí sạc 2 năm, miễn phí đổi pin đến 30/06/2028 (20 lần/tháng).",
    icon: "battery",
    tone: "eco" as const,
  },
  {
    title: "Ưu đãi mùa Học sinh – Sinh viên",
    desc: "Giảm 10% MSRP cho các dòng xe không cần bằng lái.",
    icon: "graduation",
    tone: "primary" as const,
  },
  {
    title: "Hỗ trợ phí thuê pin",
    desc: "Ưu đãi tương đương 5% giá trị xe cho Feliz II, Evo, Viper.",
    icon: "sparkles",
    tone: "promo" as const,
  },
];

export const FAQS = [
  {
    q: "Mua xe máy điện VinFast có cần bằng lái không?",
    a: "Các dòng xe có tốc độ tối đa ≤ 50 km/h (Evo Lite, Feliz Lite, Evo Grand Lite, Flazz Max, Zgoo, Amio S) không cần bằng lái. Các dòng còn lại cần bằng lái A1 trở lên.",
  },
  {
    q: "Chính sách bảo hành pin như thế nào?",
    a: "Pin LFP chính hãng VinFast được bảo hành theo chính sách của hãng, thông thường lên đến 3 năm hoặc 30.000 km (tùy điều kiện đến trước). Vui lòng liên hệ đại lý để nhận chính sách cập nhật mới nhất.",
  },
  {
    q: "Có hỗ trợ trả góp không, thủ tục cần gì?",
    a: "Có. Đại lý hỗ trợ trả góp qua đối tác tài chính của VinFast với lãi suất ưu đãi. Chỉ cần CCCD và hộ khẩu (hoặc giấy tờ tương đương). Trả trước từ 0đ với chương trình đang áp dụng.",
  },
  {
    q: "Trạm đổi pin gần đại lý ở đâu?",
    a: "Hệ thống trạm đổi pin VinFast phủ khắp Tân Phú, Bình Tân, Tân Bình và các quận nội thành. Ứng dụng VinFast sẽ chỉ đường đến trạm gần nhất bạn đang đứng.",
  },
  {
    q: "Xe không cần bằng lái tốc độ tối đa bao nhiêu?",
    a: "Theo quy định, xe máy điện không cần bằng lái có tốc độ tối đa ≤ 50 km/h. Các mẫu Evo Lite, Feliz Lite đạt 48–49 km/h; Zgoo 39 km/h; Amio S 25 km/h.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Chị Ngọc Anh",
    role: "Nhân viên văn phòng · Tân Phú",
    quote:
      "Tư vấn nhiệt tình, giao xe đúng hẹn. Thủ tục trả góp nhanh gọn, đi Feliz II tiết kiệm hơn hẳn xe xăng cũ.",
  },
  {
    name: "Anh Minh Quân",
    role: "Kỹ sư · Q. Bình Tân",
    quote:
      "Dịch vụ hậu mãi rất tốt, trạm đổi pin ngay gần nhà. Mỗi tháng tiết kiệm được cả triệu tiền xăng, rất đáng.",
  },
  {
    name: "Bạn Thảo My",
    role: "Sinh viên · ĐH Công Nghiệp",
    quote:
      "Mình chọn Evo Lite vì không cần bằng lái. Trả góp học sinh sinh viên duyệt siêu nhanh, đi học mỗi ngày quá tiện!",
  },
  {
    name: "Anh Tuấn Kiệt",
    role: "Chủ shop online · Tân Bình",
    quote:
      "Mua 2 xe Vero X cho shipper, tiết kiệm chi phí vận hành hẳn 40%. Đại lý còn hỗ trợ đăng ký biển số nhanh chóng.",
  },
];

export const HOTLINE = "0903 481 840";
export const ADDRESS = "677 Đường Âu Cơ, P. Tân Phú, TP.HCM";
export const EMAIL = "tranhaidang1612@gmail.com";
export const WORK_HOURS = "8:00 – 20:00 (Thứ 2 – Chủ nhật)";
