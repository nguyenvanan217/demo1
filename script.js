document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('main-sidebar');
    const tabBtns = document.querySelectorAll('.tab-btn');

    // Mobile Menu Toggle
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (sidebar.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-bars');
            }
        });
    }

    // Tab Switching Logic
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Logic to filter content could be added here
            console.log(`Switched to tab: ${btn.textContent}`);
        });
    });

    // Reaction Interaction Simulation
    const reactionItems = document.querySelectorAll('.reaction-item');
    reactionItems.forEach(item => {
        item.addEventListener('click', function() {
            const countSpan = this.querySelector('span') || this;
            let count = parseInt(this.textContent.trim().split(' ')[1] || this.textContent.trim());
            
            // Toggle effect
            if (this.classList.contains('reacted')) {
                this.classList.remove('reacted');
                count--;
            } else {
                this.classList.add('reacted');
                count++;
                
                // Add a small animation
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
            
            // Update UI
            const icon = this.querySelector('i').outerHTML;
            this.innerHTML = `${icon} ${count}`;
        });
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('active') && 
            !sidebar.contains(e.target) && 
            e.target !== menuToggle && 
            !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
            menuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
        }
    });
});
