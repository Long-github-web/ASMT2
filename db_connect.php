<?php
session_start();
// Thiết lập headers để trả về JSON và cho phép truy cập từ mọi nguồn (CORS)
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

$servername = "localhost";
$username = "root"; // Giữ nguyên nếu bạn dùng XAMPP mặc định
$password = "";     // Giữ nguyên nếu bạn dùng XAMPP mặc định
$dbname = "watchstore"; // <<<====== ĐÃ CẬP NHẬT TÊN CSDL TẠI ĐÂY

// Tạo kết nối
$conn = new mysqli($servername, $username, $password, $dbname);

// Đặt charset để hỗ trợ tiếng Việt
$conn->set_charset("utf8");

// Kiểm tra kết nối
if ($conn->connect_error) {
    // Trả về lỗi dưới dạng JSON và dừng thực thi
    http_response_code(500); // Lỗi máy chủ
    die(json_encode(["success" => false, "message" => "Connection failed: " . $conn->connect_error]));
}
?>