document.addEventListener('DOMContentLoaded', () => {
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

    // 2. Tab Switching Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const requestCards = document.querySelectorAll('.request-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const status = btn.getAttribute('data-status');

            // Filter cards
            requestCards.forEach(card => {
                if (status === 'all' || card.getAttribute('data-status') === status) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Sidebar Navigation
    const sidebarIcons = document.querySelectorAll('.icon-item');
    sidebarIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            sidebarIcons.forEach(i => i.classList.remove('active'));
            icon.classList.add('active');
        });
    });

    // 4. Action Buttons Simulation
    const btnViews = document.querySelectorAll('.btn-view');
    const btnCancels = document.querySelectorAll('.btn-cancel');

    btnViews.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.closest('.request-card').querySelector('h3').innerText;
            alert(`Redirecting to details for: ${productName}`);
        });
    });

    btnCancels.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.closest('.request-card').querySelector('h3').innerText;
            if (confirm(`Are you sure you want to cancel your request for ${productName}?`)) {
                btn.closest('.request-card').style.opacity = '0.5';
                btn.closest('.request-card').style.pointerEvents = 'none';
                btn.innerText = 'Cancelled';
                alert(`Request for ${productName} has been cancelled.`);
            }
        });
    });

    // 5. Logout Simulation
    const logoutBtn = document.querySelector('.logout-icon');
    logoutBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to logout?")) {
            const userData = JSON.parse(localStorage.getItem('agro_user'));
            if (userData) {
                userData.isLoggedIn = false;
                localStorage.setItem('agro_user', JSON.stringify(userData));
            }
            alert("Logged out successfully!");
            window.location.href = '../agro-login-page/index.html';
        }
    });
});
});
});
