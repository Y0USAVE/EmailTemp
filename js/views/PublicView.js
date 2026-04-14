class PublicView {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.currentPreviewHtml = '';
    }

    async render() {
        this.container.innerHTML = `
            <div class="search-container">
                <input type="text" id="searchInput" class="search-input" placeholder="Search templates by name or category...">
            </div>
            <div id="templateGrid" class="template-grid"></div>
        `;

        this.templateGrid = document.getElementById('templateGrid');
        this.searchInput = document.getElementById('searchInput');

        // Setup global modal logic once
        this.setupModalLogic();
        
        // Ensure back-btn is hidden in Public View
        const backBtn = document.getElementById('back-btn');
        if(backBtn) backBtn.style.display = 'none';

        // Bind Admin Login
        const adminLogin = document.getElementById('admin-login-btn');
        if(adminLogin) {
            adminLogin.onclick = () => window.location.hash = '#/admin';
            adminLogin.style.display = 'block';
        }

        this.templates = await window.templateService.getAllTemplates();
        this.renderCards(this.templates);

        this.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
    }

    setupModalLogic() {
        const copyModalBtn = document.getElementById('copy-modal-btn');
        const closeModalBtn = document.getElementById('close-modal-btn');
        const modal = document.getElementById('preview-modal');
        const iframe = document.getElementById('preview-iframe');

        if (closeModalBtn && modal) {
            // Replace node to ensure clean event listeners
            const newCloseBtn = closeModalBtn.cloneNode(true);
            closeModalBtn.parentNode.replaceChild(newCloseBtn, closeModalBtn);
            
            newCloseBtn.addEventListener('click', () => {
                modal.classList.add('hidden');
                iframe.srcdoc = '';
            });
        }

        if (copyModalBtn) {
            const newCopyBtn = copyModalBtn.cloneNode(true);
            copyModalBtn.parentNode.replaceChild(newCopyBtn, copyModalBtn);
            
            newCopyBtn.addEventListener('click', async () => {
                if (this.currentPreviewHtml && window.TemplateCard) {
                    await window.TemplateCard.copyRichText(this.currentPreviewHtml);
                }
            });
        }
    }

    renderCards(templatesToRender) {
        this.templateGrid.innerHTML = '';
        
        if (templatesToRender.length === 0) {
            this.templateGrid.innerHTML = `<p style="text-align:center; padding: 2rem;">No templates found.</p>`;
            return;
        }

        templatesToRender.forEach(template => {
            // Use TemplateCard to build the structural UI
            const card = window.TemplateCard.create(template);
            
            // Hijack the "Preview" button inside the card specifically for PublicView Modal
            const previewBtn = card.querySelector('.preview-btn');
            if (previewBtn) {
                // Clear out the TemplateCard.js native window.open logic (if it exists)
                const cleanPreviewBtn = previewBtn.cloneNode(true);
                previewBtn.parentNode.replaceChild(cleanPreviewBtn, previewBtn);

                cleanPreviewBtn.addEventListener('click', () => {
                    const modal = document.getElementById('preview-modal');
                    const iframe = document.getElementById('preview-iframe');
                    
                    if (modal && iframe) {
                        this.currentPreviewHtml = template.html;
                        iframe.srcdoc = template.html;
                        modal.classList.remove('hidden');
                    }
                });
            }

            this.templateGrid.appendChild(card);
        });
    }

    handleSearch(query) {
        const lowerQuery = query.toLowerCase();
        const filtered = this.templates.filter(t => 
            t.title.toLowerCase().includes(lowerQuery) || 
            t.category.toLowerCase().includes(lowerQuery)
        );
        this.renderCards(filtered);
    }
}

window.PublicView = PublicView;
