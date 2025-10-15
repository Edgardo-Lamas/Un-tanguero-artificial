// Inicialización de AOS (Animate On Scroll)
AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// Efecto de máquina de escribir mejorado
class TypeWriter {
    constructor(element, texts, wait = 3000) {
        this.element = element;
        this.texts = texts;
        this.wait = parseInt(wait, 10);
        this.textIndex = 0;
        this.txt = '';
        this.isDeleting = false;
        this.type();
    }

    type() {
        const current = this.textIndex % this.texts.length;
        const fullTxt = this.texts[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.element.innerHTML = `<span class="txt">${this.txt}</span>`;

        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.textIndex++;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Ritmo del Tango - Pulso 2x4
class TangoPulse {
    constructor() {
        this.bpm = 120; // Tempo típico del tango
        this.interval = 60000 / this.bpm; // Milisegundos entre pulsos
        this.isPlaying = false;
        this.pulseElement = document.querySelector('.tango-pulse');
        this.init();
    }

    init() {
        if (this.pulseElement) {
            this.startPulse();
        }
    }

    startPulse() {
        this.isPlaying = true;
        this.pulse();
    }

    pulse() {
        if (!this.isPlaying) return;

        // Patrón rítmico 2x4 del tango
        const pattern = [
            { delay: 0, intensity: 1 },      // Tiempo fuerte
            { delay: this.interval / 2, intensity: 0.7 }, // Tiempo débil
            { delay: this.interval, intensity: 1 },       // Tiempo fuerte
            { delay: this.interval * 1.5, intensity: 0.5 } // Tiempo débil
        ];

        pattern.forEach(({ delay, intensity }) => {
            setTimeout(() => {
                if (this.pulseElement) {
                    this.pulseElement.style.transform = `translateX(-50%) scale(${intensity})`;
                    this.pulseElement.style.boxShadow = `0 0 ${20 * intensity}px rgba(27, 102, 255, ${intensity})`;
                }
            }, delay);
        });

        setTimeout(() => this.pulse(), this.interval * 2);
    }

    stop() {
        this.isPlaying = false;
    }
}

// Efectos de Parallax para la sección Dualidad
class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.card-image');
        
        parallaxElements.forEach((element, index) => {
            const rate = scrolled * -0.5;
            const direction = index % 2 === 0 ? 1 : -1;
            element.style.transform = `translateY(${rate * direction * 0.2}px)`;
        });
    }
}

// Animación de ondas sonoras para las plataforms
class SoundWaveAnimation {
    constructor() {
        this.init();
    }

    init() {
        const platformCards = document.querySelectorAll('.platform-card');
        
        platformCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.createWaves(card);
            });
            
            card.addEventListener('mouseleave', () => {
                this.removeWaves(card);
            });
        });
    }

    createWaves(card) {
        const soundWave = card.querySelector('.sound-wave');
        if (soundWave) {
            soundWave.classList.add('active');
        }
    }

    removeWaves(card) {
        const soundWave = card.querySelector('.sound-wave');
        if (soundWave) {
            soundWave.classList.remove('active');
        }
    }
}

// Efecto de glitch para elementos cyber
class GlitchEffect {
    constructor() {
        this.init();
    }

    init() {
        const glitchElements = document.querySelectorAll('.neon-pulse');
        
        glitchElements.forEach(element => {
            setInterval(() => {
                this.applyGlitch(element);
            }, Math.random() * 5000 + 3000); // Entre 3-8 segundos
        });
    }

    applyGlitch(element) {
        const originalText = element.textContent;
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        let glitchedText = '';

        // Crear versión glitched
        for (let i = 0; i < originalText.length; i++) {
            if (Math.random() < 0.1) { // 10% chance de glitch por caracter
                glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
            } else {
                glitchedText += originalText[i];
            }
        }

        // Aplicar glitch temporalmente
        element.textContent = glitchedText;
        element.style.color = '#FF006B';
        
        setTimeout(() => {
            element.textContent = originalText;
            element.style.color = '';
        }, 100);
    }
}

// Detector de scroll para activar elementos
class ScrollDetector {
    constructor() {
        this.sections = document.querySelectorAll('section');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
        this.handleScroll(); // Ejecutar una vez al cargar
    }

    handleScroll() {
        const scrollPos = window.pageYOffset + window.innerHeight / 2;

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                section.classList.add('active');
                this.activateSectionEffects(section);
            }
        });
    }

    activateSectionEffects(section) {
        // Efectos específicos por sección
        if (section.classList.contains('hero')) {
            this.activateHeroEffects();
        } else if (section.classList.contains('dualidad')) {
            this.activateDualidadEffects();
        } else if (section.classList.contains('cross-platform')) {
            this.activatePlatformEffects();
        }
    }

    activateHeroEffects() {
        const heroBackground = document.querySelector('.hero-background');
        if (heroBackground) {
            heroBackground.style.animation = 'circuit-flow 8s linear infinite';
        }
    }

    activateDualidadEffects() {
        const cards = document.querySelectorAll('.dualidad .card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }

    activatePlatformEffects() {
        const platformCards = document.querySelectorAll('.platform-card');
        platformCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1) translateY(0)';
            }, index * 150);
        });
    }
}

