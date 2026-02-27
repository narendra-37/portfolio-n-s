// Preloader and Hero Initialization will be handled inside DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
    // --- Reptile Interactive Cursor ---
    const cursor = document.querySelector(".cursor");
    const cursorTails = document.querySelectorAll(".cursor-tail");
    const interactiveElements = document.querySelectorAll(
        "a, button, input, textarea, .project-flip-inner, .achievement-card, .timeline-item",
    );

    // Initialize tail sizes
    cursorTails.forEach((tail, index) => {
        gsap.set(tail, { scale: 1 - index * 0.1 });
    });

    document.addEventListener("mousemove", (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });

        if (cursorTails.length > 0) {
            gsap.to(cursorTails, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.4,
                stagger: 0.04,
                ease: "power2.out",
            });
        }
    });

    interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", () =>
            document.body.classList.add("cursor-hover"),
        );
        el.addEventListener("mouseleave", () =>
            document.body.classList.remove("cursor-hover"),
        );
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    // Navbar background on scroll
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // --- Typing Effect ---
    const typedTextSpan = document.querySelector(".typed-text");
    const textArray = ["Java full stack developer"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(
                0,
                charIndex - 1,
            );
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    setTimeout(type, 1000);

    // --- 3D Profile Card Mouse Move Effect ---
    const cardWrapper = document.querySelector(".card-3d-wrapper");
    const card = document.querySelector("#profile-card");

    if (cardWrapper && card && window.innerWidth > 768) {
        cardWrapper.addEventListener("mousemove", (e) => {
            const rect = cardWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -15; // Max 15deg rotation
            const rotateY = ((x - centerX) / centerX) * 15;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        cardWrapper.addEventListener("mouseleave", () => {
            card.style.transform = `rotateX(0deg) rotateY(0deg)`;
            card.style.transition = `transform 0.5s ease-out`;
            setTimeout(() => {
                card.style.transition = `transform 0.1s ease-out`;
            }, 500);
        });
    }

    // --- Vanilla Tilt Initialization ---
    VanillaTilt.init(document.querySelectorAll(".tilt-element"), {
        max: 20,
        speed: 400,
        glare: true,
        "max-glare": 0.3,
        perspective: 1000,
        scale: 1.05,
        transition: true,
        easing: "cubic-bezier(.03,.98,.52,.99)",
    });

    // --- Three.js Animated Network Background ---
    const initThreeJS = () => {
        const canvas = document.getElementById("bg-canvas");
        if (!canvas) return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x050608, 0.002);

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000,
        );
        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true,
            antialias: true,
        });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create network nodes (particles)
        const geometry = new THREE.BufferGeometry();
        const particlesCount = 300; // Less particles but connected
        const positions = new Float32Array(particlesCount * 3);
        const colors = new Float32Array(particlesCount * 3);

        const colorNeon = new THREE.Color(0x00ffcc);
        const colorBlue = new THREE.Color(0x0088ff);

        for (let i = 0; i < particlesCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 40; // x
            positions[i + 1] = (Math.random() - 0.5) * 40; // y
            positions[i + 2] = (Math.random() - 0.5) * 20; // z

            const mixedColor = Math.random() > 0.5 ? colorNeon : colorBlue;
            colors[i] = mixedColor.r;
            colors[i + 1] = mixedColor.g;
            colors[i + 2] = mixedColor.b;
        }

        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.15,
            vertexColors: true,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        // Lines connecting particles
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x00ffcc,
            transparent: true,
            opacity: 0.1,
            blending: THREE.AdditiveBlending,
        });

        // Use a much larger buffer for lines, updating it dynamically
        const lineGeometry = new THREE.BufferGeometry();
        const maxLines = particlesCount * 5;
        const linePositions = new Float32Array(maxLines * 6);
        lineGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(linePositions, 3),
        );
        const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
        scene.add(linesMesh);

        camera.position.z = 10;

        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener("mousemove", (event) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        });

        const clock = new THREE.Clock();

        const tick = () => {
            const elapsedTime = clock.getElapsedTime();

            // Rotate the entire network slowly
            points.rotation.y = elapsedTime * 0.05;
            points.rotation.x = elapsedTime * 0.02;
            linesMesh.rotation.y = elapsedTime * 0.05;
            linesMesh.rotation.x = elapsedTime * 0.02;

            // Follow mouse slightly
            points.position.x += (mouseX * 2 - points.position.x) * 0.05;
            points.position.y += (mouseY * 2 - points.position.y) * 0.05;
            linesMesh.position.x = points.position.x;
            linesMesh.position.y = points.position.y;

            // Update lines dynamically based on proximity
            const positionsArr = points.geometry.attributes.position.array;
            let vertexIndex = 0;
            let currentLineCount = 0;

            for (let i = 0; i < particlesCount; i++) {
                // Animate points individually to create a wave effect
                const i3 = i * 3;
                positionsArr[i3 + 1] +=
                    Math.sin(elapsedTime * 2 + positionsArr[i3]) * 0.01;

                // Check distance against other points
                for (let j = i + 1; j < particlesCount; j++) {
                    const j3 = j * 3;
                    const dx = positionsArr[i3] - positionsArr[j3];
                    const dy = positionsArr[i3 + 1] - positionsArr[j3 + 1];
                    const dz = positionsArr[i3 + 2] - positionsArr[j3 + 2];
                    const distSq = dx * dx + dy * dy + dz * dz;

                    // If close enough, draw a line segment
                    if (distSq < 15 && currentLineCount < maxLines) {
                        linePositions[vertexIndex++] = positionsArr[i3];
                        linePositions[vertexIndex++] = positionsArr[i3 + 1];
                        linePositions[vertexIndex++] = positionsArr[i3 + 2];
                        linePositions[vertexIndex++] = positionsArr[j3];
                        linePositions[vertexIndex++] = positionsArr[j3 + 1];
                        linePositions[vertexIndex++] = positionsArr[j3 + 2];
                        currentLineCount++;
                    }
                }
            }

            points.geometry.attributes.position.needsUpdate = true;
            linesMesh.geometry.attributes.position.needsUpdate = true;
            linesMesh.geometry.setDrawRange(0, currentLineCount * 2);

            renderer.render(scene, camera);
            window.requestAnimationFrame(tick);
        };

        tick();

        window.addEventListener("resize", () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    };

    initThreeJS();

    // --- GSAP Scroll Animations ---
    gsap.registerPlugin(ScrollTrigger);

    // Hero elements reveal (paused initially until loader finishes)
    const heroTl = gsap.timeline({ paused: true });
    heroTl
        .from(".greeting", { y: 20, opacity: 0, duration: 0.5 })
        .from(".hero-title", { y: 30, opacity: 0, duration: 0.8 }, "-=0.2")
        .from(".hero-subtitle", { y: 20, opacity: 0, duration: 0.5 }, "-=0.4")
        .from(".hero-desc", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
        .from(
            ".hero-cta .btn",
            { y: 20, opacity: 0, duration: 0.5, stagger: 0.2 },
            "-=0.2",
        )
        .from(
            ".card-3d-wrapper",
            {
                scale: 0.8,
                opacity: 0,
                rotationY: 45,
                duration: 1,
                ease: "back.out(1.7)",
            },
            "-=1",
        );

    // Sections Reveal
    const sections = document.querySelectorAll(".section:not(#home)");
    sections.forEach((sec) => {
        gsap.from(sec.querySelector(".section-title"), {
            scrollTrigger: {
                trigger: sec,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
        });
    });

    // About Section
    const aboutTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".about",
            start: "top 75%",
        },
    });

    aboutTl
        .from(".about-text", { y: 60, opacity: 0, duration: 1, ease: "power3.out" })
        .from(
            ".about-image-wrapper",
            {
                y: 100,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
            },
            "-=0.6",
        )
        .from(
            ".about-stats .stat-item",
            {
                x: -30,
                opacity: 0,
                stagger: 0.2,
                duration: 0.8,
                ease: "back.out(1.5)",
            },
            "-=0.8",
        );

    // About Parallax
    gsap.to(".about-image-wrapper", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
            trigger: ".about",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
        },
    });

    // Skills Progress Bars
    const skillCards = document.querySelectorAll(".skill-card");
    skillCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: ".skills",
                start: "top 70%",
            },
            y: 50,
            opacity: 0,
            duration: 0.5,
            delay: index * 0.1,
        });

        // Animate width of progress bar
        const bar = card.querySelector(".progress-bar");
        const width = bar.getAttribute("data-width");

        gsap.to(bar, {
            scrollTrigger: {
                trigger: ".skills",
                start: "top 60%",
            },
            width: width,
            duration: 1.5,
            ease: "power2.out",
            delay: index * 0.1 + 0.5,
        });
    });

    // Projects Grid Cards
    gsap.from(".project-card", {
        scrollTrigger: {
            trigger: ".projects",
            start: "top 75%",
            toggleActions: "play none none reverse",
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out",
    });

    // Education Grid Cards
    gsap.from(".education-card", {
        scrollTrigger: {
            trigger: ".education",
            start: "top 80%",
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
    });

    // Achievement Cards & Counters
    if (document.querySelector(".achievements")) {
        gsap.from(".achievement-card", {
            scrollTrigger: {
                trigger: ".achievements",
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
        });

        const counters = document.querySelectorAll(".achievement-counter");
        counters.forEach((counter) => {
            const target = +counter.getAttribute("data-target");

            ScrollTrigger.create({
                trigger: ".achievements",
                start: "top 80%",
                once: true,
                onEnter: () => {
                    gsap.to(counter, {
                        innerHTML: target,
                        duration: 2.5,
                        ease: "power3.out",
                        snap: { innerHTML: 1 },
                        onUpdate: function () {
                            counter.innerHTML = Math.round(this.targets()[0].innerHTML);
                        },
                    });

                    // Add a slight bounce scale effect
                    gsap.fromTo(
                        counter,
                        { scale: 0.8 },
                        { scale: 1, duration: 1, ease: "elastic.out(1, 0.3)", delay: 0.5 },
                    );
                },
            });
        });
    }

    // Contact Form
    gsap.from(".contact-container", {
        scrollTrigger: {
            trigger: ".contact",
            start: "top 70%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
    });

    // Footer Animation
    gsap.from("footer p", {
        scrollTrigger: {
            trigger: "footer",
            start: "top 90%",
        },
        y: 20,
        opacity: 0,
        duration: 0.8,
    });

    gsap.from(".footer-social-box a", {
        scrollTrigger: {
            trigger: "footer",
            start: "top 90%",
        },
        scale: 0.5,
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.6,
        ease: "back.out(1.5)",
    });

    // Form submission prevent default (Demo purpose)
    document.querySelector(".contact-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = document.querySelector(".submit-btn");
        btn.innerHTML =
            '<span>Transmission Sent</span> <i class="fa-solid fa-check"></i>';
        btn.style.background = "rgba(0, 255, 204, 0.3)";

        setTimeout(() => {
            btn.innerHTML =
                '<span>Send Transmission</span> <i class="fa-solid fa-paper-plane"></i>';
            btn.style.background = "rgba(0,255,204,0.1)";
            e.target.reset();
        }, 3000);
    });

    // --- Project Modal Logic ---
    const projectData = {
        "modal-1": {
            title: "Food Delivery App",
            desc: "A full-featured online shopping platform with cart functionality, payment integration, and a sophisticated admin dashboard. Features include real-time order tracking and restaurant management portals.",
            img: "https://static2.bigstockphoto.com/3/6/3/large1500/363930244.jpg",
            tags: ["Java", "Spring Boot", "MySQL", "React", "REST API"],
            demo: "#",
            source: "#",
        },
        "modal-2": {
            title: "StremFlex App",
            desc: "Real-time streaming app with beautiful UI, video playback, and subscription features. Includes responsive video players, custom controls, and user watch history persistence.",
            img: "https://m.media-amazon.com/images/I/A1Dk3zNHsqL._SL500_.png",
            tags: ["HTML", "CSS", "JavaScript", "React", "Video.js"],
            demo: "#",
            source: "#",
        },
        "modal-3": {
            title: "Weather App",
            desc: "A weather application featuring 3D card animations, accurate location search, and 7-day forecast features. Built using modern APIs for real-time climate data.",
            img: "https://thumbs.dreamstime.com/b/weather-forecast-concept-collage-variety-conditions-climate-change-background-sky-image-bright-sun-blue-dark-stormy-149924291.jpg",
            tags: ["JavaScript", "API", "CSS", "HTML5", "GSAP"],
            demo: "#",
            source: "#",
        },
        "modal-4": {
            title: "Portfolio Website",
            desc: "An ultra-premium modern 3D personal portfolio featuring sleek GSAP animations, cinematic hover effects, custom Three.js backgrounds, and responsive Glassmorphism design.",
            img: "https://images.unsplash.com/photo-1480506132288-68f7705954bd?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cG9ydGZvbGlvJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D",
            tags: ["HTML", "CSS", "JS", "GSAP", "Three.js"],
            demo: "#",
            source: "#",
        },
    };

    const modalOverlay = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach((card) => {
        card.addEventListener("click", () => {
            const modalId = card.getAttribute("data-modal");
            const data = projectData[modalId];

            if (data) {
                document.getElementById("modal-title").innerText = data.title;
                document.getElementById("modal-desc").innerText = data.desc;
                document.getElementById("modal-img").src = data.img;
                document.getElementById("modal-link-demo").href = data.demo;
                document.getElementById("modal-link-github").href = data.source;

                const tagsContainer = document.getElementById("modal-tags");
                tagsContainer.innerHTML = "";
                data.tags.forEach((tag) => {
                    const span = document.createElement("span");
                    span.className = "tag";
                    span.innerText = tag;
                    tagsContainer.appendChild(span);
                });

                modalOverlay.classList.add("active");
                document.body.style.overflow = "hidden"; // Prevent background scrolling
            }
        });
    });

    const closeModal = () => {
        modalOverlay.classList.remove("active");
        document.body.style.overflow = "";
    };

    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // Wait for full window load to hide preloader and start hero animations
    window.addEventListener("load", () => {
        setTimeout(() => {
            document.querySelector(".preloader").classList.add("hidden");

            // Slide down navbar after loader finishes
            gsap.to(".navbar", {
                top: 0,
                duration: 1,
                ease: "power3.out",
                delay: 0.2,
            });

            // Trigger hero animations now that heroTl is defined
            if (heroTl) {
                heroTl.play();
            }
        }, 800);
    });
});
