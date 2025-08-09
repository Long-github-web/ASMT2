document.addEventListener('DOMContentLoaded', function() {
    
    // Đọc dữ liệu sản phẩm từ sessionStorage
    const productDataJSON = sessionStorage.getItem('currentProduct');
    const container = document.getElementById('product-detail-container');

    if (!productDataJSON) {
        container.innerHTML = `
            <div class="text-center p-5">
                <h2>Không tìm thấy thông tin sản phẩm</h2>
                <p>Có lỗi xảy ra hoặc bạn đã truy cập trực tiếp trang này.</p>
                <a href="Watchselling.html" class="btn btn-primary mt-3">Quay về Trang Chủ</a>
            </div>
        `;
        return;
    }

    const product = JSON.parse(productDataJSON);
    document.title = product.name;

    // Điền thông tin vào các phần tử
    document.getElementById('product-image').src = product.image;
    document.getElementById('product-image').alt = product.name;
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = parseInt(product.price).toLocaleString('vi-VN') + '₫';
    document.getElementById('product-year').textContent = product.year || 'N/A';
    document.getElementById('product-material').textContent = product.material || 'N/A';
    document.getElementById('product-origin').textContent = product.origin || 'N/A';
    document.getElementById('product-description').textContent = product.description;

    const currentUser = JSON.parse(localStorage.getItem('timepiece_currentUser'));

    // ==========================================================
    // LOGIC CHO CÁC NÚT BẤM (ĐÃ NÂNG CẤP)
    // ==========================================================
    
    // Nút Thêm vào giỏ
    const addToCartButton = document.getElementById('detail-add-to-cart');
    if(addToCartButton) {
        addToCartButton.addEventListener('click', async function() {
            if (!currentUser) {
                alert('Vui lòng đăng nhập để sử dụng chức năng này!');
                window.location.href = 'login.html';
                return;
            }

            const quantity = 1; // Giả sử số lượng là 1
            const productDbId = product.db_id; // Lấy ID số từ CSDL

            try {
                const response = await fetch('add_to_cart.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ productDbId: productDbId, quantity: quantity })
                });
                const result = await response.json();

                if (result.success) {
                    alert(`${quantity} sản phẩm "${product.name}" đã được thêm vào giỏ hàng!`);
                } else {
                    alert('Lỗi: ' + result.message);
                }
            } catch (error) {
                console.error("Lỗi khi thêm vào giỏ:", error);
                alert('Có lỗi kết nối, vui lòng thử lại.');
            }
        });
    }

    // Nút Đặt hàng ngay
    const buyNowButton = document.getElementById('buy-now-btn');
    if(buyNowButton) {
        buyNowButton.addEventListener('click', async function() {
            if (!currentUser) {
                alert('Vui lòng đăng nhập để sử dụng chức năng này!');
                window.location.href = 'login.html';
                return;
            }

            const quantity = 1; 
            const productDbId = product.db_id;

            try {
                // Bước 1: Thêm sản phẩm vào giỏ hàng trong CSDL
                const response = await fetch('add_to_cart.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ productDbId: productDbId, quantity: quantity })
                });
                const result = await response.json();

                // Bước 2: Nếu thêm thành công, chuyển đến trang thanh toán
                if (result.success) {
                    window.location.href = 'checkout.html';
                } else {
                    alert('Lỗi: ' + result.message);
                }
            } catch (error) {
                console.error("Lỗi khi đặt hàng ngay:", error);
                alert('Có lỗi kết nối, vui lòng thử lại.');
            }
        });
    }

    // Nút Quay lại mua sắm
    const backButton = document.getElementById('back-to-shopping-btn');
    if (backButton) {
        backButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.history.back();
        });
    }

});