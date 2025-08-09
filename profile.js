document.addEventListener('DOMContentLoaded', async function() {
    
    const profileContainer = document.getElementById('profile-container');

    try {
        const response = await fetch('get_user_profile.php');
        const data = await response.json();

        if (data.success) {
            const profile = data.profile;
            
            // Định dạng lại ngày tham gia
            const joinDate = new Date(profile.created_at).toLocaleDateString('vi-VN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });

            // Lấy chữ cái đầu
            const initial = profile.name.charAt(0).toUpperCase();

            // Tạo HTML để hiển thị
            const profileHTML = `
                <div class="profile-header rounded-top">
                    <div class="profile-avatar rounded-circle mx-auto fw-bold">${initial}</div>
                    <h3 class="mt-3 mb-0">${profile.name}</h3>
                    <p class="mb-0">Thành viên từ ngày ${joinDate}</p>
                </div>
                <div class="card-body p-4">
                    <h5 class="card-title mb-4">Thông tin cá nhân</h5>
                    <div class="mb-3">
                        <label class="form-label text-muted">Họ và tên</label>
                        <input type="text" class="form-control" value="${profile.name}" readonly>
                    </div>
                    <div class="mb-3">
                        <label class="form-label text-muted">Email</label>
                        <input type="email" class="form-control" value="${profile.email}" readonly>
                    </div>
                    <div class="mb-3">
                        <label class="form-label text-muted">Số điện thoại</label>
                        <input type="tel" class="form-control" value="${profile.phone}" readonly>
                    </div>
                </div>
            `;
            
            profileContainer.innerHTML = profileHTML;

        } else {
            // Trường hợp người dùng chưa đăng nhập hoặc có lỗi
            profileContainer.innerHTML = `
                <div class="text-center p-5">
                    <h3 class="text-danger">Lỗi</h3>
                    <p>${data.message || 'Không thể tải thông tin tài khoản.'}</p>
                    <a href="login.html" class="btn btn-primary mt-3">Đăng nhập ngay</a>
                </div>
            `;
        }

    } catch (error) {
        console.error("Lỗi khi tải profile:", error);
        profileContainer.innerHTML = `
            <div class="text-center p-5">
                <h3 class="text-danger">Lỗi kết nối</h3>
                <p>Đã có lỗi xảy ra. Vui lòng thử lại sau.</p>
            </div>
        `;
    }
});