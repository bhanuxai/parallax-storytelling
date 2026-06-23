/* ==========================================================================
   Wobble-Beard Underpants Disaster! - Optimized Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Elements
    const canvas = document.getElementById('storm-canvas');
    const ctx = canvas.getContext('2d');
    
    const storyContainer = document.getElementById('story-container');
    const hudDepth = document.getElementById('hud-depth');
    const hudPants = document.getElementById('hud-pants');
    const hudOdor = document.getElementById('hud-odor');
    
    const scrollFill = document.getElementById('scroll-fill');
    const audioToggleBtn = document.getElementById('audio-toggle-btn');
    const autoScrollBtn = document.getElementById('auto-scroll-btn');
    const pressureCracks = document.getElementById('pressure-cracks');
    
    const creatureNodes = document.querySelectorAll('.creature-node');
    const scanCard = document.getElementById('scan-card');
    const scanData = scanCard.querySelector('.scan-data');
    const ascentTrigger = document.getElementById('ascent-trigger');
    const deckOverlay = document.getElementById('deck-overlay');

    // 2. Performance Cache Arrays
    let activePanels = []; // Only panels currently visible in viewport

    // 3. Motion & Physics State
    let scrollY = window.scrollY;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    const maxVelocity = 30; // capped for smoother scrolling
    
    let currentAngle = 0;
    let currentX = 0;
    let currentY = 0;

    let autoScrollActive = false;
    let autoScrollSpeed = 1.0;
    let scrollPercent = 0;

    // Track mouse coordinates for bubble avoidance (lightweight)
    let mouseX = undefined;
    let mouseY = undefined;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouseX = undefined;
        mouseY = undefined;
    });

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track scroll velocity with passive event listener (smooth & non-blocking)
    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        const delta = scrollY - lastScrollY;
        
        // Damped velocity accumulation to prevent lag
        scrollVelocity += delta * 0.1;
        if (Math.abs(scrollVelocity) > maxVelocity) {
            scrollVelocity = Math.sign(scrollVelocity) * maxVelocity;
        }
        
        lastScrollY = scrollY;
    }, { passive: true });

    /* ==========================================================================
       4. Quiet Cartoon Audio Engine (Web Audio API Synthesizer)
       ========================================================================== */
    let audioCtx = null;
    let masterGain = null;
    let audioInitialized = false;

    function initAudio() {
        if (audioInitialized) return;
        
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            audioCtx = new AudioContextClass();
            masterGain = audioCtx.createGain();
            
            // Start muted, fade in to soft volume
            masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
            masterGain.connect(audioCtx.destination);
            
            audioInitialized = true;
            console.log("Audio initialized in quiet mode.");
        } catch (e) {
            console.error("Audio Context failed:", e);
        }
    }

    // Toggle Audio (Silent background, active tap feedback)
    audioToggleBtn.addEventListener('click', () => {
        if (!audioInitialized) {
            initAudio();
        }

        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const isMuted = audioToggleBtn.classList.contains('active');
        if (!isMuted) {
            audioToggleBtn.classList.add('active');
            audioToggleBtn.querySelector('span').textContent = "AUDIO: ON";
            if (masterGain) {
                masterGain.gain.linearRampToValueAtTime(0.7, audioCtx.currentTime + 0.3);
            }
            playPopSound(); // play quick pop sound feedback
        } else {
            audioToggleBtn.classList.remove('active');
            audioToggleBtn.querySelector('span').textContent = "AUDIO: OFF";
            if (masterGain) {
                masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.3);
            }
        }
    });

    // Gentle bubble pop sound instead of harsh metal creaking (triggers on fast scroll)
    function playPopSound() {
        if (!audioInitialized || !masterGain || !audioToggleBtn.classList.contains('active')) return;

        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'sine';
            // Rapid pitch drop sounds like a water bubble popping
            osc.frequency.setValueAtTime(650, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.08);
            
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
            
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.1);
        } catch (e) {
            // fail silently
        }
    }

    // Springy cartoon "boing!" sound
    function playBoingSound() {
        if (!audioInitialized || !masterGain || !audioToggleBtn.classList.contains('active')) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(130, audioCtx.currentTime);
            // pitch sweeps up and down like a coiled spring
            osc.frequency.linearRampToValueAtTime(240, audioCtx.currentTime + 0.12);
            osc.frequency.linearRampToValueAtTime(160, audioCtx.currentTime + 0.24);
            osc.frequency.linearRampToValueAtTime(300, audioCtx.currentTime + 0.36);
            osc.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.7);

            gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.7);

            osc.connect(gain);
            gain.connect(masterGain);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.75);
        } catch (e) {
            // fail silently
        }
    }

    // Goofy "poot!" sound effect
    function playPootSound() {
        if (!audioInitialized || !masterGain || !audioToggleBtn.classList.contains('active')) return;
        try {
            const osc = audioCtx.createOscillator();
            const filter = audioCtx.createBiquadFilter();
            const gain = audioCtx.createGain();

            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(88, audioCtx.currentTime);
            osc.frequency.linearRampToValueAtTime(60, audioCtx.currentTime + 0.25);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(260, audioCtx.currentTime);

            gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(masterGain);
            
            osc.start();
            osc.stop(audioCtx.currentTime + 0.3);
        } catch (e) {
            // fail silently
        }
    }


    /* ==========================================================================
       5. Canvas Particle Systems (Soda-Rain vs Smiley Plankton)
       ========================================================================== */
    let rainDrops = [];
    let planktonArray = [];
    
    // Decreased counts to reduce paint times and enhance performance
    const maxRain = 35;
    const maxPlankton = 25;

    class RainDrop {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.length = Math.random() * 15 + 8;
            this.speed = Math.random() * 12 + 10;
            this.angle = Math.PI / 6;
            this.thickness = Math.random() * 1.5 + 0.5;
        }
        update() {
            this.y += this.speed;
            this.x -= this.speed * Math.tan(this.angle) * 0.6;

            if (this.y > canvas.height || this.x < -20) {
                this.reset();
            }
        }
        draw() {
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x - this.length * Math.sin(this.angle), this.y + this.length * Math.cos(this.angle));
            ctx.strokeStyle = 'rgba(255, 0, 127, 0.35)'; // soft pink soda drops
            ctx.lineWidth = this.thickness;
            ctx.stroke();
        }
    }

    class Plankton {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + 20;
            this.radius = Math.random() * 4 + 3; // optimized size
            this.speedY = Math.random() * 0.6 + 0.2;
            this.speedX = Math.random() * 0.2 - 0.1;
            this.alpha = Math.random() * 0.4 + 0.15;
            this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(255, 0, 127, ';
        }
        update() {
            this.y -= this.speedY;
            this.x += this.speedX;

            // Mouse interaction: move bubbles away (lightweight calculations)
            if (mouseX !== undefined && mouseY !== undefined) {
                let dx = this.x - mouseX;
                let dy = this.y - mouseY;
                let dist = dx * dx + dy * dy; // use squared distance (avoids costly sqrt)
                if (dist < 8100) { // 90px radius squared
                    const distReal = Math.sqrt(dist);
                    this.x += (dx / distReal) * 1.5;
                }
            }

            if (this.y < -20) {
                this.reset();
            }
        }
        draw() {
            // Draw cartoon bubble
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `${this.color}${this.alpha})`;
            ctx.fill();
            ctx.strokeStyle = 'rgba(0,0,0,0.5)';
            ctx.lineWidth = 0.8;
            ctx.stroke();

            // Draw smiley faces on larger bubbles
            if (this.radius > 4.5) {
                ctx.fillStyle = `rgba(0, 0, 0, ${this.alpha * 0.8})`;
                ctx.fillRect(this.x - 1.2, this.y - 1.2, 0.6, 0.6); // eyes
                ctx.fillRect(this.x + 0.6, this.y - 1.2, 0.6, 0.6);
                
                ctx.beginPath();
                ctx.arc(this.x, this.y + 0.4, this.radius * 0.35, 0, Math.PI);
                ctx.strokeStyle = 'rgba(0,0,0,0.6)';
                ctx.lineWidth = 0.6;
                ctx.stroke();
            }
        }
    }

    // Init arrays
    for (let i = 0; i < maxRain; i++) rainDrops.push(new RainDrop());
    for (let i = 0; i < maxPlankton; i++) planktonArray.push(new Plankton());


    /* ==========================================================================
       6. Global Frame Render Loop (Rocking + Particles + Optimized Parallax)
       ========================================================================== */
    let lastTime = 0;
    let creakTimer = 0;

    function frameUpdate(timestamp) {
        if (!lastTime) lastTime = timestamp;
        const dt = timestamp - lastTime;
        lastTime = timestamp;

        // A. Handle Auto Scroll
        if (autoScrollActive) {
            window.scrollBy(0, autoScrollSpeed);
        }

        // B. Calculate scroll statistics
        const windowHeight = window.innerHeight;
        const totalHeight = document.documentElement.scrollHeight - windowHeight;
        scrollPercent = totalHeight > 0 ? window.scrollY / totalHeight : 0;
        
        // Depth simulation (0 to 10,000m)
        const depth = Math.floor(scrollPercent * 10000);
        hudDepth.textContent = depth.toLocaleString();
        scrollFill.style.height = `${scrollPercent * 100}%`;

        // Pants Distance
        const pantsVal = Math.max(0, Math.floor((1.0 - scrollPercent) * 100));
        hudPants.textContent = pantsVal;

        // Odor Level (stinky laundry!)
        const odorVal = Math.min(100, Math.floor(scrollPercent * 115));
        hudOdor.textContent = odorVal;

        // Trigger pressure cracks
        if (depth >= 6000) {
            pressureCracks.classList.add('active');
        } else {
            pressureCracks.classList.remove('active');
        }

        // Trigger Bubble Pops on rapid scrolling
        if (Math.abs(scrollVelocity) > 6) {
            creakTimer += dt;
            if (creakTimer > 800) {
                playPopSound();
                creakTimer = 0; // reset
            }
        }

        // C. Calculate Dynamic Sway (Rocking Angle)
        const timeFactor = timestamp * 0.0014;
        const baseSway = Math.sin(timeFactor) * 0.8;
        const velocitySway = scrollVelocity * 0.15;
        
        const targetAngle = baseSway + velocitySway;
        currentAngle += (targetAngle - currentAngle) * 0.07;
        
        const targetX = Math.cos(timeFactor * 1.2) * 7 + scrollVelocity * 0.15;
        const targetY = Math.sin(timeFactor * 0.8) * 4;
        currentX += (targetX - currentX) * 0.07;
        currentY += (targetY - currentY) * 0.07;

        // Apply physical transform matrix to container
        storyContainer.style.transform = `rotate(${currentAngle}deg) translate3d(${currentX}px, ${currentY}px, 0)`;

        // Sway the deck overlay
        if (deckOverlay) {
            const deckAngle = currentAngle * 1.4;
            const deckX = currentX * 1.2;
            deckOverlay.style.transform = `rotate(${deckAngle}deg) translate3d(${deckX}px, 0, 0)`;
        }

        // Decay velocity
        scrollVelocity *= 0.94;
        if (Math.abs(scrollVelocity) < 0.01) scrollVelocity = 0;

        // D. Canvas particles draw (Soda Rain -> Plankton Transition)
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const rainRatio = Math.max(0, 1.0 - (scrollPercent / 0.45));
        if (rainRatio > 0.01) {
            const activeRainCount = Math.floor(maxRain * rainRatio);
            for (let i = 0; i < activeRainCount; i++) {
                rainDrops[i].update();
                rainDrops[i].draw();
            }
        }

        const planktonRatio = Math.min(1.0, scrollPercent / 0.15);
        if (planktonRatio > 0.01) {
            const activePlanktonCount = Math.floor(maxPlankton * planktonRatio);
            for (let i = 0; i < activePlanktonCount; i++) {
                planktonArray[i].update();
                planktonArray[i].draw();
            }
        }

        // E. Highly Optimized Scroll Parallax updates
        // We ONLY iterate over elements currently in the viewport (activePanels)
        activePanels.forEach(panel => {
            const rect = panel.getBoundingClientRect();
            const relativeScroll = -rect.top;
            const bg = panel.cachedBg;
            if (bg) {
                const yOffset = relativeScroll * 0.08;
                const bgAngle = -currentAngle * 0.8;
                const bgX = -currentX * 0.8;
                bg.style.transform = `translate3d(${bgX}px, ${yOffset}px, 0) scale(1.18) rotate(${bgAngle}deg)`;
            }
        });

        requestAnimationFrame(frameUpdate);
    }
    requestAnimationFrame(frameUpdate);


    /* ==========================================================================
       7. Optimized Reveal on Scroll & Parallax Tracker
       ========================================================================== */
    const observerOptions = {
        root: null,
        threshold: 0.05, // trigger early to prevent clipping
        rootMargin: "100px 0px 100px 0px" // pre-render boundary padding
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const panel = entry.target;
            if (entry.isIntersecting) {
                panel.classList.add('visible');
                
                // Add to active parallax array
                if (!activePanels.includes(panel)) {
                    activePanels.push(panel);
                }
            } else {
                // Remove from active parallax array to save CPU cycles
                activePanels = activePanels.filter(p => p !== panel);
            }
        });
    }, observerOptions);

    // Cache DOM nodes and start observer
    const panels = document.querySelectorAll('.comic-panel');
    panels.forEach(panel => {
        panel.cachedBg = panel.querySelector('.panel-bg'); // cache background
        observer.observe(panel);
    });


    /* ==========================================================================
       8. Goofy Creature Interactive Nodes
       ========================================================================== */
    creatureNodes.forEach(node => {
        node.addEventListener('click', (e) => {
            e.stopPropagation();
            
            node.style.transform = 'scale(1.4)';
            setTimeout(() => { node.style.transform = ''; }, 250);

            const name = node.getAttribute('data-name');
            let data = "";
            
            if (!audioToggleBtn.classList.contains('active')) {
                // Play feedback sound even if muted temporarily
                initAudio();
                if (audioCtx) audioCtx.resume();
            }

            if (name === "Disco Jelly") {
                data = "TARGET: Disco Jellyfish<br>DEPTH: 2,200m<br>STATUS: Busting a move!<br>FUN FACT: Glows neon blue because it ate too many glowing jellybeans!";
                playBoingSound();
            } else if (name === "DJ Angler") {
                data = "TARGET: DJ Anglerfish<br>DEPTH: 3,400m<br>STATUS: Dropping stinky beats!<br>FUN FACT: Its glowing lure is actually a tiny spinning disco ball!";
                playPootSound();
            }

            // Radar splash flash
            const wave = document.getElementById('sonar-wave');
            if (wave) {
                wave.style.left = `${e.clientX}px`;
                wave.style.top = `${e.clientY}px`;
                wave.classList.add('active');
                setTimeout(() => { wave.classList.remove('active'); }, 1800);
            }

            scanData.innerHTML = data;
            scanCard.style.borderColor = 'var(--accent-magenta)';
            setTimeout(() => { scanCard.style.borderColor = ''; }, 500);
        });
    });


    /* ==========================================================================
       9. Navigation Control Events
       ========================================================================== */
    
    // Auto scroll
    autoScrollBtn.addEventListener('click', () => {
        autoScrollActive = !autoScrollActive;
        if (autoScrollActive) {
            autoScrollBtn.classList.add('active');
            autoScrollBtn.querySelector('span').textContent = "SCROLL: ON";
        } else {
            autoScrollBtn.classList.remove('active');
            autoScrollBtn.querySelector('span').textContent = "AUTO-SCROLL";
        }
    });

    // Ascent trigger (emergency plunger launch!)
    ascentTrigger.addEventListener('click', () => {
        autoScrollActive = false;
        autoScrollBtn.classList.remove('active');
        autoScrollBtn.querySelector('span').textContent = "AUTO-SCROLL";
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Trigger super fast reverse wobble
        scrollVelocity = -40;
        playBoingSound(); // Play huge boing on launch!
    });

    // Pause on manual scroll, touch, or drag interactions
    const pauseAutoScroll = () => {
        if (autoScrollActive) {
            autoScrollActive = false;
            autoScrollBtn.classList.remove('active');
            autoScrollBtn.querySelector('span').textContent = "AUTO-SCROLL";
        }
    };
    window.addEventListener('wheel', pauseAutoScroll, { passive: true });
    window.addEventListener('touchstart', pauseAutoScroll, { passive: true });
    window.addEventListener('pointerdown', pauseAutoScroll, { passive: true });
});
