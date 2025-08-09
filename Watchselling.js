document.addEventListener('DOMContentLoaded', function() {
    
    // ================== SECTION 0: KHAI BÁO BIẾN TOÀN CỤC ==================
    let allProductsData = []; // Biến này sẽ lưu toàn bộ sản phẩm từ CSDL
    const featuredProductsRow = document.getElementById('featured-products-row');
    const allProductsRow = document.getElementById('all-products-row');
    const viewAllBtn = document.getElementById('view-all-products-btn');
    const allProductsContainer = document.getElementById('all-products-container');
    const bottomCollapseBtnContainer = document.getElementById('bottom-collapse-btn-container');
    
    // ================== SECTION 0.5: USER AUTHENTICATION LOGIC ==================
    function checkLoginStatus() {
        const currentUserJSON = localStorage.getItem('timepiece_currentUser');
        const userAccountSection = document.getElementById('user-account-section');
        if (!userAccountSection) return;

        const loginButton = userAccountSection.querySelector('a[href="login.html"]');
        const userDropdown = userAccountSection.querySelector('#user-dropdown');

        if (currentUserJSON) {
            const currentUser = JSON.parse(currentUserJSON);
            if(loginButton) loginButton.style.display = 'none';
            if(userDropdown) userDropdown.style.display = 'block';

            const userInitialsBadge = document.getElementById('user-initials');
            const userNameDisplay = document.getElementById('user-name-display');
            if (userInitialsBadge && userNameDisplay) {
                userInitialsBadge.textContent = currentUser.name.charAt(0).toUpperCase();
                userNameDisplay.textContent = currentUser.name.split(' ').pop();
            }
        } else {
            if(loginButton) loginButton.style.display = 'block';
            if(userDropdown) userDropdown.style.display = 'none';
        }
        updateCartUI(); // Tải giỏ hàng sau khi đã biết trạng thái đăng nhập
    }

    const logoutButton = document.getElementById('logout-btn');
    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('timepiece_currentUser');
            window.location.reload();
        });
    }

    // ================== SECTION 1: FETCH DATA & POPULATE PAGE ==================
    async function fetchAndDisplayProducts() {
        try {
            const response = await fetch('get_products.php');
            const data = await response.json();

            if (data.success) {
                allProductsData = data.products; 
                populateFeaturedProducts(allProductsData);
                populateMegaMenu(allProductsData);
                restoreViewAllState();
            } else {
                console.error("Lỗi khi tải sản phẩm từ CSDL:", data.message);
            }
        } catch (error) {
            console.error("Lỗi mạng hoặc JSON khi tải sản phẩm:", error);
        }
    }

    function createProductCardHTML(product) {
        return `
            <div class="col-md-3 mb-4">
                <div class="card product-card h-100" 
                     data-product-db-id="${product.id}" data-product-id="${product.product_id_str}"
                     data-product-name="${product.name}" data-product-price="${product.price}" 
                     data-product-image="${product.image_url}" data-product-description="${product.description}"
                     data-product-year="${product.year}" data-product-material="${product.material}" 
                     data-product-origin="${product.origin}">
                    <a href="product-detail.html" class="product-link text-decoration-none">
                        <div class="product-image-container"><img src="${product.image_url}" class="card-img-top" alt="${product.name}"></div>
                        <div class="card-body pb-0"><h5 class="card-title text-dark">${product.name}</h5></div>
                    </a>
                    <div class="card-body pt-0">
                        <p class="card-text text-muted">${product.material}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <div><span class="fw-bold">${parseInt(product.price).toLocaleString('vi-VN')}₫</span></div>
                            <a href="#" class="btn btn-sm btn-outline-primary add-to-cart-btn"><i class="fas fa-cart-plus"></i></a>
                        </div>
                    </div>
                </div>
            </div>`;
    }
    
    function populateFeaturedProducts(products) {
        if (!featuredProductsRow) return;
        const bestsellerProducts = products.filter(p => p.category === 'bestseller').slice(0, 4);
        featuredProductsRow.innerHTML = bestsellerProducts.map(createProductCardHTML).join('');
    }

    function populateMegaMenu(products) {
        const categories = ['rolex', 'omega', 'hublot', 'cartier', 'chopard', 'couple', 'sports', 'luxury'];
        categories.forEach(category => {
            const container = document.querySelector(`#${category}-content .row`);
            if (container) {
                const categoryProducts = products.filter(p => p.category === category);
                container.innerHTML = categoryProducts.map(p => `
                    <div class="col-md-3 col-6">
                        <div class="mega-product-card" data-product-db-id="${p.id}" data-product-id="${p.product_id_str}" data-product-name="${p.name}" data-product-price="${p.price}" data-product-image="${p.image_url}" data-product-description="${p.description}" data-product-year="${p.year}" data-product-material="${p.material}" data-product-origin="${p.origin}">
                            <div class="mega-product-image-container"><img src="${p.image_url}" class="mega-product-img" alt="${p.name}"></div>
                            <h6 class="mega-product-title">${p.name}</h6>
                            <div class="mega-product-price">${parseInt(p.price).toLocaleString('vi-VN')}₫</div>
                            <a href="#" class="btn btn-sm btn-outline-primary mt-2">Xem ngay</a>
                        </div>
                    </div>
                `).join('');
            }
        });
    }

    // ================== SECTION 1.5: DROPDOWN, SCROLL & MEGA MENU (RESTORED) ==================
    const dropdowns = document.querySelectorAll('.dropdown-mega');
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', () => dropdown.querySelector('.dropdown-menu').classList.add('show'));
        dropdown.addEventListener('mouseleave', () => dropdown.querySelector('.dropdown-menu').classList.remove('show'));
    });
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    // Bỏ qua các nút đã có logic riêng
    if (anchor.id === 'back-to-top-btn' || anchor.dataset.bsToggle) return; 

    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // KIỂM TRA QUAN TRỌNG: Chỉ xử lý nếu href không phải là '#' đơn thuần
        if (href === '#') {
            e.preventDefault(); // Ngăn nó nhảy lên đầu trang
            return; // Dừng lại, không làm gì cả
        }

        if (this.closest('.dropdown-menu-mega') || this.classList.contains('popular-search-term')) {
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
    });
});
    const megaMenu = document.querySelector('.dropdown-menu-mega');
    if (megaMenu) {
        const productTitleElement = megaMenu.querySelector('#mega-product-title');
        const contentBlocks = megaMenu.querySelectorAll('.mega-product-content');
        function resetToBestsellers(){ productTitleElement.innerHTML = 'Sản phẩm bán chạy'; contentBlocks.forEach(block => block.classList.remove('active')); const bestsellerBlock = megaMenu.querySelector('#bestsellers-content'); if (bestsellerBlock) bestsellerBlock.classList.add('active'); }
        megaMenu.addEventListener('click', function(e) {
            if (e.target.closest('a[data-target]')) e.stopPropagation();
            if (e.target.closest('.mega-menu-back-btn')) { e.preventDefault(); resetToBestsellers(); return; }
            const link = e.target.closest('a[data-target]');
            if (!link || link.classList.contains('category-toggle')) return;
            e.preventDefault();
            const targetId = link.dataset.target;
            if (targetId === 'bestsellers-content') { resetToBestsellers(); return; }
            const linkText = link.textContent.trim();
            let newTitle = linkText;
            const mainCategoryLink = link.closest('li.category-item')?.querySelector('.main-category-link span');
            if (mainCategoryLink && mainCategoryLink.textContent.trim() !== linkText) newTitle = mainCategoryLink.textContent.trim() + ' - ' + linkText;
            productTitleElement.innerHTML = `<span class="mega-menu-back-btn" title="Quay lại Sản phẩm bán chạy" style="cursor: pointer; font-weight: normal; margin-right: 8px;"><i class="fas fa-chevron-left small"></i></span><span>${newTitle}</span>`;
            contentBlocks.forEach(block => block.classList.remove('active'));
            const targetBlock = megaMenu.querySelector('#' + targetId);
            if (targetBlock) targetBlock.classList.add('active');
        });
        const categoryToggles = megaMenu.querySelectorAll('.category-toggle');
        categoryToggles.forEach(toggle => {
            toggle.addEventListener('click', function(e) {
                e.stopPropagation(); e.preventDefault();
                this.closest('.category-item').classList.toggle('active');
            });
        });
    }

    // ================== SECTION 4: VIEW ALL & COLLAPSE LOGIC ==================
    function collapseProducts() {
        sessionStorage.removeItem('viewAllState');
        if(allProductsContainer) allProductsContainer.style.display = 'none';
        if(bottomCollapseBtnContainer) bottomCollapseBtnContainer.innerHTML = '';
        if(viewAllBtn) viewAllBtn.style.display = 'inline-block';
        document.querySelectorAll('.collapse-products-btn').forEach(btn => btn.style.display = 'none');
    }
    
    function generateAllProducts() {
        if(!allProductsRow) return;
        const displayProducts = allProductsData.filter(p => p.category !== 'bestseller');
        allProductsRow.innerHTML = displayProducts.map(createProductCardHTML).join('');
        const bottomButtonHtml = `<a href="#" class="btn btn-outline-secondary px-4 collapse-products-btn"><i class="fas fa-chevron-up me-2"></i>THU GỌN</a>`;
        bottomCollapseBtnContainer.innerHTML = bottomButtonHtml;
        allProductsContainer.style.display = 'block';
        viewAllBtn.style.display = 'none';
        document.querySelectorAll('.collapse-products-btn').forEach(btn => btn.style.display = 'inline-block');
    }

    function restoreViewAllState() {
        if (sessionStorage.getItem('viewAllState') === 'open' && allProductsData.length > 0) {
            generateAllProducts();
        }
    }

    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function(e) {
            e.preventDefault();
            generateAllProducts();
            allProductsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            sessionStorage.setItem('viewAllState', 'open');
        });
    }
    
    // ================== SECTION 5: BACK TO TOP LOGIC ==================
    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { backToTopBtn.classList.add('show'); } 
            else { backToTopBtn.classList.remove('show'); }
        });
        backToTopBtn.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }
    
    // ================== SECTION 6 & 7: SEARCH & AUTOCOMPLETE (RESTORED) ==================
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('main-search-input');
    const suggestionsContainer = document.getElementById('search-suggestions-container');
    
    if (searchInput && suggestionsContainer) {
        searchInput.addEventListener('input', function() {
            const query = this.value.trim().toLowerCase();
            suggestionsContainer.innerHTML = '';
            if (query.length === 0) { suggestionsContainer.style.display = 'none'; return; }
            const filteredProducts = allProductsData.filter(p => p.name.toLowerCase().includes(query)).slice(0, 5);
            if (filteredProducts.length > 0) {
                filteredProducts.forEach(product => {
                    const suggestionItem = document.createElement('a');
                    suggestionItem.href = '#'; // Sẽ được xử lý bởi logic tìm kiếm
                    suggestionItem.className = 'search-suggestion-item';
                    suggestionItem.innerHTML = `<img src="${product.image_url}" alt="${product.name}" class="suggestion-img"><span class="suggestion-text">${product.name}</span>`;
                    suggestionsContainer.appendChild(suggestionItem);
                });
                suggestionsContainer.style.display = 'block';
            } else {
                suggestionsContainer.style.display = 'none';
            }
        });
        suggestionsContainer.addEventListener('click', function(e) {
            const clickedItem = e.target.closest('.search-suggestion-item');
            if (clickedItem) {
                e.preventDefault();
                const selectedText = clickedItem.querySelector('.suggestion-text').textContent;
                searchInput.value = selectedText;
                suggestionsContainer.style.display = 'none';
                searchForm.dispatchEvent(new Event('submit'));
            }
        });
    }
    if(searchForm){
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Đây là một hàm tìm kiếm đơn giản, bạn có thể mở rộng nó
            alert(`Bạn đã tìm kiếm: ${searchInput.value}`);
        });
    }

    // ================== SECTION 8: DATABASE CART LOGIC ==================
   async function updateCartUI() {
    const currentUser = JSON.parse(localStorage.getItem('timepiece_currentUser'));
    const cartIconBadge = document.querySelector('#cartDropdown .badge');
    const cartDropdownMenu = document.querySelector('[aria-labelledby="cartDropdown"]');
    if (!cartDropdownMenu) return;
    const cartItemsContainer = cartDropdownMenu.querySelector('#cart-items-container');
    const cartSummary = cartDropdownMenu.querySelector('#cart-summary');
    
    // TÌM NÚT THANH TOÁN
    const checkoutBtn = document.getElementById('checkout-btn');

    if (!currentUser) {
        cartItemsContainer.innerHTML = '<p class="text-center text-muted small">Vui lòng đăng nhập để xem giỏ hàng.</p>';
        if (cartIconBadge) cartIconBadge.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'none';
        if (checkoutBtn) {
            // VÔ HIỆU HÓA NÚT NẾU CHƯA ĐĂNG NHẬP
            checkoutBtn.classList.add('disabled');
            checkoutBtn.setAttribute('aria-disabled', 'true');
        }
        cartDropdownMenu.querySelector('h5').textContent = `Giỏ hàng`;
        return;
    }

    try {
        const response = await fetch('get_cart.php');
        const data = await response.json();

        if (data.success) {
            const cart = data.cart;
            cartItemsContainer.innerHTML = '';
            let totalItems = 0;
            let subtotal = 0;

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p class="text-center text-muted small">Giỏ hàng của bạn đang trống.</p>';
                cartIconBadge.style.display = 'none';
                cartSummary.style.display = 'none';
                if (checkoutBtn) {
                    // VÔ HIỆU HÓA NÚT NẾU GIỎ HÀNG TRỐNG
                    checkoutBtn.classList.add('disabled');
                    checkoutBtn.setAttribute('aria-disabled', 'true');
                }
                cartDropdownMenu.querySelector('h5').textContent = `Giỏ hàng`;
            } else {
                // CÓ SẢN PHẨM TRONG GIỎ
                cart.forEach(item => {
                    const itemHTML = `...`; // Giữ nguyên code tạo item
                    cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
                    totalItems += parseInt(item.quantity);
                    subtotal += parseFloat(item.price) * parseInt(item.quantity);
                });
                
                cartIconBadge.textContent = totalItems;
                cartIconBadge.style.display = 'block';
                cartSummary.querySelector('.subtotal-value').textContent = subtotal.toLocaleString('vi-VN') + '₫';
                cartSummary.style.display = 'block';
                if (checkoutBtn) {
                    // KÍCH HOẠT LẠI NÚT KHI CÓ SẢN PHẨM
                    checkoutBtn.classList.remove('disabled');
                    checkoutBtn.removeAttribute('aria-disabled');
                }
                cartDropdownMenu.querySelector('h5').textContent = `Giỏ hàng (${totalItems})`;
            }
        }
    } catch (error) {
        console.error("Lỗi khi tải giỏ hàng:", error);
    }
}

    // ================== SECTION 9: DYNAMIC IMAGE MODAL LOGIC ==================
    const imageModal = document.getElementById('imageModal');
    if (imageModal) {
        imageModal.addEventListener('show.bs.modal', function (event) {
            const triggerImage = event.relatedTarget;
            const title = triggerImage.getAttribute('data-title');
            const highResImgSrc = triggerImage.getAttribute('data-img-src');
            const modalTitle = imageModal.querySelector('#modalTitle');
            const modalImage = imageModal.querySelector('#modalImage');
            modalTitle.textContent = title;
            modalImage.src = highResImgSrc;
            modalImage.alt = title;
        });
    }

    // ================== SECTION 10: EVENT DELEGATION FOR ALL CLICKS ==================
    document.body.addEventListener('click', async function(e) {
        const currentUser = JSON.parse(localStorage.getItem('timepiece_currentUser'));

        // Thêm vào giỏ hàng
        if (e.target.closest('.add-to-cart-btn')) {
            e.preventDefault();
            if (!currentUser) {
                alert('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!');
                window.location.href = 'login.html';
                return;
            }
            const card = e.target.closest('.card.product-card, .mega-product-card');
            if (card) {
                const productDbId = card.dataset.productDbId;
                if (!productDbId) return console.error("Không tìm thấy ID sản phẩm.");
                try {
                    const response = await fetch('add_to_cart.php', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ productDbId: productDbId, quantity: 1 })
                    });
                    const result = await response.json();
                    if (result.success) {
                        await updateCartUI();
                        const notification = document.createElement('div');
                        notification.className = 'add-to-cart-notification';
                        notification.textContent = 'Đã thêm vào giỏ hàng!';
                        document.body.appendChild(notification);
                        setTimeout(() => notification.remove(), 2000);
                    } else { alert(result.message); }
                } catch (error) { console.error("Lỗi khi thêm vào giỏ:", error); }
            }
        }
        
        // Xử lý click nút "Xóa khỏi giỏ hàng"
