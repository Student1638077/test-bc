document.addEventListener('DOMContentLoaded', () => {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || '12093';

    // 1. Dynamic User Initials from localStorage
    const userData = JSON.parse(localStorage.getItem('agro_user'));
    const userInitials = document.getElementById('userInitials');

    if (userData && userData.fullName) {
        const names = userData.fullName.split(' ');
        let initials = '';
        if (names.length >= 2) {
            initials = names[0][0] + names[1][0];
        } else {
            initials = names[0][0] + (names[0][1] || '');
        }
        userInitials.innerText = initials.toUpperCase();
    } else {
        userInitials.innerText = "RH";
    }

    // 2. Quantity Selector Logic (Main Page)
    const minusBtn = document.getElementById('minusBtn');
    const plusBtn = document.getElementById('plusBtn');
    const quantityInput = document.getElementById('quantityInput');
    const minOrder = 70;
    const step = 10;

    if (minusBtn && plusBtn && quantityInput) {
        minusBtn.addEventListener('click', () => {
            let currentVal = parseInt(quantityInput.value);
            if (currentVal > minOrder) {
                quantityInput.value = currentVal - step;
            }
        });

        plusBtn.addEventListener('click', () => {
            let currentVal = parseInt(quantityInput.value);
            quantityInput.value = currentVal + step;
        });
    }

    // 3. Modal Logic
    const quoteModal = document.getElementById('quoteModal');
    const btnOpenQuote = document.querySelector('.btn-quote');
    const btnCloseModal = document.getElementById('closeModal');
    const modalQtyInput = document.getElementById('modalQty');
    const calcQty = document.getElementById('calcQty');
    const calcTotal = document.getElementById('calcTotal');
    const pricePerUnit = 160500;

    if (btnOpenQuote) {
        btnOpenQuote.addEventListener('click', () => {
            quoteModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scroll
        });
    }

    if (btnCloseModal) {
        btnCloseModal.addEventListener('click', () => {
            quoteModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === quoteModal) {
            quoteModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Dynamic Calculation in Modal
    if (modalQtyInput) {
        modalQtyInput.addEventListener('input', (e) => {
            const val = parseInt(e.target.value) || 0;
            calcQty.innerText = val;
            const total = val * pricePerUnit;
            calcTotal.innerText = `₦${total.toLocaleString()}`;
        });
    }

    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = quoteForm.querySelector('.btn-send-request');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert("Your purchase request has been sent successfully!");
                btn.innerHTML = originalText;
                btn.disabled = false;
                quoteModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                quoteForm.reset();
            }, 2000);
        });
    }

    // 4. Thumbnail Gallery Interaction
    const thumbnails = document.querySelectorAll('.thumb-placeholder');
    const mainImgPlaceholder = document.querySelector('.main-img-placeholder');

    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImgPlaceholder.innerText = `Product View ${index + 1}`;
            mainImgPlaceholder.style.backgroundColor = index % 2 === 0 ? '#f0f0f0' : '#e9ecef';
        });
    });

    // 5. Sidebar Navigation
    const sidebarIcons = document.querySelectorAll('.icon-item');
    sidebarIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            sidebarIcons.forEach(i => i.classList.remove('active'));
            icon.classList.add('active');
        });
    });

    // 6. Save & Share Simulation
    const btnSave = document.querySelector('.btn-save');
    const btnShare = document.querySelector('.btn-share');

    if (btnSave) {
        btnSave.addEventListener('click', () => {
            const icon = btnSave.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            icon.style.color = icon.classList.contains('fas') ? '#e74c3c' : 'inherit';
            alert(icon.classList.contains('fas') ? "Product saved!" : "Product removed!");
        });
    }

    if (btnShare) {
        btnShare.addEventListener('click', () => {
            navigator.clipboard.writeText(window.location.href).then(() => {
                alert("Link copied to clipboard!");
            });
        });
    }

    // 7. Logout Simulation
    const logoutBtn = document.querySelector('.logout-icon');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to logout?")) {
                alert("Logged out successfully!");
                window.location.href = '../agro-login-page/index.html';
            }
        });
    }
});

// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('collapsed');
    localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
}

// Restore sidebar state
window.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.sidebar');
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isCollapsed) {
        sidebar.classList.add('collapsed');
    }
});
