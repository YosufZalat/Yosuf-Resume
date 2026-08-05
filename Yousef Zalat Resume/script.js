// Script for Yosuf Zalat Interactive Resume
document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Functionality
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        const themeIcon = themeToggleBtn.querySelector('i');
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
        }

        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            if (currentTheme === 'light') {
                document.documentElement.removeAttribute('data-theme');
                if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
                localStorage.setItem('theme', 'light');
            }
        });
    }
    // PDF Modal Preview Logic
    const previewPdfBtn = document.getElementById('preview-pdf-btn');
    const pdfModal = document.getElementById('pdf-modal');
    const closePdfModalBtn = document.getElementById('close-pdf-modal');

    if (previewPdfBtn && pdfModal && closePdfModalBtn) {
        previewPdfBtn.addEventListener('click', () => {
            pdfModal.classList.add('active');
            pdfModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        const closeModal = () => {
            pdfModal.classList.remove('active');
            pdfModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        };

        closePdfModalBtn.addEventListener('click', closeModal);

        // Close on clicking backdrop
        pdfModal.addEventListener('click', (e) => {
            if (e.target === pdfModal) closeModal();
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && pdfModal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // Modal Download Button - Instant Forced Download via Data URI
    const modalDownloadBtn = document.getElementById('modal-download-btn');
    if (modalDownloadBtn) {
        modalDownloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const downloadUrl = window.RESUME_PDF_B64 || 'My-Resume.pdf';
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = 'Yosuf_Zalat_Resume.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    }
    // Copy Email to Clipboard Feature
    const emailPill = document.getElementById('email-pill');
    if (emailPill) {
        emailPill.addEventListener('click', (e) => {
            e.preventDefault();
            const email = 'yossefalbob66@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                showToast('Email copied to clipboard!');
            }).catch(() => {
                window.location.href = `mailto:${email}`;
            });
        });
    }

    // Scroll active link navigation
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Toast Notification helper
    function showToast(message) {
        const existingToast = document.querySelector('.toast');
        if (existingToast) existingToast.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #38bdf8;
            color: #0f172a;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 700;
            font-size: 0.9rem;
            box-shadow: 0 10px 25px rgba(56, 189, 248, 0.4);
            z-index: 1000;
            animation: fadeIn 0.3s ease, fadeOut 0.3s 2.7s ease forwards;
        `;
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
        document.body.appendChild(toast);

        setTimeout(() => toast.remove(), 3000);
    }
});
