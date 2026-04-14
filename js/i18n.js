const dictionary = {
    en: {
        adminAccess: "Admin Access",
        searchPlaceholder: "Search templates by name or category...",
        noTemplates: "No templates found.",
        copyModalTitle: "Template Preview",
        copyHTML: "Copy HTML",
        closeModal: "Close",
        preview: "Preview",
        copy: "Copy",
        backToHome: "Back",
        logout: "Logout",
        addNewTemplate: "Add New Template",
        updateTemplate: "Update Template",
        titleLabel: "Title",
        categoryLabel: "Category",
        descLabel: "Description",
        htmlLabel: "HTML Content",
        saveTemplate: "Save Template",
        cancelEdit: "Cancel",
        activeTemplates: "Active Templates",
        edit: "Edit",
        delete: "Delete",
        deleteConfirm: "Delete this template?",
        enterPasscode: "Enter Secure Passcode...",
        authenticate: "Authenticate",
        incorrectPass: "Incorrect Passcode",
        authSuccess: "Authentication successful!",
        copySuccess: "Template copied (Fallback)! Ready to paste.",
        copySuccessRich: "Template copied! Ready to paste in Outlook."
    },
    ar: {
        adminAccess: "لوحة التحكم",
        searchPlaceholder: "ابحث عن طريق الاسم أو التصنيف...",
        noTemplates: "لم يتم العثور على نماذج.",
        copyModalTitle: "معاينة النموذج",
        copyHTML: "نسخ الكود",
        closeModal: "إغلاق",
        preview: "معاينة",
        copy: "نسخ",
        backToHome: "عودة",
        logout: "تسجيل الخروج",
        addNewTemplate: "إضافة نموذج جديد",
        updateTemplate: "تحديث النموذج",
        titleLabel: "عنوان النموذج",
        categoryLabel: "التصنيف",
        descLabel: "الوصف",
        htmlLabel: "كود HTML",
        saveTemplate: "حفظ النموذج",
        cancelEdit: "إلغاء",
        activeTemplates: "النماذج النشطة",
        edit: "تعديل",
        delete: "حذف",
        deleteConfirm: "هل أنت متأكد من حذف هذا النموذج؟",
        enterPasscode: "أدخل كلمة المرور السرية...",
        authenticate: "تسجيل الدخول",
        incorrectPass: "كلمة المرور غير صحيحة",
        authSuccess: "تم تسجيل الدخول بنجاح!",
        copySuccess: "تم النسخ بنجاح! جاهز للصق.",
        copySuccessRich: "تم النسخ بنجاح! جاهز للصق في Outlook."
    }
};

window.currentLang = localStorage.getItem('mg_lang') || 'en';
document.documentElement.lang = window.currentLang;
document.documentElement.dir = window.currentLang === 'ar' ? 'rtl' : 'ltr';

window.t = function(key) {
    return dictionary[window.currentLang][key] || key;
};

window.toggleLanguage = function() {
    window.currentLang = window.currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('mg_lang', window.currentLang);
    document.documentElement.lang = window.currentLang;
    document.documentElement.dir = window.currentLang === 'ar' ? 'rtl' : 'ltr';
    window.location.reload(); 
};

// Theme functionality setup alongside i18n
window.currentTheme = localStorage.getItem('mg_theme') || 'light';
if (window.currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
}

window.toggleTheme = function() {
    window.currentTheme = window.currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('mg_theme', window.currentTheme);
    if (window.currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
};
