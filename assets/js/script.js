document.addEventListener('DOMContentLoaded', () => {
    console.log('AI Annotation platform UI enhancements active.');

    // Initialize Hamburger Menu
    initMobileMenu();

    // Initialize 3D Card Tilt Effects
    init3DCardTilt();

    // Initialize 3D Canvas Neural Network
    initNeuralCanvas();

    // Initialize Before/After Slider
    initSlider();
});

/* ==========================================================================
   Mobile Navigation Menu
   ========================================================================== */
function initMobileMenu() {
    const menuBtn = document.getElementById('menu-toggle-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!menuBtn || !mobileMenu) return;

    const icon = menuBtn.querySelector('i');

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle('open');
        if (mobileMenu.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark text-2xl';
        } else {
            icon.className = 'fa-solid fa-bars text-2xl';
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            mobileMenu.classList.remove('open');
            icon.className = 'fa-solid fa-bars text-2xl';
        }
    });
}

/* ==========================================================================
   3D Card Tilt Effect
   ========================================================================== */
function init3DCardTilt() {
    const cards = document.querySelectorAll('.card-3d');

    cards.forEach(card => {
        // Inject custom shine layer if not present
        if (!card.querySelector('.card-3d-shine')) {
            const shine = document.createElement('div');
            shine.className = 'card-3d-shine';
            card.appendChild(shine);
        }

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; //x position within the element.
            const y = e.clientY - rect.top;  //y position within the element.

            const px = x / rect.width;
            const py = y / rect.height;

            // Calculate rotation based on cursor: -10 to +10 degrees
            const rotateY = (px - 0.5) * 16;
            const rotateX = (0.5 - py) * 16;

            // Update variables for card shine
            card.style.setProperty('--mx', `${px * 100}%`);
            card.style.setProperty('--my', `${py * 100}%`);

            // Apply 3D rotation and scale
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.025, 1.025, 1.025)`;
        });

        card.addEventListener('mouseleave', () => {
            // Smoothly restore
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s ease, border-color 0.4s ease, box-shadow 0.4s ease';
        });

        card.addEventListener('mouseenter', () => {
            // Temporarily disable long transition during movement
            card.style.transition = 'transform 0.1s ease-out, border-color 0.4s ease, box-shadow 0.4s ease';
        });
    });
}

/* ==========================================================================
   3D Neural Network / Point Cloud Canvas
   ========================================================================== */
function initNeuralCanvas() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    canvas.width = width;
    canvas.height = height;

    window.addEventListener('resize', () => {
        if (!canvas) return;
        width = canvas.offsetWidth;
        height = canvas.offsetHeight;
        canvas.width = width;
        canvas.height = height;
        initPoints();
    });

    const focalLength = 320;
    const numPoints = 85;
    let points = [];

    // Mouse position
    let mouse = { x: 0, y: 0, px: 0, py: 0, down: false };

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left - width / 2;
        mouse.y = e.clientY - rect.top - height / 2;
    });

    function initPoints() {
        points = [];
        for (let i = 0; i < numPoints; i++) {
            // Distribute points in a 3D sphere
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            const radius = 120 + Math.random() * 100;

            points.push({
                x: radius * Math.sin(phi) * Math.cos(theta),
                y: radius * Math.sin(phi) * Math.sin(theta),
                z: radius * Math.cos(phi),
                ox: 0, oy: 0, oz: 0, // original coordinates backup
                vx: (Math.random() - 0.5) * 0.2,
                vy: (Math.random() - 0.5) * 0.2,
                vz: (Math.random() - 0.5) * 0.2,
                color: i % 3 === 0 ? '#00f2fe' : (i % 3 === 1 ? '#a259ff' : '#3b82f6')
            });
        }
    }

    // Rotate coordinates along Y and X axes
    function rotateY(point, angle) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const x = point.x * cos - point.z * sin;
        const z = point.z * cos + point.x * sin;
        point.x = x;
        point.z = z;
    }

    function rotateX(point, angle) {
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const y = point.y * cos - point.z * sin;
        const z = point.z * cos + point.y * sin;
        point.y = y;
        point.z = z;
    }

    initPoints();

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Auto rotation parameters
        const angleY = 0.003;
        const angleX = 0.002;

        // Project points and update positions
        const projected = [];

        for (let i = 0; i < points.length; i++) {
            const p = points[i];

            // Auto rotations
            rotateY(p, angleY);
            rotateX(p, angleX);

            // Gentle drift
            p.x += p.vx;
            p.y += p.vy;
            p.z += p.vz;

            // Boundary check to keep in sphere-like structure
            const dist = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
            if (dist > 250) {
                p.vx *= -1;
                p.vy *= -1;
                p.vz *= -1;
            }

            // Gravitate toward mouse slightly on close proximity
            const mouseDist = Math.sqrt((p.x - mouse.x) ** 2 + (p.y - mouse.y) ** 2);
            if (mouseDist < 120) {
                const angle = Math.atan2(p.y - mouse.y, p.x - mouse.x);
                p.x += Math.cos(angle) * 0.4;
                p.y += Math.sin(angle) * 0.4;
            }

            // 3D to 2D projections
            const scale = focalLength / (focalLength + p.z);
            const projX = p.x * scale + width / 2;
            const projY = p.y * scale + height / 2;

            projected.push({
                x: projX,
                y: projY,
                z: p.z,
                scale: scale,
                color: p.color
            });
        }

        // Sort by depth (painters algorithm) so back elements draw first
        projected.sort((a, b) => b.z - a.z);

        // Draw connection lines
        ctx.lineWidth = 0.7;
        for (let i = 0; i < projected.length; i++) {
            const p1 = projected[i];
            for (let j = i + 1; j < projected.length; j++) {
                const p2 = projected[j];

                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Link nodes that are close to each other on screen
                if (distance < 75) {
                    // Opacity decreases: longer distance, element depth
                    const opacity = (1 - (distance / 75)) * 0.18 * ((p1.scale + p2.scale) / 2);
                    ctx.strokeStyle = `rgba(0, 242, 254, ${opacity})`;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }
        }

        // Draw points
        for (let i = 0; i < projected.length; i++) {
            const p = projected[i];
            // Size depends on Z depth
            const radius = Math.max(1, p.scale * 3.5);

            // Draw point glow shadow
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;

            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
            ctx.fill();

            // Reset shadow blur
            ctx.shadowBlur = 0;
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   Before/After Comparison Slider (Interactive 3D Widget)
   ========================================================================== */
function initSlider() {
    const container = document.querySelector('.slider-container');
    if (!container) return;

    const afterPanel = container.querySelector('.slider-after');
    const handle = container.querySelector('.slider-handle');

    if (!afterPanel || !handle) return;

    let isDragging = false;

    function updateSliderSplit(clientX) {
        const rect = container.getBoundingClientRect();
        // Calculate percentage offset
        let posX = clientX - rect.left;
        if (posX < 0) posX = 0;
        if (posX > rect.width) posX = rect.width;

        const percentage = (posX / rect.width) * 100;

        // Update container widths and handle position
        afterPanel.style.width = `${percentage}%`;
        handle.style.left = `${percentage}%`;
    }

    // Mouse drag events
    handle.addEventListener('mousedown', (e) => {
        isDragging = true;
        e.preventDefault();
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updateSliderSplit(e.clientX);
    });

    // Touch support for mobile devices
    handle.addEventListener('touchstart', () => {
        isDragging = true;
    });

    window.addEventListener('touchend', () => {
        isDragging = false;
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        if (e.touches.length > 0) {
            updateSliderSplit(e.touches[0].clientX);
        }
    });

    // Tap-to-jump action on container
    container.addEventListener('click', (e) => {
        if (e.target !== handle && !handle.contains(e.target)) {
            updateSliderSplit(e.clientX);
        }
    });
}