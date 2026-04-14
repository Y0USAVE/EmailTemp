// Mock initial data
const defaultTemplates = [
    {
        id: '1',
        title: 'Master Group Welcome Email',
        description: 'Standard welcome email for new clients or employees.',
        category: 'Onboarding',
        html: `
            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px;">
                <tr>
                    <td bgcolor="#004b79" style="background-color: #004b79; padding: 20px; text-align: center; color: #ffffff;">
                        <h2 style="margin: 0; color: #ffffff;">Welcome to Master Group</h2>
                    </td>
                </tr>
                <tr>
                    <td bgcolor="#ffffff" style="background-color: #ffffff; padding: 20px; color: #333333;">
                        <p style="margin-top: 0;">Hello [Name],</p>
                        <p>We are thrilled to welcome you to the Master Group family. Our team is dedicated to providing you with the best experience possible.</p>
                        <p>Please do not hesitate to reach out if you have any questions.</p>
                        <br/>
                        <table border="0" cellspacing="0" cellpadding="0">
                            <tr>
                                <td align="center" bgcolor="#00a2e8" style="background-color: #00a2e8; border-radius: 4px;">
                                    <a href="#" style="font-size: 16px; font-family: sans-serif; color: #ffffff; text-decoration: none; display: inline-block; padding: 12px 24px; font-weight: bold;">Get Started</a>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td bgcolor="#f8fafc" style="background-color: #f8fafc; padding: 15px; text-align: center; font-size: 12px; color: #64748b;">
                        &copy; 2026 Master Group. All rights reserved.
                    </td>
                </tr>
            </table>
        `
    },
    {
        id: '2',
        title: 'Monthly Newsletter',
        description: 'Template for internal company updates or client newsletters.',
        category: 'Newsletter',
        html: `
            <table border="0" cellpadding="0" cellspacing="0" width="100%" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px;">
                <tr>
                    <td bgcolor="#00a2e8" style="background-color: #00a2e8; padding: 20px; text-align: center; color: #ffffff;">
                        <h2 style="margin: 0; color: #ffffff;">Monthly Update</h2>
                    </td>
                </tr>
                <tr>
                    <td bgcolor="#ffffff" style="background-color: #ffffff; padding: 20px; color: #333333;">
                        <h3 style="color: #004b79; margin-top: 0;">This Month's Highlights</h3>
                        <ul style="margin-left: 20px; padding: 0;">
                            <li>Project Alpha Launch</li>
                            <li>Q3 Goals Achieved</li>
                            <li>New Team Members</li>
                        </ul>
                        <p>Thank you for your continued hard work and dedication.</p>
                    </td>
                </tr>
            </table>
        `
    }
];

class TemplateService {
    constructor() {
        this.STORAGE_KEY = 'mg_templates_v2';
        this._initializeData();
    }

    _initializeData() {
        const existingData = localStorage.getItem(this.STORAGE_KEY);
        if (!existingData) {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(defaultTemplates));
        }
    }

    async getAllTemplates() {
        // Simulate async network request
        return new Promise((resolve) => {
            setTimeout(() => {
                const data = JSON.parse(localStorage.getItem(this.STORAGE_KEY));
                resolve(data);
            }, 300);
        });
    }

    async getTemplateById(id) {
        const templates = await this.getAllTemplates();
        return templates.find(t => t.id === id);
    }

    async saveTemplate(template) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const templates = JSON.parse(localStorage.getItem(this.STORAGE_KEY));
                template.id = Date.now().toString(); // simple ID generator
                templates.unshift(template);
                localStorage.setItem(this.STORAGE_KEY, JSON.stringify(templates));
                resolve(template);
            }, 300);
        });
    }

    async updateTemplate(id, updatedData) {
        return new Promise((resolve) => {
            setTimeout(() => {
                let templates = JSON.parse(localStorage.getItem(this.STORAGE_KEY));
                const index = templates.findIndex(t => t.id === id);
                if (index > -1) {
                    templates[index] = { ...templates[index], ...updatedData, id }; // ensure ID is preserved
                    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(templates));
                    resolve(templates[index]);
                } else {
                    resolve(null);
                }
            }, 300);
        });
    }

    async deleteTemplate(id) {
        return new Promise((resolve) => {
            setTimeout(() => {
                let templates = JSON.parse(localStorage.getItem(this.STORAGE_KEY));
                templates = templates.filter(t => t.id !== id);
                localStorage.setItem(this.STORAGE_KEY, JSON.stringify(templates));
                resolve(true);
            }, 300);
        });
    }
}

// Export as singleton
window.templateService = new TemplateService();
