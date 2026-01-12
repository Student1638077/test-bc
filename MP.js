document.addEventListener('DOMContentLoaded', () => {
    // Get user data from localStorage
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

    // Sidebar navigation interaction
    const sidebarIcons = document.querySelectorAll('.icon-item');
    sidebarIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            sidebarIcons.forEach(i => i.classList.remove('active'));
            icon.classList.add('active');
        });
    });

    // Wishlist toggle
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const icon = btn.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            icon.style.color = icon.classList.contains('fas') ? '#e74c3c' : '#666';
        });
    });

    // Logout simulation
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

    // Filter search simulation
    const filterSearch = document.querySelector('.filter-search input');
    filterSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            if (title.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
