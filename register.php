<?php
require 'db_connect.php';

// Đọc dữ liệu JSON được gửi từ JavaScript
$data = json_decode(file_get_contents("php://input"));

// Kiểm tra xem dữ liệu có tồn tại không
if (!isset($data->name) || !isset($data->email) || !isset($data->phone) || !isset($data->password)) {
    http_response_code(400); // Bad Request
    echo json_encode(["success" => false, "message" => "Vui lòng điền đầy đủ thông tin."]);
    exit();
}

// Lấy dữ liệu và làm sạch
$name = $conn->real_escape_string($data->name);
$email = $conn->real_escape_string($data->email);
$phone = $conn->real_escape_string($data->phone);
$password = $data->password;

// --- VALIDATION PHÍA SERVER ---
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Email không hợp lệ."]);
    exit();
}
if (strlen($password) < 6) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Mật khẩu phải có ít nhất 6 ký tự."]);
    exit();
}

// --- KIỂM TRA EMAIL ĐÃ TỒN TẠI CHƯA ---
$sql_check = "SELECT id FROM users WHERE email = '$email'";
$result_check = $conn->query($sql_check);
if ($result_check->num_rows > 0) {
    http_response_code(409); // Conflict
    echo json_encode(["success" => false, "message" => "Email này đã được sử dụng."]);
    $conn->close();
    exit();
}

// --- MÃ HÓA MẬT KHẨU ---
// Đây là bước bảo mật CỰC KỲ QUAN TRỌNG
$hashed_password = password_hash($password, PASSWORD_DEFAULT);

// --- LƯU VÀO CƠ SỞ DỮ LIỆU ---
$sql_insert = "INSERT INTO users (name, email, phone, password) VALUES ('$name', '$email', '$phone', '$hashed_password')";

if ($conn->query($sql_insert) === TRUE) {
    http_response_code(201); // Created
    echo json_encode(["success" => true, "message" => "Đăng ký thành công!"]);
} else {
    http_response_code(500); // Internal Server Error
    echo json_encode(["success" => false, "message" => "Đã có lỗi xảy ra. Vui lòng thử lại. Error: " . $conn->error]);
}

$conn->close();
?>