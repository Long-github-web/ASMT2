-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th8 11, 2025 lúc 05:08 AM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `watch2`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart`
--

CREATE TABLE `cart` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) DEFAULT 1,
  `added_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `name`) VALUES
(1, 'Đồng hồ nam'),
(2, 'Đồng hồ nữ'),
(3, 'Đồng hồ thể thao'),
(4, 'Bestseller'),
(5, 'Rolex'),
(6, 'Omega'),
(7, 'Hublot'),
(8, 'Cartier'),
(9, 'Chopard'),
(10, 'Đồng hồ đôi'),
(11, 'Đồng hồ thể thao'),
(12, 'Đồng hồ cao cấp');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total_price` decimal(15,2) NOT NULL,
  `status` enum('pending','processing','completed','cancelled') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `price` decimal(15,2) NOT NULL,
  `year` varchar(10) DEFAULT NULL,
  `material` varchar(100) DEFAULT NULL,
  `origin` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `image` varchar(500) NOT NULL,
  `stock` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`id`, `name`, `price`, `year`, `material`, `origin`, `description`, `image`, `stock`, `created_at`) VALUES
(1, 'Rolex Submariner', 250000000.00, '2023', 'Thép không gỉ', 'Thụy Sĩ', 'Đồng hồ lặn huyền thoại của Rolex.', 'https://example.com/rolex.jpg', 5, '2025-08-09 18:26:24'),
(2, 'Omega Speedmaster', 150000000.00, '2022', 'Thép không gỉ', 'Thụy Sĩ', 'Đồng hồ được NASA chọn cho các phi hành gia.', 'https://example.com/omega.jpg', 3, '2025-08-09 18:26:24'),
(3, 'Seiko Prospex', 10000000.00, '2021', 'Thép', 'Nhật Bản', 'Đồng hồ thể thao của Seiko.', 'https://example.com/seiko.jpg', 10, '2025-08-09 18:26:24'),
(4, 'Rolex Submariner', 120000000.00, '2023', 'Thép 904L', 'Thụy Sĩ', 'Biểu tượng của sự sang trọng, Rolex Submariner là chiếc đồng hồ lặn kinh điển.', 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200', 10, '2025-08-11 03:03:31'),
(5, 'Omega Seamaster', 95000000.00, '2022', 'Vàng 18K Sedna™', 'Thụy Sĩ', 'Sự kết hợp hoàn hảo giữa hiệu suất cao và vẻ ngoài lịch lãm.', 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=1200', 10, '2025-08-11 03:03:31'),
(6, 'Cartier Tank', 85000000.00, '2023', 'Vàng hồng', 'Pháp', 'Tuyên ngôn về phong cách và sự tinh tế dành cho phái đẹp.', 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=1200', 10, '2025-08-11 03:03:31'),
(7, 'Patek Philippe Nautilus', 250000000.00, '2021', 'Bạch kim', 'Thụy Sĩ', 'Đỉnh cao của nghệ thuật chế tác đồng hồ, một gia sản truyền đời.', 'https://www.luxuryhanoi.vn/admin/webroot/uploads/images/PTEK/IMG_1650.JPG', 5, '2025-08-11 03:03:31'),
(8, 'Rolex Daytona', 450000000.00, '2024', 'Vàng trắng 18K', 'Thụy Sĩ', 'Huyền thoại trong thế giới đồng hồ bấm giờ thể thao.', 'https://cdn.thehourglass.com/Watch_assets_webp/model_gallery_assets_portrait/Slide1_portrait/m126598tbr-0001.webp', 8, '2025-08-11 03:03:31'),
(9, 'Rolex Datejust', 280000000.00, '2023', 'Demi vàng', 'Thụy Sĩ', 'Sự thanh lịch vượt thời gian của Rolex.', 'https://empireluxury.vn/wp-content/uploads/2022/04/dong-ho-rolex-datejust-36-126233-0023-mat-so-kim-cuong-day-deo-jubilee-6.jpg', 12, '2025-08-11 03:03:31'),
(10, 'Rolex GMT-Master II', 350000000.00, '2023', 'Vàng vàng 18K', 'Thụy Sĩ', 'Đồng hồ dành cho những người du hành khắp thế giới.', 'https://cdn.thehourglass.com/Watch_assets_webp/model_gallery_assets_landscape/Slide1_landscape/m126718grnr-0001.webp', 7, '2025-08-11 03:03:31'),
(11, 'Omega Speedmaster', 150000000.00, '2021', 'Thép không gỉ', 'Thụy Sĩ', 'Chiếc đồng hồ đầu tiên trên mặt trăng.', 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=1200', 15, '2025-08-11 03:03:31'),
(12, 'Omega De Ville', 130000000.00, '2023', 'Demi vàng', 'Thụy Sĩ', 'Thiết kế cổ điển, thanh lịch và vượt thời gian.', 'https://cdn.luxshopping.vn/Thumnails/Uploads/News/omega-de-ville-prestige-424-20-40-20-02-001-watch-39-5mm.png_980_980.webp', 18, '2025-08-11 03:03:31'),
(13, 'Omega Constellation', 160000000.00, '2022', 'Demi vàng', 'Thụy Sĩ', 'Nổi bật với thiết kế \'griffes\' (móng vuốt) đặc trưng.', 'https://cdn.luxshopping.vn/Thumnails/Uploads/News/omega-constellation-131-20-39-20-02-001-watch-39mm.jpg_980_980.webp', 14, '2025-08-11 03:03:31'),
(14, 'Hublot Big Bang', 500000000.00, '2023', 'Gốm Ceramic', 'Thụy Sĩ', 'Thiết kế táo bạo và phá cách, một biểu tượng của sự sáng tạo.', 'https://images.unsplash.com/photo-1604242692760-2f7b0c26856d?w=1200', 9, '2025-08-11 03:03:31'),
(15, 'Hublot Classic Fusion', 350000000.00, '2022', 'Titanium', 'Thụy Sĩ', 'Sự thanh lịch đương đại với vật liệu Titanium cao cấp.', 'https://empireluxury.vn/wp-content/uploads/2022/04/dong-ho-hublot-classic-fusion-titanium-42mm-542-nx-1171-rx-3-1.jpg', 11, '2025-08-11 03:03:31'),
(16, 'Spirit of Big Bang', 650000000.00, '2024', 'Sapphire', 'Thụy Sĩ', 'Thiết kế vỏ tonneau độc đáo cùng bộ máy phức tạp.', 'https://empireluxury.vn/wp-content/uploads/2024/08/dong-ho-hublot-spirit-of-big-bang-sang-bleu-sapphire-648-jx-0102-rt-mxm24-sao-chep-5-scaled.jpg', 4, '2025-08-11 03:03:31'),
(17, 'Hublot Unico', 700000000.00, '2023', 'Titanium & Gốm', 'Thụy Sĩ', 'Trái tim của Hublot với bộ máy Unico sản xuất in-house.', 'https://empireluxury.vn/wp-content/uploads/2022/04/dong-ho-hublot-big-bang-unico-titanium-blue-42mm-421-nx-5170-rx-1.jpg', 6, '2025-08-11 03:03:31'),
(18, 'Cartier Tank Must', 95000000.00, '2022', 'Thép không gỉ', 'Pháp', 'Phiên bản hiện đại của dòng Tank huyền thoại.', 'https://empireluxury.vn/wp-content/uploads/2024/01/dong-ho-cartier-tank-must-solarbeast-33-7mm-crwsta0059-1.jpg', 20, '2025-08-11 03:03:31'),
(19, 'Cartier Panthère', 125000000.00, '2023', 'Vàng vàng', 'Pháp', 'Thiết kế dây đeo mềm mại như tấm lụa, đầy quyến rũ.', 'https://empireluxury.vn/wp-content/uploads/2024/01/dong-ho-cartier-panthere-de-cartier-23mm-crwgpn0038-8.jpg', 15, '2025-08-11 03:03:31'),
(20, 'Cartier Ballon Bleu', 140000000.00, '2023', 'Thép không gỉ', 'Pháp', 'Thiết kế tròn trịa như một viên sỏi được đánh bóng.', 'https://empireluxury.vn/wp-content/uploads/2024/01/dong-ho-cartier-ballon-bleu-de-cartier-28mm-crw4bb0015-2.jpg', 18, '2025-08-11 03:03:31'),
(21, 'Cartier Santos', 160000000.00, '2022', 'Thép & Vàng', 'Pháp', 'Thiết kế mạnh mẽ với các đinh vít đặc trưng.', 'https://frodos.com.vn/wp-content/uploads/2024/07/FB6038BA-6013-4499-8724-AE0CAC5848FB-600x603.jpeg', 16, '2025-08-11 03:03:31'),
(22, 'Chopard Happy Sport', 180000000.00, '2023', 'Thép & Vàng hồng', 'Thụy Sĩ', 'Những viên kim cương nhảy múa tự do trên mặt số.', 'https://empireluxury.vn/wp-content/uploads/2024/01/dong-ho-chopard-happy-sport-36mm-278559-6026-3.jpg', 13, '2025-08-11 03:03:31'),
(23, 'L\'Heure du Diamant', 400000000.00, '2024', 'Vàng trắng & Kim cương', 'Thụy Sĩ', 'Tuyệt tác kim hoàn kết hợp nghệ thuật chế tác đồng hồ.', 'https://empireluxury.vn/wp-content/uploads/2024/01/dong-ho-chopard-lheure-du-diamant-36mm-139419-1601-3.jpg', 3, '2025-08-11 03:03:31'),
(24, 'Chopard Imperiale', 220000000.00, '2022', 'Vàng hồng', 'Thụy Sĩ', 'Lấy cảm hứng từ vẻ đẹp vương giả của các đế chế.', 'https://frodos.com.vn/wp-content/uploads/2024/08/4m.jpg', 8, '2025-08-11 03:03:31'),
(25, 'Alpine Eagle', 300000000.00, '2023', 'Lucent Steel A223', 'Thụy Sĩ', 'Mạnh mẽ và cá tính, lấy cảm hứng từ dãy Alps hùng vĩ.', 'https://frodos.com.vn/wp-content/uploads/2021/03/Capture-253.jpg.webp', 10, '2025-08-11 03:03:31'),
(26, 'Cặp Tissot Le Locle', 45000000.00, '2023', 'Thép không gỉ', 'Thụy Sĩ', 'Sự lựa chọn hoàn hảo cho các cặp đôi yêu thích phong cách cổ điển.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtFLOC9NJ8FlOJXIwV-1HB9Vx1dZ__jOOscw&s', 25, '2025-08-11 03:03:31'),
(27, 'Cặp Longines Master', 98000000.00, '2022', 'Demi vàng', 'Thụy Sĩ', 'Biểu tượng của sự sang trọng và gắn kết bền lâu.', 'https://www.donghotot.com.vn/Data/upload/images/Product/Longines/L2_893_5_57_7-L2_257_5_59_7_n.jpg', 15, '2025-08-11 03:03:31'),
(28, 'Cặp Cartier Santos', 210000000.00, '2023', 'Thép không gỉ', 'Pháp', 'Cùng nhau khẳng định phong cách mạnh mẽ và độc đáo.', 'https://cititime.com.vn/wp-content/uploads/2022/08/dong-ho-cartier-rep-11-1.jpg', 10, '2025-08-11 03:03:31'),
(29, 'Cặp Rolex Datejust', 350000000.00, '2022', 'Demi vàng', 'Thụy Sĩ', 'Sự lựa chọn đỉnh cao, minh chứng cho tình yêu vĩnh cửu.', 'https://bizweb.dktcdn.net/100/367/913/products/dong-ho-cap-rolex-date-just-pin-36mm-28mm-9.jpg?v=1726033467783', 8, '2025-08-11 03:03:31'),
(30, 'G-Shock GA-2100', 4500000.00, '2023', 'Nhựa resin', 'Nhật Bản', 'Bền bỉ, cá tính và không bao giờ lỗi mốt.', 'https://cdn.tgdd.vn/Products/Images/7264/289339/g-shock-ga-2100-1a1dr-nam-1-2-750x500.jpg', 50, '2025-08-11 03:03:31'),
(31, 'Tissot T-Race MotoGP', 25000000.00, '2024', 'Thép không gỉ', 'Thụy Sĩ', 'Lấy cảm hứng từ những cuộc đua xe mô tô đỉnh cao.', 'https://cdn.vuanhwatch.com/media/products/20493/dong-ho-nam-tissot-t-race-motogp-chronograph-automatic-black-dial-men-s-watch-t1154273705101-mau-den-6486bd4505c95-12062023133757.jpg', 20, '2025-08-11 03:03:31'),
(32, 'TAG Heuer Carrera', 135000000.00, '2023', 'Thép không gỉ', 'Thụy Sĩ', 'Biểu tượng của tốc độ và di sản đua xe.', 'https://cdn.luxshopping.vn/Thumnails/Uploads/News/tag-heuer-carrera-cbn2a1a-ba0643-44mm.png_980_980.webp', 15, '2025-08-11 03:03:31'),
(33, 'Seiko Prospex Diver', 15500000.00, '2022', 'Thép không gỉ', 'Nhật Bản', 'Đồng hồ lặn chuyên nghiệp với chất lượng Nhật Bản.', 'https://donghoquanglam.com/100/408/269/products/spb383j1-large.png.webp', 30, '2025-08-11 03:03:31'),
(34, 'Patek Philippe 5270P', 2500000000.00, '2024', 'Bạch kim (Platinum)', 'Thụy Sĩ', 'Một trong những chiếc đồng hồ phức tạp và danh giá nhất.', 'https://empireluxury.vn/wp-content/uploads/2024/09/patek-philippe-grand-complications-5270p-014-laquered-green-8.jpg', 2, '2025-08-11 03:03:31'),
(35, 'AP Royal Oak', 1800000000.00, '2022', 'Thép không gỉ', 'Thụy Sĩ', 'Thiết kế bát giác huyền thoại của Gérald Genta.', 'https://empireluxury.vn/wp-content/uploads/2022/04/dong-ho-audemars-piguet-royal-oak-selfwinding-37mm-15450st-oo-1256st-03-1.jpg', 3, '2025-08-11 03:03:31'),
(36, 'V. Constantin Overseas', 1550000000.00, '2023', 'Vàng hồng', 'Thụy Sĩ', 'Sự thanh lịch thể thao từ một trong \'bộ ba thần thánh\'.', 'https://frodos.com.vn/wp-content/uploads/2024/08/Anh-chup-Man-hinh-2024-08-09-luc-10.59.38.png', 4, '2025-08-11 03:03:31'),
(37, 'J-LeCoultre Reverso', 980000000.00, '2022', 'Thép không gỉ', 'Thụy Sĩ', 'Thiết kế lật mặt độc đáo, một biểu tượng của Art Deco.', 'https://frodos.com.vn/wp-content/uploads/2024/07/Anh-chup-Man-hinh-2024-07-01-luc-14.18.08.png', 7, '2025-08-11 03:03:31');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_categories`
--

