document.addEventListener('DOMContentLoaded', function() {
    
    const orderSummaryContainer = document.getElementById('order-summary-items');
    const subtotalEl = document.getElementById('summary-subtotal');
    const totalEl = document.getElementById('summary-total');
    const checkoutForm = document.getElementById('checkout-form');
    const successAlert = document.getElementById('success-alert');

    // Hàm tải và hiển thị tóm tắt giỏ hàng từ CSDL
    async function loadCartSummary() {
        try {
            // Bước 1: Gọi API để lấy giỏ hàng thật từ CSDL
            const response = await fetch('get_cart.php');
            const data = await response.json();

            // Bước 2: Kiểm tra xem giỏ hàng có sản phẩm không
            if (data.success && data.cart.length > 0) {
                // Nếu có sản phẩm, thì mới tiến hành hiển thị
                let subtotal = 0;
                orderSummaryContainer.innerHTML = ''; 

                data.cart.forEach(item => {
                    const itemHTML = `
                        <div class="d-flex justify-content-between align-items-center mb-3">
                            <div class="d-flex align-items-center">
                                <img src="${item.image_url}" alt="${item.name}" class="img-fluid rounded" style="width: 60px;">
                                <div class="ms-3">
                                    <p class="mb-0 fw-bold">${item.name}</p>
                                    <small class="text-muted">Số lượng: ${item.quantity}</small>
                                </div>
                            </div>
                            <span class="fw-bold">${(item.price * item.quantity).toLocaleString('vi-VN')}₫</span>
                        </div>`;
                    orderSummaryContainer.insertAdjacentHTML('beforeend', itemHTML);
                    subtotal += item.price * item.quantity;
                });
                
                subtotalEl.textContent = subtotal.toLocaleString('vi-VN') + '₫';
                totalEl.textContent = subtotal.toLocaleString('vi-VN') + '₫';
            } else {
                // Nếu giỏ hàng trong CSDL trống, chuyển về trang chủ
                alert("Giỏ hàng của bạn đang trống. Đang quay về trang chủ...");
                window.location.href = 'Watchselling.html';
            }
        } catch (error) {
            console.error("Lỗi khi tải tóm tắt giỏ hàng:", error);
            alert("Không thể tải thông tin giỏ hàng. Vui lòng thử lại.");
            window.location.href = 'Watchselling.html';
        }
    }

    // Gọi hàm để tải giỏ hàng ngay khi trang được mở
    loadCartSummary(); 

    // Xử lý khi nhấn nút "ĐẶT HÀNG"
    checkoutForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        if (checkoutForm.checkValidity()) {
            const formData = {
                name: document.getElementById('customer-name').value,
                email: document.getElementById('customer-email').value,
                phone: document.getElementById('customer-phone').value,
                address: document.getElementById('customer-address').value,
                notes: document.getElementById('customer-notes').value,
            };

            try {
                const response = await fetch('place_order.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                const result = await response.json();

                if (result.success) {
                    successAlert.style.display = 'block';
                    document.querySelector('button[form="checkout-form"]').disabled = true;
                    document.querySelectorAll('#checkout-form input, #checkout-form textarea').forEach(el => el.disabled = true);
                    
                    setTimeout(() => {
                        window.location.href = 'Watchselling.html';
                    }, 2000);
                } else {
                    alert('Lỗi: ' + result.message);
                }
            } catch (error) {
                alert('Đã có lỗi kết nối. Vui lòng thử lại.');
                console.error('Lỗi khi đặt hàng:', error);
            }
        } else {
            checkoutForm.reportValidity();
        }
    });
});