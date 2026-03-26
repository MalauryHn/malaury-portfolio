import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {

    // --- Mobile Menu Toggle ---
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-wrapper');
    const navLinksList = document.querySelectorAll('.nav-links a, .nav-btn');

    if (menuBtn && navMenu) {
        const toggleMenu = () => {
            menuBtn.classList.toggle('active');
            navMenu.classList.toggle('open');
            // Prevent scrolling when menu open on mobile
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
        };

        menuBtn.addEventListener('click', toggleMenu);

        // Close menu on link click
        navLinksList.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('open')) toggleMenu();
            });
        });
    }

    // --- Custom Cursor Magic ---
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    const hoverTriggers = document.querySelectorAll('.hover-trigger, a, button, .service-card');
    const projectCards = document.querySelectorAll('.project-card');

    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let followerX = window.innerWidth / 2, followerY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        gsap.to(cursor, {
            x: mouseX,
            y: mouseY,
            duration: 0.1,
            ease: "power2.out"
        });
    });

    gsap.ticker.add(() => {
        followerX += (mouseX - followerX) * 0.15;
        followerY += (mouseY - followerY) * 0.15;

        gsap.set(follower, {
            x: followerX,
            y: followerY
        });
    });

    hoverTriggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', () => {
            follower.classList.add('active');
        });
        trigger.addEventListener('mouseleave', () => {
            follower.classList.remove('active');
        });
    });

    // Special cursor text for projects
    projectCards.forEach(trigger => {
        trigger.addEventListener('mouseenter', () => {
            follower.classList.add('view-project');
            follower.innerHTML = 'VOIR';
        });
        trigger.addEventListener('mouseleave', () => {
            follower.classList.remove('view-project');
            follower.innerHTML = '';
        });
    });

    // --- CONTINUOUS ORGANIC ANIMATIONS (Discreet Light Theme version) ---

    // Background Blobs continuous breathing & moving
    const blobs = ['.blob-1', '.blob-2', '.blob-3'];
    blobs.forEach((blob) => {
        const el = document.querySelector(blob);
        if (el) {
            gsap.to(el, {
                x: () => gsap.utils.random(-200, 200),
                y: () => gsap.utils.random(-200, 200),
                scale: () => gsap.utils.random(0.8, 1.2),
                duration: () => gsap.utils.random(10, 20),
                ease: "sine.inOut",
                repeat: -1,
                repeatRefresh: true
            });
        }
    });

    // Subtle Parallax on Glow-bg (Expanded container prevents black borders)
    window.addEventListener('mousemove', (e) => {
        const xPos = (e.clientX / window.innerWidth - 0.5) * 60;
        const yPos = (e.clientY / window.innerHeight - 0.5) * 60;

        gsap.to('.glow-bg', {
            x: xPos,
            y: yPos,
            duration: 3,
            ease: "power2.out"
        });
    });

    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Hero Animations (On Load) ---
    const tl = gsap.timeline();

    tl.to('.text-reveal', {
        y: '0%',
        duration: 1.2,
        ease: "power4.out",
        stagger: 0.15,
        delay: 0.2
    })
        .to('.blur-reveal', {
            filter: 'blur(0px)',
            opacity: 1,
            duration: 1,
            ease: "power2.out"
        }, "-=1")
        .to('.hero-subtitle', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        }, "-=0.8")
        .to('.hero-cta', {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out"
        }, "-=0.8")
        // Interactive Cluster Entry
        .from('.ui-component', {
            x: 100,
            y: 50,
            opacity: 0,
            rotationZ: () => gsap.utils.random(-10, 10),
            duration: 1.2,
            stagger: 0.2,
            ease: "back.out(1.2)"
        }, "-=1")
        .to('.scroll-instruction', {
            opacity: 1,
            duration: 1
        }, "-=0.5");

    // --- Interactive UI Cluster: Organic Float & Parallax ---
    const floatElements = gsap.utils.toArray('.gsap-float');
    floatElements.forEach((el, index) => {
        gsap.to(el, {
            yPercent: 15, // Using yPercent avoids conflict with parallax 'y' animation
            rotationZ: () => gsap.utils.random(-3, 3),
            duration: gsap.utils.random(4, 7),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: index * 0.4
        });
    });

    const clusterZone = document.querySelector('.hero-interactive-zone');
    if (clusterZone) {
        window.addEventListener('mousemove', (e) => {
            const xPos = (e.clientX / window.innerWidth - 0.5);
            const yPos = (e.clientY / window.innerHeight - 0.5);

            gsap.to('.ui-card-stats', { x: xPos * 60, y: yPos * 60, duration: 1.5, ease: "power2.out" });
            gsap.to('.ui-card-code', { x: xPos * -40, y: yPos * -40, duration: 2, ease: "power2.out" });
            gsap.to('.ui-card-btn', { x: xPos * 90, y: yPos * 90, duration: 1, ease: "power2.out" });
        });
    }


    // --- ScrollTrigger Reveals ---
    // Services Stagger Reveal
    gsap.from('.gsap-card', {
        scrollTrigger: {
            trigger: '.services',
            start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    // General Reveals
    const reveals = gsap.utils.toArray('.gsap-reveal');
    reveals.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            },
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    });

    // --- Highly Interactive "Magic" Animations ---

    // Magnetic Button Effect
    const magneticBtns = document.querySelectorAll('.btn-primary, .btn-outline');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.4,
                y: y * 0.4,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    // --- Specific Scroll Interactions ---

    // Timeline Progress Animation
    const timeline = document.querySelector('.timeline');
    if (timeline) {
        gsap.to('.timeline-progress', {
            scrollTrigger: {
                trigger: '.timeline',
                start: "top center",
                end: "bottom center",
                scrub: 1
            },
            height: "100%",
            ease: "none"
        });
    }

    // SEO Bento Box specific entrance (fixes the late appearance issue)
    gsap.from('.bento-main, .bento-visual', {
        scrollTrigger: {
            trigger: '.seo-section',
            start: "top 75%"
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });

    // --- Responsive Interactive Widget ---
    const resizeBtns = document.querySelectorAll('.resize-btn');
    const frame = document.getElementById('responsive-frame');

    if (frame && resizeBtns.length > 0) {
        resizeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active classes
                resizeBtns.forEach(b => b.classList.remove('active'));
                // Add active to clicked
                btn.classList.add('active');

                // Change frame size class for CSS transition
                const size = btn.getAttribute('data-size');
                frame.className = 'widget-frame'; // Reset
                frame.classList.add(`${size}-size`);
            });
        });

        // Trigger Demo Automated Sequence
        const demoTrigger = document.querySelector('.js-demo-trigger');
        if (demoTrigger) {
            demoTrigger.addEventListener('click', () => {
                const mobileBtn = document.querySelector('[data-size="mobile"]');
                const tabletBtn = document.querySelector('[data-size="tablet"]');
                const desktopBtn = document.querySelector('[data-size="desktop"]');

                // Sequence of interactions
                if (mobileBtn) mobileBtn.click();
                setTimeout(() => { if (tabletBtn) tabletBtn.click(); }, 1200);
                setTimeout(() => { if (desktopBtn) desktopBtn.click(); }, 2400);
            });
        }
    }

    // --- SEO Typewriter Effect ---
    const typingEl = document.getElementById('search-typing');
    if (typingEl) {
        const phrases = [
            'Partenaire digital pour TPE PME...',
            'Création site internet professionnel',
            'Développeur web freelance',
            'Agence web sur-mesure devis gratuit',
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeLoop() {
            const current = phrases[phraseIndex];
            if (isDeleting) {
                charIndex--;
                typingEl.textContent = current.slice(0, charIndex);
                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    setTimeout(typeLoop, 400);
                    return;
                }
                setTimeout(typeLoop, 40);
            } else {
                charIndex++;
                typingEl.textContent = current.slice(0, charIndex);
                if (charIndex === current.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, 1800);
                    return;
                }
                setTimeout(typeLoop, 80);
            }
        }
        setTimeout(typeLoop, 800);
    }

    // 3D Tilt Effect & Magical Glow for Cards + UI Components
    document.querySelectorAll('.gsap-card, .ui-component').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // 3D Tilt magic
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            // Range limit: -8 to 8 degrees
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 1000,
                ease: "power2.out",
                duration: 0.5
            });

            // Move glow strictly to cursor
            const glow = card.querySelector('.card-glow');
            if (glow) {
                gsap.to(glow, {
                    x: x,
                    y: y,
                    duration: 0.1
                });
            }
        });

        card.addEventListener('mouseleave', () => {
            // Reset 3D tilt
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                ease: "elastic.out(1, 0.3)",
                duration: 0.8
            });
        });
    });

});
