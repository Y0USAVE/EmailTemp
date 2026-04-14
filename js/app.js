// Main Application Bootstrapper
document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Router
    const router = new window.Router();
    
    // Register Routes
    router.addRoute('/', window.PublicView);
    router.addRoute('/admin', window.AdminView);
    
    // Trigger initial route load
    router.loadRoute();

    // Global Modal Close Logic
    const closeBtn = document.getElementById('modal-close-btn');
    const modal = document.getElementById('preview-modal');
    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            // clear iframe
            document.getElementById('modal-iframe').srcdoc = '';
        });
        // Click outside to close
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                document.getElementById('modal-iframe').srcdoc = '';
            }
        });
    }
});
