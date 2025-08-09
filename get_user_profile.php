<?php
require 'db_connect.php';
session_start();

// Kiểm tra xem người dùng đã đăng nhập chưa
if (!isset($_SESSION['user_id'])) {
    http_response_code(401); // Unauthorized
    echo json_encode(["success" => false, "message" => "Vui lòng đăng nhập để xem thông tin."]);
    exit();
}

$user_id = $_SESSION['user_id'];

// Truy vấn để lấy thông tin người dùng, không lấy mật khẩu
$sql = "SELECT id, name, email, phone, created_at FROM users WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user_profile = $result->fetch_assoc();
    echo json_encode(["success" => true, "profile" => $user_profile]);
} else {
    http_response_code(404); // Not Found
    echo json_encode(["success" => false, "message" => "Không tìm thấy thông tin người dùng."]);
}

$stmt->close();
$conn->close();
?>