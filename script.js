/**
 * Krishna Machinery Core Architectural Engine Platform Interaction Suite
 * High-Performance Cross-Browser System Core Integration Engine Framework
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // Initialize Structural Animation Core Driver Configurations
    AOS.init({
        duration: 800,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        once: true
    });

    // Precision Platform Mechanics System Preloader Controller Sequence
    const preloaderInit = () => {
        const progressBar = document.getElementById("loadProgress");
        const progressPercent = document.getElementById("loadPercentage");
        let currentProgress = 0;

        const progressInterval = setInterval(() => {
            currentProgress += Math.floor(Math.random() * 12) + 4;
            if (currentProgress >= 100) {
                currentProgress = 100;
                clearInterval(progressInterval);
                
                // Trigger Cinematic Structural Phase Fadeout Sequence
                gsap.to("#preloader", {
                    opacity: 0,
                    duration: 0.6,
                    ease: "power3.inOut",
                    onComplete: () => {
                        const preloaderElement = document.getElementById("preloader");
                        if(preloaderElement) preloaderElement.style.display = "none";
                    }
                });
            }
            if(progressBar) progressBar.style.width = `${currentProgress}%`;
            if(progressPercent) progressPercent.textContent = currentProgress.toString().padStart(2, '0');
        }, 60);
    };
    preloaderInit();

    // Responsive Mobile/Tablet Navigation Structural Toggle Loop
    const initNavigationToggle = () => {
        const toggleButton = document.querySelector(".menu-toggle");
        const navMenuWrapper = document.querySelector(".nav-menu-wrapper");
        const menuLinks = document.querySelectorAll(".nav-item");

        if (toggleButton && navMenuWrapper) {
            toggleButton.addEventListener("click", () => {
                const isActive = toggleButton.classList.toggle("is-active");
                navMenuWrapper.classList.toggle("is-active");
                toggleButton.setAttribute("aria-expanded", isActive);
            });

            // Collapse system view upon programmatic node navigation updates
            menuLinks.forEach(link => {
                link.addEventListener("click", () => {
                    toggleButton.classList.remove("is-active");
                    navMenuWrapper.classList.remove("is-active");
                    toggleButton.setAttribute("aria-expanded", "false");
                });
            });
        }
    };
    initNavigationToggle();

    // Smooth Scroll Integration Interface System Controller Configuration (Lenis Engine)
    const lenisInstance = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    function rafLoop(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(rafLoop);
    }
    requestAnimationFrame(rafLoop);

    // Fullscreen Three.js Industrial Mathematical Background Engine Infrastructure Matrix
    const initThreeEngine = () => {
        const canvas = document.getElementById("webgl-canvas");
        if (!canvas) return;
        
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 60;

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Generate Structural Engineering Particles Framework Layout
        const particleCount = 200;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 120;
            positions[i + 1] = (Math.random() - 0.5) * 120;
            positions[i + 2] = (Math.random() - 0.5) * 120;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            size: 0.7,
            color: 0x0077ff,
            transparent: true,
            opacity: 0.4,
            blending: THREE.AdditiveBlending
        });

        const particleSystem = new THREE.Points(geometry, material);
        scene.add(particleSystem);

        const gridHelper = new THREE.GridHelper(160, 40, 0x0077ff, 0x13171c);
        gridHelper.position.y = -30;
        gridHelper.material.opacity = 0.15;
        gridHelper.material.transparent = true;
        scene.add(gridHelper);

        let mouseX = 0, mouseY = 0;
        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX - window.innerWidth / 2) * 0.03;
            mouseY = (e.clientY - window.innerHeight / 2) * 0.03;
            
            // Dynamic UI Core Tail Cursor Position Updates (Hardware-Accelerated Translation)
            gsap.to(".custom-cursor", { 
                x: e.clientX, 
                y: e.clientY, 
                duration: 0.08,
                ease: "power1.out"
            });
        });

        const clock = new THREE.Clock();
        
        const renderLoop = () => {
            const elapsedTime = clock.getElapsedTime();

            particleSystem.rotation.y = elapsedTime * 0.02;
            particleSystem.rotation.x = elapsedTime * 0.01;

            camera.position.x += (mouseX - camera.position.x) * 0.05;
            camera.position.y += (-mouseY - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
            requestAnimationFrame(renderLoop);
        };
        renderLoop();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    };
    initThreeEngine();

    // Swiper Multi-Card Slider UI Dashboard Element Control Configuration Setup
    const swiper = new Swiper('.productSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        breakpoints: {
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 }
        }
    });

    // Telemetry Sequential Data Statistics Counter Dynamic Processor Functions
    const statsCounterMatrixInit = () => {
        const counters = document.querySelectorAll('.counter');
        
        const countObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    const target = entry.target;
                    const finalVal = parseInt(target.getAttribute('data-target'));
                    let currentVal = 0;
                    
                    const timer = setInterval(() => {
                        currentVal += Math.ceil(finalVal / 50);
                        if (currentVal >= finalVal) {
                            target.textContent = finalVal;
                            clearInterval(timer);
                        } else {
                            target.textContent = currentVal;
                        }
                    }, 30);
                    
                    observer.unobserve(target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => countObserver.observe(counter));
    };
    statsCounterMatrixInit();

    // Vanilla Magnetic Interactive Button Logic Implementation Base Core
    const magneticButtons = document.querySelectorAll('.magnetic-btn');
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const bound = btn.getBoundingClientRect();
            const x = e.clientX - bound.left - (bound.width / 2);
            const y = e.clientY - bound.top - (bound.height / 2);
            
            gsap.to(btn, {
                x: x * 0.4,
                y: y * 0.4,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });
    });

    // Live Telemetry Simulated Matrix Data Graph Fluctuations Real-Time Loops Generator
    setInterval(() => {
        const bars = document.querySelectorAll('.graph-bar');
        bars.forEach(bar => {
            const simulatedHeight = Math.floor(Math.random() * 75) + 20;
            bar.style.height = `${simulatedHeight}%`;
        });
    }, 1200);

});