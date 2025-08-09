<?php
require 'db_connect.php';
session_start();

// 1. KIỂM TRA ĐĂNG NHẬP
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(["success" => false, "message" => "Vui lòng đăng nhập để đặt hàng."]);
    exit();
}

$user_id = $_SESSION['user_id'];
$data = json_decode(file_get_contents("php://input"));

// 2. LẤY VÀ XÁC THỰC DỮ LIỆU FORM
$name = $data->name ?? '';
$email = $data->email ?? '';
$phone = $data->phone ?? '';
$address = $data->address ?? '';
$notes = $data->notes ?? '';

if (empty($name) || empty($email) || empty($phone) || empty($address)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Vui lòng điền đầy đủ thông tin giao hàng."]);
    exit();
}

// Bắt đầu một "giao dịch" (transaction)
// Điều này đảm bảo tất cả các lệnh SQL hoặc là thành công hết, hoặc là thất bại hết.
// Tránh trường hợp tạo đơn hàng nhưng không thêm được sản phẩm.
$conn->begin_transaction();

try {
    // 3. LẤY SẢN PHẨM TỪ GIỎ HÀNG (BẢNG carts)
    $sql_cart = "SELECT p.id, p.price, c.quantity FROM carts c JOIN products p ON c.product_id = p.id WHERE c.user_id = ?";
    $stmt_cart = $conn->prepare($sql_cart);
    $stmt_cart->bind_param("i", $user_id);
    $stmt_cart->execute();
    $cart_items_result = $stmt_cart->get_result();

    if ($cart_items_result->num_rows === 0) {
        throw new Exception("Giỏ hàng của bạn đang trống.");
    }

    $cart_items = [];
    $total_amount = 0;
    while ($row = $cart_items_result->fetch_assoc()) {
        $cart_items[] = $row;
        $total_amount += $row['price'] * $row['quantity'];
    }

    // 4. TẠO ĐƠN HÀNG MỚI TRONG BẢNG `orders`
    $sql_order = "INSERT INTO orders (user_id, customer_name, customer_email, customer_phone, customer_address, notes, total_amount) VALUES (?, ?, ?, ?, ?, ?, ?)";
    $stmt_order = $conn->prepare($sql_order);
    $stmt_order->bind_param("isssssd", $user_id, $name, $email, $phone, $address, $notes, $total_amount);
    $stmt_order->execute();
    
    // Lấy ID của đơn hàng vừa được tạo
    $order_id = $conn->insert_id;

    // 5. THÊM TỪNG SẢN PHẨM VÀO BẢNG `order_items`
    $sql_items = "INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)";
    $stmt_items = $conn->prepare($sql_items);

    foreach ($cart_items as $item) {
        $stmt_items->bind_param("iiid", $order_id, $item['id'], $item['quantity'], $item['price']);
        $stmt_items->execute();
    }

    // 6. XÓA SẠCH GIỎ HÀNG CŨ TRONG BẢNG `carts`
    $sql_clear_cart = "DELETE FROM carts WHERE user_id = ?";
    $stmt_clear_cart = $conn->prepare($sql_clear_cart);
    $stmt_clear_cart->bind_param("i", $user_id);
    $stmt_clear_cart->execute();

    // Nếu tất cả các bước trên thành công, xác nhận giao dịch
    $conn->commit();
    http_response_code(201); // Created
    echo json_encode(["success" => true, "message" => "Đặt hàng thành công!", "order_id" => $order_id]);

} catch (Exception $e) {
    // Nếu có bất kỳ lỗi nào xảy ra, hủy bỏ tất cả các thay đổi
    $conn->rollback();
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Đặt hàng thất bại: " . $e->getMessage()]);
}

$conn->close();
?>