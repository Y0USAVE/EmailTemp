class Toast {
    static show(message, isError = false) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        
        // Setup visual indication
        if (isError) {
            toast.style.borderLeftColor = '#ef4444'; // Red error
            toast.innerHTML = `<span class="material-symbols-outlined" style="color: #ef4444">error</span> <span>${message}</span>`;
        } else {
            toast.innerHTML = `<span class="material-symbols-outlined" style="color: var(--primary-blue)">check_circle</span> <span>${message}</span>`;
        }

        container.appendChild(toast);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease-in reverse forwards';
            setTimeout(() => {
                if (container.contains(toast)) {
                    container.removeChild(toast);
                }
            }, 300); // Wait for reverse animation
        }, 3000);
    }
}

window.Toast = Toast;
