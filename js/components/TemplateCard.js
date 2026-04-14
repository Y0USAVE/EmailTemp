class TemplateCard {
    /**
     * Creates and returns a DOM element for a template card.
     * @param {Object} template - The template data object.
     * @returns {HTMLElement} The constructed card element.
     */
    static create(template) {
        const card = document.createElement('div');
        card.className = 'template-card';

        const safeHtml = template.html.replace(/"/g, '&quot;');

        card.innerHTML = `
            <div class="card-preview-container">
                <iframe class="mini-preview-iframe" srcdoc="${safeHtml}" scrolling="no" tabindex="-1"></iframe>
                <div class="preview-overlay"></div>
            </div>
            <div class="card-body">
                <div style="margin-bottom: 8px;">
                    <span class="category-badge" style="display:inline-block;">${template.category}</span>
                </div>
                <h3 class="card-title" style="margin:0;">${template.title}</h3>
                <p class="card-desc" style="margin-top:10px;">${template.description}</p>
                <div class="card-actions">
                    <button class="btn btn-outline preview-btn">
                        <span class="material-symbols-outlined" style="font-size: 1.125rem">visibility</span> Preview
                    </button>
                    <button class="btn btn-primary copy-btn">
                        <span class="material-symbols-outlined" style="font-size: 1.125rem">content_copy</span> Copy
                    </button>
                </div>
            </div>
        `;

        // Event Listeners
        const previewBtn = card.querySelector('.preview-btn');
        const copyBtn = card.querySelector('.copy-btn');

        previewBtn.addEventListener('click', () => {
            const modal = document.getElementById('preview-modal');
            const iframe = document.getElementById('modal-iframe');
            const title = document.getElementById('modal-title');
            
            if(title) title.innerText = "Template Preview: " + template.title;
            // Use srcdoc to safely isolate styles
            iframe.srcdoc = template.html;
            
            // Set up copy behavior on the modal specifically for this template
            const modalCopyBtn = document.getElementById('modal-copy-btn');
            // Remove old listeners by cloning
            const newCopyBtn = modalCopyBtn.cloneNode(true);
            modalCopyBtn.parentNode.replaceChild(newCopyBtn, modalCopyBtn);
            
            newCopyBtn.addEventListener('click', async () => {
                await TemplateCard.copyRichText(template.html);
            });

            // Show modal
            modal.classList.remove('hidden');
        });

        copyBtn.addEventListener('click', async () => {
            await TemplateCard.copyRichText(template.html);
        });

        return card;
    }

    /**
     * Copies fully styled HTML directly to clipboard using a hybrid approach.
     * Tries modern ClipboardItem (text/html only) which is cleanest,
     * falls back to Selection API + execCommand if it fails or isn't supported.
     */
    static async copyRichText(htmlContent) {
        try {
            const blobHtml = new Blob([htmlContent], { type: "text/html" });
            
            if (navigator.clipboard && window.ClipboardItem) {
                const clipboardItem = new window.ClipboardItem({
                    "text/html": blobHtml
                });
                
                await navigator.clipboard.write([clipboardItem]);
                if (window.Toast) {
                    window.Toast.show('Template copied! Ready to paste in Outlook.');
                }
            } else {
                throw new Error("ClipboardItem not supported");
            }
        } catch (err) {
            console.error("Modern copy failed, trying fallback...", err);
            try {
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = htmlContent;
                tempDiv.style.position = 'absolute';
                tempDiv.style.left = '-9999px';
                tempDiv.style.top = '0';
                document.body.appendChild(tempDiv);
                
                const range = document.createRange();
                range.selectNodeContents(tempDiv);
                
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                
                document.execCommand('copy');
                
                selection.removeAllRanges();
                document.body.removeChild(tempDiv);
                
                if (window.Toast) {
                    window.Toast.show('Template copied (Fallback)! Ready to paste.');
                }
            } catch (fallbackErr) {
                console.error("Fallback copy failed:", fallbackErr);
                if (window.Toast) {
                    window.Toast.show('Failed to copy template. Please copy manually.', true);
                } else {
                    alert('Copy failed, please copy manually.');
                }
            }
        }
    }
}

window.TemplateCard = TemplateCard;