CREATE TABLE `product_categories` (
  `product_id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `product_categories`
--

INSERT INTO `product_categories` (`product_id`, `category_id`) VALUES
(1, 1),
(2, 1),
(3, 1),
(4, 1),
(5, 2),
(6, 2),
(7, 2),
(8, 3),
(9, 3),
(10, 3),
(11, 4),
(12, 4),
(13, 4),
(14, 4),
(15, 5),
(16, 5),
(17, 5),
(18, 5),
(19, 6),
(20, 6),
(21, 6),
(22, 6),
(23, 7),
(24, 7),
(25, 7),
(26, 7),
(27, 8),
(28, 8),
(29, 8),
(30, 8),
(31, 9),
(32, 9),
(33, 9),
(34, 9);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `rating` int(11) DEFAULT NULL CHECK (`rating` between 1 and 5),
  `comment` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `reviews`
--

INSERT INTO `reviews` (`id`, `user_id`, `product_id`, `rating`, `comment`, `created_at`) VALUES
(1, 2, 1, 5, 'Rất đẹp và sang trọng!', '2025-08-09 18:26:24'),
(2, 2, 3, 4, 'Chạy tốt, giá hợp lý.', '2025-08-09 18:26:24');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('customer','admin') DEFAULT 'customer',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `phone`, `password`, `role`, `created_at`) VALUES
(1, 'Admin', 'admin@example.com', '0123456789', '$2y$10$examplehash', 'admin', '2025-08-09 18:26:24'),
(2, 'Nguyễn Văn A', 'a@example.com', '0987654321', '$2y$10$examplehash', 'customer', '2025-08-09 18:26:24');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `cart`
--
ALTER TABLE `cart`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `product_categories`
--
ALTER TABLE `product_categories`
  ADD PRIMARY KEY (`product_id`,`category_id`),
  ADD KEY `category_id` (`category_id`);

--
-- Chỉ mục cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `cart`
--
ALTER TABLE `cart`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=38;

--
-- AUTO_INCREMENT cho bảng `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `cart`
--
ALTER TABLE `cart`
  ADD CONSTRAINT `cart_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `cart_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `product_categories`
--
ALTER TABLE `product_categories`
  ADD CONSTRAINT `product_categories_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_categories_ibfk_2` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