// Navegación suave
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Efecto de partículas cyber
class CyberParticles {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.init();
    }

    init() {
        this.createCanvas();
        this.createParticles();
        this.animate();
    }

    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.zIndex = '1';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.opacity = '0.3';
        
        document.body.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Actualizar posición
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Rebotar en los bordes
            if (particle.x < 0 || particle.x > this.canvas.width) {
                particle.speedX *= -1;
            }
            if (particle.y < 0 || particle.y > this.canvas.height) {
                particle.speedY *= -1;
            }
            
            // Dibujar partícula
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(27, 102, 255, ${particle.opacity})`;
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Music Player Controller
class MusicPlayer {
    constructor() {
        this.audioPlayer = document.getElementById('audioPlayer');
        this.nowPlayingText = document.getElementById('nowPlayingText');
        this.playButtons = document.querySelectorAll('.play-button');
        this.currentTrack = null;
        this.init();
    }

    init() {
        this.playButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const audioSrc = e.currentTarget.getAttribute('data-audio');
                const trackItem = e.currentTarget.closest('.track-item');
                const trackNumber = trackItem.getAttribute('data-track');
                const trackTitle = trackItem.querySelector('h5').textContent;
                
                this.playTrack(audioSrc, trackTitle, trackNumber);
            });
        });

        // Event listeners para el reproductor
        this.audioPlayer.addEventListener('play', () => this.onPlay());
        this.audioPlayer.addEventListener('pause', () => this.onPause());
        this.audioPlayer.addEventListener('ended', () => this.onEnded());
    }

    playTrack(src, title, trackNumber) {
        this.audioPlayer.src = src;
        this.currentTrack = { title, trackNumber };
        this.nowPlayingText.textContent = `Reproduciendo: ${title}`;
        
        // Actualizar estado visual de los botones
        this.updatePlayButtons();
        
        // Reproducir
        this.audioPlayer.play().catch(e => {
            console.log('Error reproduciendo audio:', e);
        });
    }

    updatePlayButtons() {
        this.playButtons.forEach(button => {
            const trackItem = button.closest('.track-item');
            const trackNumber = trackItem.getAttribute('data-track');
            
            if (this.currentTrack && trackNumber === this.currentTrack.trackNumber) {
                button.classList.add('playing');
                button.querySelector('.play-icon').textContent = '⏸';
            } else {
                button.classList.remove('playing');
                button.querySelector('.play-icon').textContent = '▶';
            }
        });
    }

    onPlay() {
        this.updatePlayButtons();
        // Agregar efecto visual al reproductor
        this.audioPlayer.style.filter = 'hue-rotate(200deg) saturate(2) brightness(1.2)';
    }

    onPause() {
        this.updatePlayButtons();
        this.audioPlayer.style.filter = 'hue-rotate(200deg) saturate(2)';
    }

    onEnded() {
        this.nowPlayingText.textContent = 'Seleccioná un track para escuchar';
        this.updatePlayButtons();
        this.currentTrack = null;
    }
}

// Gallery Lightbox Effect
class GalleryLightbox {
    constructor() {
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.init();
    }

    init() {
        this.galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                this.openLightbox(item);
            });
        });
    }

    openLightbox(item) {
        const img = item.querySelector('img');
        const title = item.querySelector('h4')?.textContent || '';
        const description = item.querySelector('p')?.textContent || '';

        // Crear lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <img src="${img.src}" alt="${img.alt}">
                <div class="lightbox-info">
                    <h3>${title}</h3>
                    <p>${description}</p>
                </div>
                <button class="lightbox-close">&times;</button>
            </div>
        `;

        document.body.appendChild(lightbox);
        
        // Animación de entrada
        setTimeout(() => {
            lightbox.classList.add('active');
        }, 10);

        // Event listeners
        lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            this.closeLightbox(lightbox);
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                this.closeLightbox(lightbox);
            }
        });
    }

    closeLightbox(lightbox) {
        lightbox.classList.remove('active');
        setTimeout(() => {
            document.body.removeChild(lightbox);
        }, 300);
    }
}

