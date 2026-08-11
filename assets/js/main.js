document.addEventListener('DOMContentLoaded', () => {
    // Dark Mode Toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for theme preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        if(themeToggleBtn) themeToggleBtn.innerHTML = '☀️'; // Sun icon for dark mode
    } else if (currentTheme === 'light') {
        body.classList.remove('dark-mode');
        if(themeToggleBtn) themeToggleBtn.innerHTML = '🌙'; // Moon icon for light mode
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '☀️';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '🌙';
            }
        });
    }

    // RTL Setup
    const savedDir = localStorage.getItem('dir');
    if (savedDir) {
        document.documentElement.setAttribute('dir', savedDir);
    }

    // RTL Toggle
    const rtlToggleBtn = document.getElementById('rtl-toggle');
    if (rtlToggleBtn) {
        rtlToggleBtn.addEventListener('click', () => {
            const currentDir = document.documentElement.getAttribute('dir');
            if (currentDir === 'rtl') {
                document.documentElement.setAttribute('dir', 'ltr');
                localStorage.setItem('dir', 'ltr');
            } else {
                document.documentElement.setAttribute('dir', 'rtl');
                localStorage.setItem('dir', 'rtl');
            }
        });
    }

    // Mobile Menu Toggle and Drawer Restructuring
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (mobileMenuBtn && navLinks) {
        // Clone nav actions into mobile drawer if they exist
        if (navActions) {
            const mobileActionsContainer = document.createElement('div');
            mobileActionsContainer.className = 'mobile-nav-actions';
            
            Array.from(navActions.children).forEach(child => {
                if (child.id !== 'mobile-menu-btn') {
                    const clone = child.cloneNode(true);
                    if (clone.id) clone.id = 'mobile-' + clone.id;
                    mobileActionsContainer.appendChild(clone);
                }
            });
            navLinks.appendChild(mobileActionsContainer);

            // Hook up mobile action toggles to original buttons
            const mobileThemeToggle = document.getElementById('mobile-theme-toggle');
            if (mobileThemeToggle) {
                mobileThemeToggle.addEventListener('click', () => {
                    const origBtn = document.getElementById('theme-toggle');
                    if(origBtn) origBtn.click();
                    mobileThemeToggle.innerHTML = origBtn.innerHTML;
                });
            }
            
            const mobileRtlToggle = document.getElementById('mobile-rtl-toggle');
            if (mobileRtlToggle) {
                mobileRtlToggle.addEventListener('click', () => {
                    const origBtn = document.getElementById('rtl-toggle');
                    if(origBtn) origBtn.click();
                });
            }
        }

        // Toggle menu
        mobileMenuBtn.addEventListener('click', () => {
            const isActive = navLinks.classList.contains('active');
            if (isActive) {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '☰';
                document.body.style.overflow = ''; // Restore background scrolling
            } else {
                navLinks.classList.add('active');
                mobileMenuBtn.innerHTML = '✕';
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    }

    // Simple scroll animation for elements
    const fadeElements = document.querySelectorAll('.animate-fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
});

// Animated Counters (About Page)
const counters = document.querySelectorAll('.counter');
const speed = 200; // The lower the slower

const animateCounters = (entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            const counter = entry.target;
            const target = +counter.getAttribute('data-target');
            
            const updateCount = () => {
                const count = +counter.innerText;
                // Lower inc to slow and higher to fast
                const inc = target / speed;
                
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
            observer.unobserve(counter);
        }
    });
};

if(counters.length > 0) {
    const counterObserver = new IntersectionObserver(animateCounters, {
        root: null,
        threshold: 0.5
    });
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Coaches Page: Accordion
const accordionHeaders = document.querySelectorAll('.accordion-header');
accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
    });
});

// Back to Top Button
document.addEventListener("DOMContentLoaded", () => {
    const backToTopBtn = document.createElement("button");
    backToTopBtn.innerHTML = "↑";
    backToTopBtn.className = "back-to-top";
    backToTopBtn.title = "Back to Top";
    document.body.appendChild(backToTopBtn);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("visible");
        } else {
            backToTopBtn.classList.remove("visible");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

// Coaches Page: Filterable Grid
const filterBtns = document.querySelectorAll('.filter-btn');
const filterItems = document.querySelectorAll('.filter-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        filterItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.classList.remove('hide');
            } else {
                item.classList.add('hide');
            }
        });
    });
});

// Facilities Page: Tabbed Floor Plan
const fpTabs = document.querySelectorAll('.fp-tab');
const fpPanes = document.querySelectorAll('.fp-pane');

fpTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active from all tabs and panes
        fpTabs.forEach(t => t.classList.remove('active'));
        fpPanes.forEach(p => p.classList.remove('active'));
        
        // Add active to clicked tab
        tab.classList.add('active');
        
        // Show corresponding pane
        const targetId = tab.getAttribute('data-target');
        const targetPane = document.getElementById(targetId);
        if(targetPane) {
            targetPane.classList.add('active');
        }
    });
});

// Pricing Page: FAQ Accordion
const faqHeaders = document.querySelectorAll('.faq-header');
faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
    });
});
