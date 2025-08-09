<?php
require 'db_connect.php';
session_start();

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(["success" => false, "message" => "Vui lòng đăng nhập."]);
    exit();
}

$user_id = $_SESSION['user_id'];
$data = json_decode(file_get_contents("php://input"));
$product_db_id = $data->productDbId; // Lấy ID (số) của sản phẩm

$sql = "DELETE FROM carts WHERE user_id = ? AND product_id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $user_id, $product_db_id);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Sản phẩm đã được xóa khỏi giỏ hàng."]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Lỗi khi xóa sản phẩm."]);
}

$stmt->close();
$conn->close();
?>