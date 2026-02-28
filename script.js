// Scroll-triggered fade-in with staggered delays
const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => {
                e.target.classList.add('visible');
            }, i * 80);
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.06 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