const removeFromCartBtn = e.target.closest('.remove-from-cart-btn');
if (removeFromCartBtn) {
    e.preventDefault();
    e.stopPropagation(); // <<< THÊM DÒNG NÀY ĐỂ NGĂN SỰ KIỆN LAN TRUYỀN

    if (!currentUser) return; 

    const cartItem = removeFromCartBtn.closest('.cart-item');
    const productDbId = cartItem.dataset.id;
    
    try {
        await fetch('remove_from_cart.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productDbId: productDbId })
        });
        await updateCartUI();
    } catch(error) {
        console.error("Lỗi khi xóa khỏi giỏ:", error);
    }
}

        // Xem chi tiết sản phẩm
        if (e.target.closest('.product-link')) {
            const card = e.target.closest('.card.product-card, .mega-product-card');
            if (card) {
                const productData = {
                    db_id: card.dataset.productDbId,
                    id: card.dataset.productId,
                    name: card.dataset.productName,
                    price: card.dataset.productPrice,
                    image: card.dataset.productImage,
                    description: card.dataset.productDescription,
                    year: card.dataset.productYear,
                    material: card.dataset.productMaterial,
                    origin: card.dataset.productOrigin
                };
                sessionStorage.setItem('currentProduct', JSON.stringify(productData));
            }
        }
        
        // Thu gọn
        if (e.target.matches('.collapse-products-btn') || e.target.closest('.collapse-products-btn')) {
            e.preventDefault();
            collapseProducts();
        }
    });

    // ========== CUỐI CÙNG, KHỞI CHẠY CÁC CHỨC NĂNG CHÍNH ==========
    checkLoginStatus();
    fetchAndDisplayProducts();
    document.body.classList.remove('js-loading');
});