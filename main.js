// FlowKit Landing Page Scripts

// Register GSAP ScrollTrigger Plugin
gsap.registerPlugin(ScrollTrigger);

// Hero animations - using specific selectors to avoid conflicts
const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTimeline
    .from('#hero h1', { opacity: 0, y: 60, duration: 1 })
    .from('#hero > div > div:first-child > p', { opacity: 0, y: 40, duration: 0.8 }, '-=0.6')
    .from('#hero .bg-violet-100', { opacity: 0, y: 30, duration: 0.8 }, '-=0.8') // Badge only
    .from('#hero .flex.flex-wrap.gap-4', { opacity: 0, y: 30, duration: 0.8 }, '-=0.5') // CTA buttons
    .from('#hero .flex.items-center.gap-8', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4') // Reviews section
    .from('#hero .glass-card', { opacity: 0, x: 60, duration: 1 }, '-=0.8');

// Section animations
const sections = ['#pain', '#features', '#how', '#pricing', '#faq', '#cta'];
sections.forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });
});

// Stagger cards
gsap.utils.toArray('.hover-lift').forEach((card, i) => {
    gsap.from(card, {
        opacity: 0,
        y: 40,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;
const sunIcon = themeToggle.querySelector('.sun-icon');
const moonIcon = themeToggle.querySelector('.moon-icon');

// Check for saved theme preference or default to light
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    html.classList.add('dark');
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
}

themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');

    // Toggle icons
    sunIcon.classList.toggle('hidden', isDark);
    moonIcon.classList.toggle('hidden', !isDark);

    // Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // Add animation
    gsap.fromTo(themeToggle,
        { rotation: 0, scale: 1 },
        {
            rotation: 360, scale: 1.1, duration: 0.5, ease: 'back.out(1.7)',
            onComplete: () => gsap.to(themeToggle, { scale: 1, duration: 0.2 })
        }
    );
});
