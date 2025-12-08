/* ==================================
   Akwaaba Kigali Restaurant JavaScript
   Based on Afrinaija Pots Functionality
   ================================== */

// ========== SMOOTH SCROLLING ========== //
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========== MOBILE NAVIGATION ========== //
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav-link');

// Show menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Remove menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ========== HEADER SCROLL ========== //
function scrollHeader() {
    const header = document.getElementById('header');
    if (this.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}
window.addEventListener('scroll', scrollHeader);

// ========== ACTIVE SECTION HIGHLIGHT ========== //
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const link = document.querySelector('.nav-link[href*=' + sectionId + ']');

        if (link) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                link.classList.add('active-link');
            } else {
                link.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

// ========== MENU FILTERING ========== //
const menuButtons = document.querySelectorAll('.menu-category-btn');
const menuSections = document.querySelectorAll('.menu-category-section');

if (menuButtons.length > 0) {
    menuButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;

            // Clear search when switching categories
            const searchInput = document.getElementById('menuSearch');
            if (searchInput) {
                searchInput.value = '';
                document.getElementById('clearSearch').style.display = 'none';
            }

            // Update active button
            menuButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Show/hide menu sections
            menuSections.forEach(section => {
                if (category === 'all' || section.dataset.category === category) {
                    section.style.display = 'block';
                    // Show all items in section
                    const items = section.querySelectorAll('.menu-item');
                    items.forEach(item => item.style.display = 'block');
                    // Animate in
                    section.style.animation = 'fadeIn 0.5s ease';
                } else {
                    section.style.display = 'none';
                }
            });
        });
    });
}

// ========== MENU SEARCH ========== //
const menuSearch = document.getElementById('menuSearch');
const clearSearchBtn = document.getElementById('clearSearch');

if (menuSearch) {
    menuSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        // Show/hide clear button
        clearSearchBtn.style.display = searchTerm ? 'block' : 'none';
        
        // Get current active category
        const activeCategory = document.querySelector('.menu-category-btn.active').dataset.category;
        
        // Search through all menu items
        menuSections.forEach(section => {
            const category = section.dataset.category;
            const items = section.querySelectorAll('.menu-item');
            let hasVisibleItems = false;
            
            // Only search in visible categories
            if (activeCategory === 'all' || activeCategory === category) {
                items.forEach(item => {
                    const title = item.querySelector('h4').textContent.toLowerCase();
                    const description = item.querySelector('.menu-description').textContent.toLowerCase();
                    
                    if (searchTerm === '' || title.includes(searchTerm) || description.includes(searchTerm)) {
                        item.style.display = 'block';
                        hasVisibleItems = true;
                    } else {
                        item.style.display = 'none';
                    }
                });
                
                // Show/hide section based on if it has visible items
                section.style.display = hasVisibleItems ? 'block' : 'none';
            }
        });
    });
    
    // Clear search button
    clearSearchBtn.addEventListener('click', () => {
        menuSearch.value = '';
        clearSearchBtn.style.display = 'none';
        
        // Reset to show all items in active category
        const activeCategory = document.querySelector('.menu-category-btn.active').dataset.category;
        menuSections.forEach(section => {
            const items = section.querySelectorAll('.menu-item');
            items.forEach(item => item.style.display = 'block');
            
            if (activeCategory === 'all' || section.dataset.category === activeCategory) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
        
        menuSearch.focus();
    });
}

// ========== FAQ ACCORDION ========== //
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// ========== BOOKING FORM HANDLER ========== //
function handleBooking(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    const message = document.getElementById('message').value;
    
    // Format WhatsApp message
    let whatsappMessage = `*New Table Reservation*%0A%0A`;
    whatsappMessage += `Name: ${name}%0A`;
    whatsappMessage += `Phone: ${phone}%0A`;
    whatsappMessage += `Date: ${date}%0A`;
    whatsappMessage += `Time: ${time}%0A`;
    whatsappMessage += `Guests: ${guests}%0A`;
    if (message) {
        whatsappMessage += `Special Requests: ${message}%0A`;
    }
    whatsappMessage += `%0AThank you!`;
    
    // Redirect to WhatsApp
    window.open(`https://wa.me/250784844055?text=${whatsappMessage}`, '_blank');
    
    return false;
}

// ========== SCROLL TO TOP ========== //
const scrollTop = document.getElementById('scroll-top');

function showScrollTop() {
    if (this.scrollY >= 400) {
        scrollTop.classList.add('show');
    } else {
        scrollTop.classList.remove('show');
    }
}
window.addEventListener('scroll', showScrollTop);

if (scrollTop) {
    scrollTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========== SCROLL REVEAL ANIMATION ========== //
const revealElements = document.querySelectorAll('.menu-item, .gallery-item, .contact-item, .faq-item');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
    revealObserver.observe(element);
});

// ========== IMAGE LAZY LOADING ========== //
const images = document.querySelectorAll('img[loading="lazy"]');

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

images.forEach(img => {
    imageObserver.observe(img);
});

// ========== SMOOTH SCROLL FOR LINKS ========== //
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========== FORM VALIDATION ========== //
const forms = document.querySelectorAll('form');

forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff4444';
                
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 2000);
            }
        });

        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields');
        }
    });
});

// ========== DATE/TIME INPUT MIN VALUES ========== //
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');

if (dateInput) {
    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

if (timeInput) {
    // Set default time to current + 2 hours
    const now = new Date();
    now.setHours(now.getHours() + 2);
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    timeInput.setAttribute('min', `${hours}:${minutes}`);
}

// ========== CONSOLE MESSAGE ========== //
console.log('%cAkwaaba Kigali Restaurant', 'font-size: 24px; font-weight: bold; color: #b8956f;');
console.log('%cAuthentic West African Cuisine in Kigali', 'font-size: 14px; color: #666;');
console.log('%cCall us: +250 784 844 055', 'font-size: 14px; color: #25d366;');
