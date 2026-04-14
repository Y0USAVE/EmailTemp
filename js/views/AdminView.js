class AdminView {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.PASSCODE = 'master2026';
        this.isAuthenticated = sessionStorage.getItem('admin_auth') === 'true';
        this.currentEditId = null; 
    }

    async render() {
        if (!this.isAuthenticated) {
            this.renderAuthWall();
            return;
        }
        this.renderDashboard();
    }

    renderAuthWall() {
        const adminLogin = document.getElementById('admin-login-btn');
        if(adminLogin) adminLogin.style.display = 'none';

        this.container.innerHTML = `
            <div class="admin-top-nav" style="justify-content: flex-start; padding-left: 0;">
                <button id="back-btn-auth" class="btn-header-back">
                     <span class="material-symbols-outlined icon-small" style="margin-right: 5px;">arrow_back</span> Back to Home
                </button>
            </div>
            <div class="auth-container">
                <div class="auth-card" id="auth-card">
                    <div class="auth-icon">
                        <span class="material-symbols-outlined" style="font-size: 3rem; color: #fff;">lock</span>
                    </div>
                    <h2>Admin Portal</h2>
                    <p style="color: #64748b; margin-bottom: 1.5rem;">Enter Secure Passcode...</p>
                    <input type="password" id="adminPass" class="form-input" placeholder="••••••••" style="margin-bottom: 1.5rem; text-align: center; font-size: 1.2rem; letter-spacing: 5px;">
                    <button id="loginBtn" class="btn btn-primary" style="width: 100%; padding: 12px; font-size: 1.1rem;">
                         Authenticate
                    </button>
                </div>
            </div>
        `;

        const authenticate = () => this.checkAuth();
        document.getElementById('loginBtn').addEventListener('click', authenticate);
        document.getElementById('adminPass').addEventListener('keypress', (e) => {
            if(e.key === 'Enter') authenticate();
        });
        document.getElementById('back-btn-auth').onclick = () => window.location.hash = '#/';
    }

    checkAuth() {
        const input = document.getElementById('adminPass');
        const card = document.getElementById('auth-card');

        if (input.value === this.PASSCODE) {
            card.classList.add('successPop');
            if (window.Toast) window.Toast.show('Authentication successful!');

            setTimeout(() => {
                sessionStorage.setItem('admin_auth', 'true');
                this.isAuthenticated = true;
                this.renderDashboard();
            }, 600);
        } else {
            card.classList.remove('shake');
            void card.offsetWidth;
            card.classList.add('shake');
            input.value = '';
            if (window.Toast) window.Toast.show('Incorrect Passcode', true);
        }
    }

    async renderDashboard() {
        this.templates = await window.templateService.getAllTemplates();
        this.currentEditId = null;

        this.container.innerHTML = `
            <div class="admin-top-nav">
                <button id="back-btn-dash" class="btn-header-back">
                     <span class="material-symbols-outlined icon-small" style="margin-right:5px;">arrow_back</span> Back to Home
                </button>
                <button id="logoutBtn" class="btn btn-danger" style="display:flex; align-items:center; gap:5px;">
                     <span class="material-symbols-outlined icon-small">logout</span> Logout
                </button>
            </div>

            <div class="admin-header" style="margin-bottom: 20px;">
                <h2 id="form-mode-title" style="margin:0; color:#004b79; font-size:1.8rem;">Add New Template</h2>
            </div>
            
            <div class="admin-grid">
                <div class="admin-form-card">
                    <div style="margin-bottom: 15px;">
                        <label>Title</label><br>
                        <input type="text" id="newTitle" class="form-input" style="padding:8px;" />
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label>Category</label><br>
                        <input type="text" id="newCategory" class="form-input" style="padding:8px;" />
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label>Description</label><br>
                        <input type="text" id="newDesc" class="form-input" style="padding:8px;" />
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label>HTML Content</label><br>
                        <textarea id="newHtml" class="form-input" style="height:200px; padding:8px; resize:vertical;"></textarea>
                    </div>
                    <div style="display:flex; gap:10px;">
                        <button id="saveTemplateBtn" class="btn btn-primary" style="flex:1;">Save Template</button>
                        <button id="previewFormBtn" class="btn btn-primary" style="flex:1; background: linear-gradient(135deg, #1f2937 0%, #4b5563 100%); box-shadow: none;">Preview</button>
                        <button id="cancelEditBtn" class="btn btn-danger hidden" style="flex:1;">Cancel</button>
                    </div>
                </div>

                <div class="admin-list-card">
                    <h3 style="margin-top:0;">Active Templates</h3>
                    <div id="adminTemplateList" style="display:flex; flex-direction:column; gap:10px;"></div>
                </div>
            </div>
        `;

        document.getElementById('logoutBtn').addEventListener('click', () => {
            sessionStorage.removeItem('admin_auth');
            this.isAuthenticated = false;
            window.location.hash = '#/'; 
        });

        document.getElementById('back-btn-dash').onclick = () => window.location.hash = '#/';
        document.getElementById('saveTemplateBtn').addEventListener('click', () => this.handleSave());
        document.getElementById('previewFormBtn').addEventListener('click', () => this.handlePreview());
        document.getElementById('cancelEditBtn').addEventListener('click', () => this.resetForm());

        this.renderTemplateList();
    }

    handlePreview() {
        const html = document.getElementById('newHtml').value.trim();

        if (!html) {
            if (window.Toast) window.Toast.show('Cannot preview an empty template.', true);
            return;
        }

        const modal = document.getElementById('preview-modal');
        const iframe = document.getElementById('preview-iframe');
        
        if (modal && iframe) {
            iframe.srcdoc = html;
            modal.classList.remove('hidden');

            const copyModalBtn = document.getElementById('copy-modal-btn');
            if (copyModalBtn) {
                const newCopyBtn = copyModalBtn.cloneNode(true);
                copyModalBtn.parentNode.replaceChild(newCopyBtn, copyModalBtn);
                newCopyBtn.addEventListener('click', async () => {
                    if (window.TemplateCard) {
                        await window.TemplateCard.copyRichText(html);
                    }
                });
            }

            const closeModalBtn = document.getElementById('close-modal-btn');
            if (closeModalBtn) {
                const newCloseBtn = closeModalBtn.cloneNode(true);
                closeModalBtn.parentNode.replaceChild(newCloseBtn, closeModalBtn);
                newCloseBtn.addEventListener('click', () => {
                    modal.classList.add('hidden');
                    iframe.srcdoc = '';
                });
            }
        }
    }

    renderTemplateList() {
        const listContainer = document.getElementById('adminTemplateList');
        listContainer.innerHTML = '';

        this.templates.forEach(template => {
            const item = document.createElement('div');
            item.className = 'active-template-item';
            item.innerHTML = `
                <div class="template-info" style="flex:1;">
                    <h4 style="margin:0 0 5px 0;">${template.title}</h4>
                    <span style="font-size:0.85rem; color:#666; background:#e2e8f0; padding:2px 8px; border-radius:12px;">${template.category}</span>
                </div>
                <div class="template-actions" style="display:flex; gap:10px;">
                    <button class="btn btn-outline" onclick="window.adminViewInstance.editTemplate('${template.id}')" style="padding:6px 12px; font-size:0.9rem;">
                        <span class="material-symbols-outlined icon-small">edit</span> Edit
                    </button>
                    <button class="btn btn-danger" onclick="window.adminViewInstance.deleteTemplate('${template.id}')" style="padding:6px 12px; font-size:0.9rem;">
                        <span class="material-symbols-outlined icon-small">delete</span> Delete
                    </button>
                </div>
            `;
            listContainer.appendChild(item);
        });
    }

    async deleteTemplate(id) {
        if(confirm('Are you sure you want to delete this template?')) {
            await window.templateService.deleteTemplate(id);
            this.templates = await window.templateService.getAllTemplates();
            if(this.currentEditId === id) this.resetForm();
            this.renderTemplateList();
        }
    }

    editTemplate(id) {
        const t = this.templates.find(temp => temp.id === id);
        if (t) this.loadEditData(t);
    }

    loadEditData(t) {
        this.currentEditId = t.id;
        document.getElementById('form-mode-title').innerText = 'Update Template';
        document.getElementById('newTitle').value = t.title;
        document.getElementById('newCategory').value = t.category;
        document.getElementById('newDesc').value = t.description;
        document.getElementById('newHtml').value = t.html;
        
        document.getElementById('cancelEditBtn').classList.remove('hidden');
        document.getElementById('saveTemplateBtn').innerText = 'Update Template';
    }

    resetForm() {
        this.currentEditId = null;
        document.getElementById('form-mode-title').innerText = 'Add New Template';
        document.getElementById('saveTemplateBtn').innerText = 'Save Template';
        document.getElementById('newTitle').value = '';
        document.getElementById('newCategory').value = '';
        document.getElementById('newDesc').value = '';
        document.getElementById('newHtml').value = '';
        
        document.getElementById('cancelEditBtn').classList.add('hidden');
    }

    async handleSave() {
        const title = document.getElementById('newTitle').value.trim();
        const category = document.getElementById('newCategory').value.trim();
        const desc = document.getElementById('newDesc').value.trim();
        const html = document.getElementById('newHtml').value.trim();

        if (!title || !html) {
            if (window.Toast) window.Toast.show('Title and HTML are required.', true);
            return;
        }

        const templateData = { title, category, description: desc, html };
        
        if (this.currentEditId) {
            await window.templateService.updateTemplate(this.currentEditId, templateData);
            if (window.Toast) window.Toast.show('Template updated successfully!');
        } else {
            await window.templateService.saveTemplate(templateData);
            if (window.Toast) window.Toast.show('Template saved successfully!');
        }
        
        this.resetForm();
        this.templates = await window.templateService.getAllTemplates();
        this.renderTemplateList();
    }
}

window.AdminView = AdminView;
