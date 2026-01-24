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

    // 2. Filter Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const convoItems = document.querySelectorAll('.conversation-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            convoItems.forEach(item => {
                if (filter === 'all') {
                    item.style.display = 'flex';
                } else if (filter === 'unread') {
                    item.style.display = item.classList.contains('unread') ? 'flex' : 'none';
                } else if (filter === 'archived') {
                    item.style.display = 'none'; // Simulated: no archived items in static list
                }
            });
        });
    });

    // 3. Conversation Selection Logic
    convoItems.forEach(item => {
        item.addEventListener('click', () => {
            convoItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // Mark as read if it was unread
            if (item.classList.contains('unread')) {
                item.classList.remove('unread');
                const badge = item.querySelector('.unread-badge');
                if (badge) badge.remove();
            }

            // In a real app, this would load the chat on the right
            const name = item.querySelector('h3').innerText;
            console.log(`Loading conversation with ${name}`);
            
            // For mobile: you might want to hide the list and show the chat
            if (window.innerWidth <= 768) {
                alert(`Opening chat with ${name}. (In a full app, this would transition to the chat view)`);
            }
        });
    });

    // 4. Sidebar Navigation
    const sidebarIcons = document.querySelectorAll('.icon-item');
    sidebarIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            sidebarIcons.forEach(i => i.classList.remove('active'));
            icon.classList.add('active');
        });
    });

    // 5. Logout Simulation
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
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.sidebar');
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isCollapsed) {
        sidebar.classList.add('collapsed');
    }
});
