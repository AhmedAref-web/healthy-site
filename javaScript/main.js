// استخدام تقنيات ES6 الحديثة
"use strict";

// 1. تحريك أشرطة المهارات عند التمرير إليها
const animateSkills = () => {
    const skillBars = document.querySelectorAll('.progress-line span');
    const skillsSection = document.getElementById('tech-skills');
    
    if (!skillsSection) return;

    const sectionPos = skillsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3;

    if (sectionPos < screenPos) {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        });
    }
};

// 2. معالجة نموذج التواصل وإظهار رسالة نجاح
const handleFormSubmission = () => {
    const form = document.getElementById('contact-form');
    
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        
        alert(`أهلاً يا ${name}! تم إرسال رسالتك بنجاح. سنقوم بالتواصل معك بخصوص التحول الرقمي قريباً.`);
        
        form.reset(); 
    });
};

// 3. إضافة تأثير التمرير السلس للروابط
const smoothScroll = () => {
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
};

// دالة إدارة زر العودة للأعلى
const setupBackToTop = () => {
    const backToTopBtn = document.getElementById('back-to-top');

    if (!backToTopBtn) return;

    const toggleBackToTopBtn = () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    window.addEventListener('scroll', toggleBackToTopBtn);
    backToTopBtn.addEventListener('click', scrollToTop);
};

document.addEventListener('DOMContentLoaded', setupBackToTop);
window.addEventListener('scroll', animateSkills);
window.addEventListener('DOMContentLoaded', () => {
    handleFormSubmission();
    smoothScroll();
});
