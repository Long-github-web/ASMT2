<?php
require 'db_connect.php';

// Bắt đầu session để lưu trạng thái đăng nhập phía server
session_start();

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->email) || !isset($data->password)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Vui lòng nhập email và mật khẩu."]);
    exit();
}

$email = $conn->real_escape_string($data->email);
$password = $data->password;

// --- TÌM NGƯỜI DÙNG BẰNG EMAIL ---
$sql = "SELECT id, name, email, password FROM users WHERE email = '$email'";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    $user = $result->fetch_assoc();
    
    // --- XÁC THỰC MẬT KHẨU ---
    // So sánh mật khẩu người dùng nhập với mật khẩu đã được mã hóa trong CSDL
    if (password_verify($password, $user['password'])) {
        // Đăng nhập thành công
        
        // Tạo một mảng chứa thông tin người dùng an toàn để trả về (không bao gồm mật khẩu)
        $user_data = [
            "id" => $user['id'],
            "name" => $user['name'],
            "email" => $user['email']
        ];
        
        // Lưu thông tin vào session phía server (an toàn hơn)
        $_SESSION['user_id'] = $user['id'];
        
        http_response_code(200); // OK
        echo json_encode(["success" => true, "message" => "Đăng nhập thành công!", "user" => $user_data]);

    } else {
        // Sai mật khẩu
        http_response_code(401); // Unauthorized
        echo json_encode(["success" => false, "message" => "Mật khẩu không chính xác."]);
    }
} else {
    // Không tìm thấy email
    http_response_code(404); // Not Found
    echo json_encode(["success" => false, "message" => "Email không tồn tại."]);
}

$conn->close();
?>