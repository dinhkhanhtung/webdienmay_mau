export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  specs: string[];
  shortDescription: string;
  isFlashSale?: boolean;
  itemsTotal?: number;
  itemsLeft?: number;
}

export interface StoreConfig {
  info: {
    name: string;
    logoText: string;
    hotline: string;
    hotlineFormatted: string;
    email: string;
    address: string;
    mapsEmbedUrl: string;
    zaloNumber: string;
    messengerId: string;
  };
  styling: {
    primaryColor: string; // Hex color (e.g., #032B78)
    secondaryColor: string; // Hex color (e.g., #F5C400)
    borderRadius: string; // CSS value (e.g., 16px, 12px, 8px)
  };
  navigation: {
    headerMenu: { label: string; href: string }[];
    categories: { id: string; label: string; icon: string; href: string }[];
  };
  products: Product[];
}

export const storeConfig: StoreConfig = {
  info: {
    name: "ĐIỆN MÁY THÁI HÀO",
    logoText: "Thái Hào",
    hotline: "0987654321",
    hotlineFormatted: "0987.654.321",
    email: "lienhe@dienmaythaihao.vn",
    address: "Số 123 Đường Cầu Giấy, Phường Quan Hoa, Quận Cầu Giấy, Hà Nội",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.8972418579047!2d105.79848137592472!3d21.036897987502758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab3f81e3a1d9%3A0xc3b156a64016bc44!2zMTIzIEPhuqd1IEdp4bqleSwgUXVhbiBIb2EsIEPhuqd1IEdp4bqleSwgSMOgIE7hu5lpLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1717557115000!5m2!1svi!2s",
    zaloNumber: "0987654321",
    messengerId: "dienmaythaihao.vn", // Facebook page ID or username
  },
  styling: {
    primaryColor: "#032B78", // Xanh Navy đậm - Công nghệ, tin cậy
    secondaryColor: "#F5C400", // Vàng ấm - Nổi bật, nút hành động
    borderRadius: "16px", // Bo tròn các góc cao cấp
  },
  navigation: {
    headerMenu: [
      { label: "Trang chủ", href: "/" },
      { label: "Sản phẩm", href: "#products" },
      { label: "Khuyến mãi hot", href: "#flash-sale" },
      { label: "Hệ thống cửa hàng", href: "#store-map" },
      { label: "Chính sách bán hàng", href: "#footer" },
    ],
    categories: [
      { id: "tivi", label: "Tivi - Loa", icon: "Tv", href: "#products" },
      { id: "tulanh", label: "Tủ Lạnh", icon: "Refrigerator", href: "#products" },
      { id: "maygiat", label: "Máy Giặt", icon: "WashingMachine", href: "#products" },
      { id: "maylanh", label: "Máy Lạnh - AC", icon: "AirConditioner", href: "#products" },
      { id: "dienthoai", label: "Điện Thoại", icon: "Smartphone", href: "#products" },
      { id: "laptop", label: "Laptop - PC", icon: "Laptop", href: "#products" },
    ],
  },
  products: [
    // Flash Sale Products
    {
      id: "fs-1",
      name: "Smart Tivi LG 4K 55 inch 55UR7550PSC",
      price: 9490000,
      originalPrice: 13900000,
      discountPercentage: 32,
      image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500&q=80",
      category: "tivi",
      rating: 4.8,
      reviewCount: 124,
      specs: ["55 inch", "4K Ultra HD", "WebOS 23", "HDR10 Pro"],
      shortDescription: "Hình ảnh sắc nét chân thực với độ phân giải 4K. Công nghệ âm thanh AI Sound tối ưu hóa theo nội dung.",
      isFlashSale: true,
      itemsTotal: 15,
      itemsLeft: 4,
    },
    {
      id: "fs-2",
      name: "Tủ lạnh Samsung Inverter 236 lít RT22M4032BY/SV",
      price: 5290000,
      originalPrice: 7990000,
      discountPercentage: 34,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&q=80",
      category: "tulanh",
      rating: 4.7,
      reviewCount: 98,
      specs: ["236 Lít", "Digital Inverter", "Ngăn đông mềm Optimal Fresh Zone"],
      shortDescription: "Giữ thực phẩm tươi ngon không cần đông đá. Tiết kiệm điện năng vượt trội, vận hành êm ái.",
      isFlashSale: true,
      itemsTotal: 10,
      itemsLeft: 6,
    },
    {
      id: "fs-3",
      name: "Điện thoại Apple iPhone 15 Pro Max 256GB",
      price: 29490000,
      originalPrice: 34990000,
      discountPercentage: 16,
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80",
      category: "dienthoai",
      rating: 4.9,
      reviewCount: 312,
      specs: ["6.7 inch", "Super Retina XDR", "Apple A17 Pro", "Camera 48MP"],
      shortDescription: "Khung sườn Titan siêu bền nhẹ. Nút Action tùy biến thông minh. Cổng USB-C tốc độ cao.",
      isFlashSale: true,
      itemsTotal: 8,
      itemsLeft: 2,
    },
    // Regular Featured Products
    // Tivi
    {
      id: "tv-1",
      name: "Smart Tivi Samsung Crystal UHD 4K 65 inch UA65DU7700",
      price: 13490000,
      originalPrice: 17900000,
      discountPercentage: 25,
      image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&q=80",
      category: "tivi",
      rating: 4.6,
      reviewCount: 85,
      specs: ["65 inch", "4K Ultra HD", "Tizen OS", "Crystal Processor 4K"],
      shortDescription: "Tái hiện màu sắc sống động bằng công nghệ PurColor. Kiểu dáng 3 cạnh không viền sang trọng.",
    },
    {
      id: "tv-2",
      name: "Google Tivi Sony 4K 55 inch KD-55X75K",
      price: 11290000,
      originalPrice: 14900000,
      discountPercentage: 24,
      image: "https://images.unsplash.com/photo-1601944179066-297cbd374b85?w=500&q=80",
      category: "tivi",
      rating: 4.8,
      reviewCount: 142,
      specs: ["55 inch", "4K HDR", "Google TV", "Bộ xử lý X1 4K"],
      shortDescription: "Tăng cường màu sắc, độ tương phản hoàn hảo. Tìm kiếm giọng nói tiếng Việt rảnh tay.",
    },
    // Tủ Lạnh
    {
      id: "tl-1",
      name: "Tủ lạnh Panasonic Inverter 322 lít NR-BC360QKVN",
      price: 12490000,
      originalPrice: 15490000,
      discountPercentage: 19,
      image: "https://images.unsplash.com/photo-1571175432247-50a0f9b69b61?w=500&q=80",
      category: "tulanh",
      rating: 4.7,
      reviewCount: 64,
      specs: ["322 Lít", "Ngăn đông dưới", "Đông mềm Prime Fresh+", "Econavi"],
      shortDescription: "Diệt khuẩn khử mùi Blue Ag+ tinh thể bạc. Tiết kiệm điện thông minh với cảm biến Econavi.",
    },
    {
      id: "tl-2",
      name: "Tủ lạnh LG Side By Side Inverter 519 Lít GR-B256JDS",
      price: 14890000,
      originalPrice: 19900000,
      discountPercentage: 25,
      image: "https://images.unsplash.com/photo-1536353284924-9220c464e262?w=500&q=80",
      category: "tulanh",
      rating: 4.5,
      reviewCount: 47,
      specs: ["519 Lít", "Side By Side", "Smart Inverter", "Làm lạnh đa chiều"],
      shortDescription: "Dung tích cực lớn, thiết kế mặt gương đen sang trọng. Hệ thống làm lạnh đa chiều bảo quản tối ưu.",
    },
    // Máy giặt
    {
      id: "mg-1",
      name: "Máy giặt cửa trước LG AI DD 9 kg FV1409S4W",
      price: 8490000,
      originalPrice: 11900000,
      discountPercentage: 28,
      image: "https://images.unsplash.com/photo-1545173168-9f1947eebd01?w=500&q=80",
      category: "maygiat",
      rating: 4.8,
      reviewCount: 190,
      specs: ["9.0 kg", "Cửa trước", "Động cơ Direct Drive", "Giặt hơi nước"],
      shortDescription: "Động cơ trí tuệ nhân tạo AI DD bảo vệ sợi vải tốt hơn 18%. Giặt hơi nước diệt khuẩn và tác nhân dị ứng.",
    },
    {
      id: "mg-2",
      name: "Máy giặt cửa trên Toshiba 9 kg AW-K1005FV(SG)",
      price: 4990000,
      originalPrice: 6590000,
      discountPercentage: 24,
      image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500&q=80",
      category: "maygiat",
      rating: 4.6,
      reviewCount: 76,
      specs: ["9.0 kg", "Cửa trên", "Thác nước Greatwaves", "Lồng giặt ngôi sao"],
      shortDescription: "Công nghệ Greatwaves tạo luồng nước siêu mạnh đánh bay vết bẩn cứng đầu. Nắp kính cường lực giảm chấn.",
    },
    // Máy lạnh
    {
      id: "ml-1",
      name: "Máy lạnh Daikin Inverter 1 HP ATF25XV1V",
      price: 8990000,
      originalPrice: 10990000,
      discountPercentage: 18,
      image: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?w=500&q=80",
      category: "maylanh",
      rating: 4.7,
      reviewCount: 110,
      specs: ["1 HP (9.000 BTU)", "Inverter", "Phin lọc Enzyme Blue", "Gas R32"],
      shortDescription: "Làm lạnh nhanh Coanda luồng gió dễ chịu không thổi trực diện. Dàn tản nhiệt ống đồng cánh nhôm chống ăn mòn.",
    },
    // Điện thoại
    {
      id: "dt-1",
      name: "Điện thoại Samsung Galaxy S24 Ultra 12GB/256GB",
      price: 26990000,
      originalPrice: 33990000,
      discountPercentage: 20,
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=80",
      category: "dienthoai",
      rating: 4.9,
      reviewCount: 184,
      specs: ["6.8 inch", "Dynamic AMOLED 2X", "Snapdragon 8 Gen 3", "200MP + AI Camera"],
      shortDescription: "Tích hợp bút S Pen quyền năng. Trải nghiệm Galaxy AI dịch thuật trực tiếp, tìm kiếm khoanh vùng thông minh.",
    },
    // Laptop
    {
      id: "lt-1",
      name: "Laptop Apple MacBook Air M3 13 inch 8GB/256GB",
      price: 25890000,
      originalPrice: 27990000,
      discountPercentage: 7,
      image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&q=80",
      category: "laptop",
      rating: 4.9,
      reviewCount: 92,
      specs: ["13.6 inch", "Apple M3 chip", "8GB RAM", "256GB SSD"],
      shortDescription: "Thiết kế siêu mỏng nhẹ thời thượng. Con chip M3 cực mạnh mẽ hỗ trợ tối đa các tác vụ AI.",
    },
    {
      id: "lt-2",
      name: "Laptop ASUS Vivobook 15 X1504VA-NJ526W",
      price: 13990000,
      originalPrice: 16990000,
      discountPercentage: 17,
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&q=80",
      category: "laptop",
      rating: 4.6,
      reviewCount: 55,
      specs: ["15.6 inch FHD", "Intel Core i5-1335U", "16GB RAM", "512GB SSD"],
      shortDescription: "Màn hình viền mỏng IPS FHD sắc nét. Cấu hình mạnh mẽ với 16GB RAM đa nhiệm mượt mà, bảo mật vân tay.",
    }
  ],
};
