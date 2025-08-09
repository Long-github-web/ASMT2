document.addEventListener('DOMContentLoaded', function() {

    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');

    const registerErrorMessage = document.getElementById('register-error-message');
    const loginErrorMessage = document.getElementById('login-error-message');

    // Hàm hiển thị thông báo
    function showAuthMessage(element, message, isSuccess = false) {
        element.textContent = message;
        element.style.display = 'block';
        element.classList.remove('alert-danger', 'alert-success');
        element.classList.add(isSuccess ? 'alert-success' : 'alert-danger');
    }

    // Xử lý Đăng ký
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const name = document.getElementById('register-name').value.trim();
            const email = document.getElementById('register-email').value.trim();
            const phone = document.getElementById('register-phone').value.trim();
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            
            // Validation phía client (vẫn giữ để có trải nghiệm tốt)
            if (!name || !email || !phone || !password || !confirmPassword) {
                showAuthMessage(registerErrorMessage, 'Vui lòng điền đầy đủ thông tin.');
                return;
            }
            if (password !== confirmPassword) {
                showAuthMessage(registerErrorMessage, 'Mật khẩu nhập lại không khớp.');
                return;
            }
            
            try {
                const response = await fetch('register.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, phone, password })
                });

                const result = await response.json();

                if (result.success) {
                    showAuthMessage(registerErrorMessage, result.message, true);
                    registerForm.reset();
                } else {
                    showAuthMessage(registerErrorMessage, result.message, false);
                }
            } catch (error) {
                showAuthMessage(registerErrorMessage, 'Đã có lỗi kết nối. Vui lòng thử lại.', false);
                console.error('Error:', error);
            }
        });
    }

    // Xử lý Đăng nhập
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;

            if (!email || !password) {
                showAuthMessage(loginErrorMessage, 'Vui lòng nhập email và mật khẩu.');
                return;
            }
            
            try {
                const response = await fetch('login.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email, password })
                });
                
                const result = await response.json();

                if (result.success) {
                    // Đăng nhập thành công, lưu thông tin người dùng vào localStorage để trang chủ sử dụng
                    localStorage.setItem('timepiece_currentUser', JSON.stringify(result.user));
                    
                    showAuthMessage(loginErrorMessage, result.message + ' Đang chuyển hướng...', true);
                    setTimeout(() => {
                        window.location.href = 'Watchselling.html'; // Chuyển về trang chủ
                    }, 1500);

                } else {
                    showAuthMessage(loginErrorMessage, result.message, false);
                }
            } catch (error) {
                showAuthMessage(loginErrorMessage, 'Đã có lỗi kết nối. Vui lòng thử lại.', false);
                console.error('Error:', error);
            }
        });
    }
});