document.addEventListener('DOMContentLoaded', () => {
    // DOM element references
    const photoUpload = document.getElementById('photoUpload');
    const profileImg = document.getElementById('profileImg');
    const cancelBtn = document.querySelector('.btn-cancel');

    // Show custom toast notification
    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Handle profile photo upload
    photoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 2 * 1024 * 1024) {
            const reader = new FileReader();
            reader.onload = (e) => profileImg.src = e.target.result;
            reader.readAsDataURL(file);
        } else {
            showToast('Please select an image file under 2MB');
        }
    });

    // Handle form submissions
    document.querySelectorAll('.account-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Changes saved successfully!');
        });
    });

    // Handle cancel button
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            const activeForm = document.querySelector('.settings-section.active .account-form');
            if (activeForm) activeForm.reset();
        });
    }

    // Handle settings navigation switching
    document.querySelectorAll('.settings-nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const section = item.getAttribute('data-section');
            if (section) {
                document.querySelectorAll('.settings-nav-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                document.querySelectorAll('.settings-section').forEach(s => s.classList.remove('active'));
                document.getElementById(section).classList.add('active');
            }
        });
    });

    // Handle textarea character count
    const textarea = document.querySelector('textarea');
    const charCount = document.querySelector('.char-count');
    if (textarea && charCount) {
        textarea.addEventListener('input', () => {
            charCount.textContent = `${textarea.value.length}/200`;
        });
    }

    // Handle country selector dropdown
    document.querySelectorAll('.country-option').forEach(option => {
        option.addEventListener('click', function() {
            const code = this.getAttribute('data-code');
            const flag = this.getAttribute('data-flag');
            const selected = this.closest('.country-select').querySelector('.country-selected');
            selected.querySelector('img').src = `https://flagcdn.com/w20/${flag}.png`;
            selected.querySelector('span').textContent = code;
        });
    });

    // Handle custom select dropdowns
    document.querySelectorAll('.select-option').forEach(option => {
        option.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            const selected = this.closest('.custom-select').querySelector('.select-selected span');
            selected.textContent = value;
        });
    });

    // Handle password visibility toggle
    document.querySelectorAll('.toggle-password').forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            } else {
                input.type = 'password';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            }
        });
    });

    // Handle security card collapse/expand
    document.querySelectorAll('.security-card-header').forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const chevron = this.querySelector('.fa-chevron-down');
            if (content && content.classList.contains('security-card-content')) {
                if (content.style.display === 'none') {
                    content.style.display = 'block';
                    chevron.style.transform = 'rotate(0deg)';
                } else {
                    content.style.display = 'none';
                    chevron.style.transform = 'rotate(-90deg)';
                }
            }
        });
    });

    // Handle password validation requirements
    const newPasswordInput = document.querySelector('#security-section .input-group:nth-child(2) input');
    if (newPasswordInput) {
        newPasswordInput.addEventListener('input', function() {
            const value = this.value;
            const requirements = document.querySelectorAll('.requirement');
            
            // Check minimum length requirement
            if (value.length >= 8) {
                requirements[0].classList.add('valid');
            } else {
                requirements[0].classList.remove('valid');
            }
            
            // Check number and special character requirement
            if (/\d/.test(value) && /[!@#$%^&*]/.test(value)) {
                requirements[1].classList.add('valid');
            } else {
                requirements[1].classList.remove('valid');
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
