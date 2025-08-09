<?php
require 'db_connect.php';
session_start();
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(["success" => false, "message" => "Vui lòng đăng nhập để thêm vào giỏ hàng."]);
    exit();
}
$user_id = $_SESSION['user_id'];
$data = json_decode(file_get_contents("php://input"));
$product_id = $data->productId;
$quantity = $data->quantity;
$sql_check = "SELECT id FROM carts WHERE user_id = ? AND product_id = ?";
$stmt_check = $conn->prepare($sql_check);
$stmt_check->bind_param("ii", $user_id, $product_id);
$stmt_check->execute();
$result_check = $stmt_check->get_result();
if ($result_check->num_rows > 0) {
    $sql_update = "UPDATE carts SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?";
    $stmt_update = $conn->prepare($sql_update);
    $stmt_update->bind_param("iii", $quantity, $user_id, $product_id);
    $stmt_update->execute();
} else {
    $sql_insert = "INSERT INTO carts (user_id, product_id, quantity) VALUES (?, ?, ?)";
    $stmt_insert = $conn->prepare($sql_insert);
    $stmt_insert->bind_param("iii", $user_id, $product_id, $quantity);
    $stmt_insert->execute();
}
echo json_encode(["success" => true, "message" => "Sản phẩm đã được cập nhật trong giỏ hàng."]);
$conn->close();
?>