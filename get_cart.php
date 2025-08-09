<?php
require 'db_connect.php';
session_start();

// Kiểm tra xem người dùng đã đăng nhập chưa bằng cách xem session
if (!isset($_SESSION['user_id'])) {
    // Nếu chưa đăng nhập, trả về một giỏ hàng trống
    echo json_encode(["success" => true, "cart" => []]);
    exit();
}

$user_id = $_SESSION['user_id'];

// Câu lệnh SQL sử dụng JOIN để lấy thông tin chi tiết của sản phẩm từ giỏ hàng
$sql = "SELECT 
            p.id, 
            p.product_id_str,
            p.name, 
            p.price, 
            p.image_url, 
            c.quantity 
        FROM carts c 
        JOIN products p ON c.product_id = p.id 
        WHERE c.user_id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

$cart_items = [];
while ($row = $result->fetch_assoc()) {
    $cart_items[] = $row;
}

echo json_encode(["success" => true, "cart" => $cart_items]);

$stmt->close();
$conn->close();
?>