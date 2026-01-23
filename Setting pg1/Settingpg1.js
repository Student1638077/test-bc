document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.settings-form');
    const photoUpload = document.getElementById('photo-upload');
    const profileImg = document.getElementById('profile-img');
    const menuItems = document.querySelectorAll('.menu-item');
    const sidebarIcons = document.querySelectorAll('.icon-item');

    // Handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            fullName: document.getElementById('full-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            location: document.getElementById('location').value,
            company: document.getElementById('company').value
        };

        console.log('Saving changes...', formData);
        
        // Show a simple feedback
        const saveBtn = document.querySelector('.btn-save');
        const originalText = saveBtn.textContent;
        
        saveBtn.textContent = 'Saving...';
        saveBtn.disabled = true;
        
        setTimeout(() => {
            saveBtn.textContent = 'Saved!';
            saveBtn.style.backgroundColor = '#2ecc71';
            
            setTimeout(() => {
                saveBtn.textContent = originalText;
                saveBtn.style.backgroundColor = '';
                saveBtn.disabled = false;
            }, 2000);
        }, 1000);
    });

    // Handle photo upload preview
    photoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                profileImg.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Handle menu item selection
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // Update the right side title based on selection
            const title = item.querySelector('span').textContent;
            document.querySelector('.settings-form-container h2').textContent = title;
        });
    });

    // Handle sidebar icon selection
    sidebarIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            sidebarIcons.forEach(i => i.classList.remove('active'));
            icon.classList.add('active');
        });
    });

    // Cancel button functionality
    document.querySelector('.btn-cancel').addEventListener('click', () => {
        if (confirm('Are you sure you want to discard changes?')) {
            form.reset();
        }
    });
});
