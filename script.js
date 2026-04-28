document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation using Intersection Observer
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // 2. Navigation Dots Sync with Scroll
    const sections = document.querySelectorAll('.section');
    const navDots = document.querySelectorAll('.dot');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navDots.forEach(dot => {
            dot.classList.remove('active');
            if (dot.getAttribute('data-section') === current) {
                dot.classList.add('active');
            }
        });
    });

    // 3. Smooth Scrolling for Navigation
    navDots.forEach(dot => {
        dot.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);
            window.scrollTo({
                top: targetSection.offsetTop,
                behavior: 'smooth'
            });
        });
    });

    // 4. Particle Generation System
    function createParticles(containerId, particleClass, count, createContent) {
        const container = document.getElementById(containerId);
        if (!container) return;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.classList.add(particleClass);

            // Random properties
            const left = Math.random() * 100;
            const animDuration = Math.random() * 10 + 5;
            const delay = Math.random() * 5;
            const size = Math.random() * 1 + 0.5;

            particle.style.left = `${left}%`;
            particle.style.animationDuration = `${animDuration}s`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.transform = `scale(${size})`;

            createContent(particle, i);
            container.appendChild(particle);
        }
    }

    // 4.1 Floating Hearts
    createParticles('heartsContainer', 'floating-heart', 20, (particle) => {
        particle.innerHTML = ['❤️', '💖', '💕', '💗'][Math.floor(Math.random() * 4)];
        particle.style.fontSize = `${Math.random() * 20 + 10}px`;
        particle.style.bottom = '-50px';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        // Keyframes for floating hearts added via JS injected styles or defined in CSS
        particle.style.animationName = 'floatUp';
        particle.style.animationTimingFunction = 'linear';
        particle.style.animationIterationCount = 'infinite';
    });

    // 4.2 Fireflies (Tiny glowing dots)
    createParticles('fireflies', 'firefly', 50, (particle) => {
        particle.style.width = `${Math.random() * 4 + 2}px`;
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = ['#ffd700', '#ffb6c1', '#c44dff'][Math.floor(Math.random() * 3)];
        particle.style.borderRadius = '50%';
        particle.style.boxShadow = `0 0 ${Math.random() * 10 + 5}px ${particle.style.backgroundColor}`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationName = 'twinkleMove';
        particle.style.animationTimingFunction = 'ease-in-out';
        particle.style.animationIterationCount = 'infinite';
        particle.style.opacity = '0';
    });

    // 4.3 Falling Petals (specifically for Hero section)
    createParticles('petalsContainer', 'petal', 15, (particle) => {
        particle.innerHTML = '🌸';
        particle.style.top = '-50px';
        particle.style.fontSize = `${Math.random() * 15 + 10}px`;
        particle.style.animationName = 'fallDown';
        particle.style.animationTimingFunction = 'linear';
        particle.style.animationIterationCount = 'infinite';
        particle.style.opacity = Math.random() * 0.6 + 0.4;
    });

    // 5. Inject Dynamic Keyframes
    const styleSheet = document.createElement("style");
    styleSheet.textContent = `
        @keyframes floatUp {
            0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0; }
            10% { opacity: var(--target-opacity, 0.5); }
            90% { opacity: var(--target-opacity, 0.5); }
            100% { transform: translateY(-100vh) rotate(360deg) scale(1.5); opacity: 0; }
        }
        @keyframes twinkleMove {
            0%, 100% { transform: translate(0, 0) scale(1); opacity: 0; }
            50% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5); opacity: 0.8; }
        }
        @keyframes fallDown {
            0% { transform: translateY(0) rotate(0deg) translateX(0); }
            100% { transform: translateY(100vh) rotate(720deg) translateX(${Math.random() * 200 - 100}px); }
        }
        @keyframes confettiFall {
            0% { transform: translateY(-100px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
    `;
    document.head.appendChild(styleSheet);

    // 6. Confetti on Promise Section Reached
    const promiseSection = document.getElementById('promise');
    let confettiFired = false;

    const promiseObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !confettiFired) {
            confettiFired = true;
            createConfetti();
        }
    }, { threshold: 0.5 });

    promiseObserver.observe(promiseSection);

    function createConfetti() {
        const colors = ['#ff6b9d', '#c44dff', '#ffd700', '#ffffff', '#ff3d7f'];
        createParticles('confettiContainer', 'confetti', 100, (particle) => {
            particle.style.width = `${Math.random() * 10 + 5}px`;
            particle.style.height = `${Math.random() * 20 + 10}px`;
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.top = '-50px';
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationName = 'confettiFall';
            particle.style.animationDuration = `${Math.random() * 3 + 2}s`;
            particle.style.animationTimingFunction = 'cubic-bezier(.37,0,.63,1)';
            particle.style.animationFillMode = 'forwards';
        });
    }

    // 7. Music Toggle & YouTube Player Setup
    const musicToggle = document.getElementById('musicToggle');

    // Toggle music via button if autoplay is blocked
    musicToggle.addEventListener('click', () => {
        if (!window.ytPlayer) return;

        if (window.isPlaying) {
            window.ytPlayer.pauseVideo();
        } else {
            window.ytPlayer.playVideo();
        }
    });
});

// YouTube Iframe API Initialization (Must be global)
window.isPlaying = false;
window.ytPlayer = null;
let hasInteracted = false;

window.onYouTubeIframeAPIReady = function () {
    // Determine the origin safely for file:// protocol
    const currentOrigin = window.location.protocol === 'file:' ? '*' : window.location.origin;
    
    window.ytPlayer = new YT.Player('youtube-player', {
        height: '10',
        width: '10',
        videoId: 'QHDkHZPHzC0',
        host: 'https://www.youtube.com',
        playerVars: {
            'autoplay': 1,
            'loop': 1,
            'playlist': 'QHDkHZPHzC0',
            'controls': 0,
            'showinfo': 0,
            'autohide': 1,
            'modestbranding': 1,
            'origin': currentOrigin
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange,
            'onError': function(e) { console.error('YouTube Player Error:', e.data); }
        }
    });
};

function onPlayerReady(event) {
    // Attempt to play immediately (might be blocked by browser)
    event.target.playVideo();
}

function onPlayerStateChange(event) {
    const musicToggle = document.getElementById('musicToggle');
    if (!musicToggle) return;

    if (event.data === YT.PlayerState.PLAYING) {
        window.isPlaying = true;
        musicToggle.classList.add('playing');
        musicToggle.querySelector('.music-icon').textContent = '🔊';
    } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
        window.isPlaying = false;
        musicToggle.classList.remove('playing');
        musicToggle.querySelector('.music-icon').textContent = '🎵';
    }
}

// Handle browser autoplay policy by starting music on first user interaction
document.body.addEventListener('click', function () {
    if (!hasInteracted && window.ytPlayer && typeof window.ytPlayer.playVideo === 'function' && !window.isPlaying) {
        window.ytPlayer.playVideo();
        hasInteracted = true;
    }
}, { once: true });


