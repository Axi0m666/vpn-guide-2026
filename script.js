/**
 * VPN Guide 2026 - Основной JavaScript файл
 * Функционал: cookie-баннер, мобильное меню, FAQ, анимации, аналитика
 */

// ========================================
// УТИЛИТАРНЫЕ ФУНКЦИИ
// ========================================

function hasCookieConsent() {
    try {
        return localStorage.getItem('cookieConsent') === 'true';
    } catch (e) {
        return false;
    }
}

function acceptCookies() {
    try {
        localStorage.setItem('cookieConsent', 'true');
        hideCookieBanner();
        
        if (typeof gtag !== 'undefined') {
            gtag('consent', 'update', {
                'ad_storage': 'granted',
                'analytics_storage': 'granted'
            });
        }
    } catch (e) {
        console.warn('Не удалось сохранить настройки cookies');
    }
}

function hideCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (!banner) return;
    
    banner.classList.remove('show');
    setTimeout(() => {
        banner.style.display = 'none';
    }, 300);
}

function showCookieBanner() {
    if (hasCookieConsent()) {
        const banner = document.getElementById('cookie-banner');
        if (banner) banner.style.display = 'none';
        return;
    }
    
    const banner = document.getElementById('cookie-banner');
    if (!banner) return;
    
    setTimeout(() => {
        banner.classList.add('show');
    }, 500);
}

// ========================================
// АНИМАЦИИ ПРИ СКРОЛЛЕ
// ========================================

function initScrollAnimations() {
    const sections = document.querySelectorAll('.section-animate, .hero, footer');
    
    if (!sections.length) return;
    
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.classList.add('section-animate');
        observer.observe(section);
    });
}

// ========================================
// МОБИЛЬНОЕ МЕНЮ
// ========================================

function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (!menuBtn || !navLinks) return;
    
    const spans = menuBtn.querySelectorAll('span');
    
    function toggleMenu() {
        const isOpen = navLinks.classList.toggle('active');
        menuBtn.setAttribute('aria-expanded', isOpen);
        
        if (isOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
    
    function closeMenu() {
        navLinks.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
    
    menuBtn.addEventListener('click', toggleMenu);
    
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
}

// ========================================
// FAQ АККОРДЕОН
// ========================================

function initFaqAccordion() {
    const questions = document.querySelectorAll('.faq-question');
    
    if (!questions.length) return;
    
    questions.forEach(button => {
        button.addEventListener('click', () => {
            const item = button.parentElement;
            const answer = button.nextElementSibling;
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherBtn = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                    if (otherAnswer) otherAnswer.hidden = true;
                }
            });
            
            item.classList.toggle('active');
            button.setAttribute('aria-expanded', !isActive);
            if (answer) answer.hidden = isActive;
        });
    });
}

// ========================================
// ОТСЛЕЖИВАНИЕ КЛИКОВ
// ========================================

function trackClick(vpnName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            'event_category': 'affiliate',
            'event_label': vpnName,
            'transport_type': 'beacon'
        });
    }
}

// ========================================
// НАВИГАЦИЯ И СКРОЛЛ
// ========================================

function initScrollManagement() {
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    
    window.scrollTo(0, 0);
    
    window.addEventListener('keydown', (e) => {
        if (e.key === 'F5') {
            e.preventDefault();
            window.location.href = window.location.pathname;
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// ЗАПУСК
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initMobileMenu();
    initFaqAccordion();
    initScrollManagement();
    initSmoothScroll();
    showCookieBanner();
    
    document.body.classList.add('js-loaded');
});

// Для тестирования: сброс cookies через консоль - resetCookies()
window.resetCookies = function() {
    try {
        localStorage.removeItem('cookieConsent');
        location.reload();
    } catch (e) {
        console.error('Ошибка сброса cookies');
    }
};