// Enhanced Scroll Animations
class EnhancedScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        // Intersection Observer para animaciones más fluidas
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.activateSection(entry.target);
                }
            });
        }, { threshold: 0.1 });

        // Observar todas las secciones
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }

    activateSection(section) {
        // Efectos específicos por sección
        if (section.classList.contains('agustin-section')) {
            this.animateAgustinSection(section);
        } else if (section.classList.contains('haragan-section')) {
            this.animateHaraganSection(section);
        } else if (section.classList.contains('music-section')) {
            this.animateMusicSection(section);
        }
    }

    animateAgustinSection(section) {
        const photos = section.querySelectorAll('.agustin-photo, .agustin-photo-2');
        photos.forEach((photo, index) => {
            setTimeout(() => {
                photo.style.transform = 'scale(1)';
                photo.style.filter = 'brightness(1.1) contrast(1.1)';
            }, index * 200);
        });
    }

    animateHaraganSection(section) {
        const mascot = section.querySelector('.mascot-image');
        if (mascot) {
            mascot.style.animation = 'float 3s ease-in-out infinite, pulse-glow 2s ease-in-out infinite alternate';
        }
    }

    animateMusicSection(section) {
        const coverImage = section.querySelector('.cover-image');
        const trackItems = section.querySelectorAll('.track-item');
        
        if (coverImage) {
            coverImage.style.animation = 'vinyl-spin 8s linear infinite';
        }
        
        trackItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 150);
        });
    }
}

// Video Auto-play on Hover
class VideoHoverEffects {
    constructor() {
        this.videos = document.querySelectorAll('.haragan-video');
        this.init();
    }

    init() {
        this.videos.forEach(video => {
            video.addEventListener('mouseenter', () => {
                video.play().catch(e => console.log('Autoplay blocked'));
            });

            video.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        });
    }
}

// Enhanced Cyber Particles for new sections
class EnhancedCyberParticles extends CyberParticles {
    constructor() {
        super();
        this.setupSectionParticles();
    }

    setupSectionParticles() {
        // Partículas específicas para diferentes secciones
        const agustinSection = document.querySelector('.agustin-section');
        const haraganSection = document.querySelector('.haragan-section');
        
        if (agustinSection) {
            this.addSectionObserver(agustinSection, 'agustin');
        }
        
        if (haraganSection) {
            this.addSectionObserver(haraganSection, 'haragan');
        }
    }

    addSectionObserver(section, type) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.intensifyParticles(type);
                } else {
                    this.normalizeParticles();
                }
            });
        }, { threshold: 0.3 });

        observer.observe(section);
    }

    intensifyParticles(type) {
        // Cambiar color y comportamiento según la sección
        const colors = {
            agustin: 'rgba(255, 0, 107, 0.6)', // Magenta para Agustín
            haragan: 'rgba(0, 255, 255, 0.6)'  // Cyan para Harágán
        };

        this.particles.forEach(particle => {
            particle.color = colors[type] || 'rgba(27, 102, 255, 0.6)';
            particle.speedX *= 1.5;
            particle.speedY *= 1.5;
        });
    }

    normalizeParticles() {
        this.particles.forEach(particle => {
            particle.color = 'rgba(27, 102, 255, 0.6)';
            particle.speedX /= 1.5;
            particle.speedY /= 1.5;
        });
    }
}

// PDF Viewer Functions
function openPDFViewer() {
    const pdfViewer = document.getElementById('pdfViewer');
    const pdfFrame = document.getElementById('pdfFrame');
    
    // Set the PDF source
    pdfFrame.src = 'PDF/Un-Tanguero-Artificial 2.pdf';
    
    // Show the modal
    pdfViewer.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closePDFViewer() {
    const pdfViewer = document.getElementById('pdfViewer');
    const pdfFrame = document.getElementById('pdfFrame');
    
    // Hide the modal
    pdfViewer.classList.remove('active');
    
    // Clear the iframe source
    pdfFrame.src = '';
    
    // Restore body scroll
    document.body.style.overflow = '';
}

// Close PDF viewer when clicking outside
document.addEventListener('click', (e) => {
    const pdfViewer = document.getElementById('pdfViewer');
    if (e.target === pdfViewer) {
        closePDFViewer();
    }
});

// Close PDF viewer with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closePDFViewer();
    }
});

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar todas las clases existentes
    new TangoPulse();
    new ParallaxEffect();
    new SoundWaveAnimation();
    new GlitchEffect();
    new ScrollDetector();
    new SmoothScroll();
    
    // Inicializar nuevas clases
    new MusicPlayer();
    new GalleryLightbox();
    new EnhancedScrollAnimations();
    new VideoHoverEffects();
    new EnhancedCyberParticles();

    // Efecto de carga inicial
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 1s ease-in-out';
    }, 100);
});

// Prevenir el comportamiento por defecto en algunos elementos
document.addEventListener('contextmenu', (e) => {
    if (e.target.classList.contains('neon-button')) {
        e.preventDefault();
    }
});

// Optimización de performance
let ticking = false;

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateAnimations);
        ticking = true;
    }
}

function updateAnimations() {
    // Aquí se pueden colocar animaciones que necesiten optimización
    ticking = false;
}

window.addEventListener('scroll', requestTick);