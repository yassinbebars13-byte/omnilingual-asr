// 3D Car Production Website - Main Application
// Three.js Scene Setup and Interactive Features

class CarShowroom {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.car = null;
        this.carParts = [];
        this.particles = null;
        this.isExploded = false;
        this.blueprintVisible = false;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        this.init();
        this.loadCarData();
        this.setupEventListeners();
        this.animate();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0e27, 10, 50);

        // Camera setup
        const canvas = document.getElementById('three-canvas');
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(5, 2, 8);

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        // Controls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.minDistance = 3;
        this.controls.maxDistance = 15;
        this.controls.maxPolarAngle = Math.PI / 2;

        // Lighting
        this.setupLighting();

        // Environment
        this.createEnvironment();

        // Create car
        this.createCar();

        // Create particles
        this.createParticles();

        // Hide loading screen
        setTimeout(() => {
            document.getElementById('loading-screen').classList.add('hidden');
        }, 2000);
    }

    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        // Main spotlight (blue)
        const spotLight1 = new THREE.SpotLight(0x00d9ff, 2);
        spotLight1.position.set(10, 15, 10);
        spotLight1.castShadow = true;
        spotLight1.shadow.mapSize.width = 2048;
        spotLight1.shadow.mapSize.height = 2048;
        spotLight1.angle = Math.PI / 6;
        spotLight1.penumbra = 0.5;
        this.scene.add(spotLight1);

        // Secondary spotlight (red)
        const spotLight2 = new THREE.SpotLight(0xff3366, 1.5);
        spotLight2.position.set(-10, 10, -5);
        spotLight2.castShadow = true;
        this.scene.add(spotLight2);

        // Accent light (purple)
        const spotLight3 = new THREE.SpotLight(0x9d4edd, 1);
        spotLight3.position.set(0, 5, -10);
        this.scene.add(spotLight3);

        // Point lights for glow effects
        const pointLight1 = new THREE.PointLight(0x00d9ff, 1, 20);
        pointLight1.position.set(5, 2, 5);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0xff3366, 1, 20);
        pointLight2.position.set(-5, 2, -5);
        this.scene.add(pointLight2);
    }

    createEnvironment() {
        // Floor with grid
        const floorGeometry = new THREE.PlaneGeometry(50, 50);
        const floorMaterial = new THREE.MeshStandardMaterial({
            color: 0x0a0e27,
            metalness: 0.8,
            roughness: 0.2
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        this.scene.add(floor);

        // Grid helper with neon effect
        const gridHelper = new THREE.GridHelper(50, 50, 0x00d9ff, 0x00d9ff);
        gridHelper.material.opacity = 0.2;
        gridHelper.material.transparent = true;
        this.scene.add(gridHelper);

        // Background particles
        this.createBackgroundStars();
    }

    createBackgroundStars() {
        const starsGeometry = new THREE.BufferGeometry();
        const starsMaterial = new THREE.PointsMaterial({
            color: 0x00d9ff,
            size: 0.1,
            transparent: true,
            opacity: 0.6
        });

        const starsVertices = [];
        for (let i = 0; i < 1000; i++) {
            const x = (Math.random() - 0.5) * 100;
            const y = Math.random() * 50;
            const z = (Math.random() - 0.5) * 100;
            starsVertices.push(x, y, z);
        }

        starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
        const stars = new THREE.Points(starsGeometry, starsMaterial);
        this.scene.add(stars);
    }

    createCar() {
        this.car = new THREE.Group();

        // Car body (main chassis)
        const bodyGeometry = new THREE.BoxGeometry(4, 1, 2);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: 0xff3366,
            metalness: 0.9,
            roughness: 0.1,
            emissive: 0xff3366,
            emissiveIntensity: 0.2
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.castShadow = true;
        body.userData = { name: 'Body', description: 'Carbon fiber chassis' };
        this.car.add(body);
        this.carParts.push(body);

        // Car roof/cabin
        const cabinGeometry = new THREE.BoxGeometry(2.5, 0.8, 1.8);
        const cabinMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a2e,
            metalness: 0.7,
            roughness: 0.3
        });
        const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
        cabin.position.set(-0.3, 0.9, 0);
        cabin.castShadow = true;
        cabin.userData = { name: 'Cabin', description: 'Aerodynamic cockpit' };
        this.car.add(cabin);
        this.carParts.push(cabin);

        // Windows
        const windowMaterial = new THREE.MeshStandardMaterial({
            color: 0x00d9ff,
            metalness: 1,
            roughness: 0,
            transparent: true,
            opacity: 0.3,
            emissive: 0x00d9ff,
            emissiveIntensity: 0.5
        });

        const windowGeometry = new THREE.BoxGeometry(2.4, 0.6, 1.7);
        const windows = new THREE.Mesh(windowGeometry, windowMaterial);
        windows.position.set(-0.3, 1, 0);
        this.car.add(windows);

        // Wheels
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 32);
        const wheelMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a2e,
            metalness: 0.8,
            roughness: 0.2
        });

        const wheelPositions = [
            { x: 1.3, y: -0.5, z: 1.1 },
            { x: 1.3, y: -0.5, z: -1.1 },
            { x: -1.3, y: -0.5, z: 1.1 },
            { x: -1.3, y: -0.5, z: -1.1 }
        ];

        wheelPositions.forEach((pos, index) => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, pos.y, pos.z);
            wheel.castShadow = true;
            wheel.userData = { name: `Wheel ${index + 1}`, description: '21" Forged aluminum' };
            this.car.add(wheel);
            this.carParts.push(wheel);
        });

        // Headlights
        const headlightGeometry = new THREE.SphereGeometry(0.15, 16, 16);
        const headlightMaterial = new THREE.MeshStandardMaterial({
            color: 0x00d9ff,
            emissive: 0x00d9ff,
            emissiveIntensity: 2,
            metalness: 1,
            roughness: 0
        });

        const headlightPositions = [
            { x: 2.1, y: 0.2, z: 0.6 },
            { x: 2.1, y: 0.2, z: -0.6 }
        ];

        headlightPositions.forEach(pos => {
            const headlight = new THREE.Mesh(headlightGeometry, headlightMaterial);
            headlight.position.set(pos.x, pos.y, pos.z);
            this.car.add(headlight);

            // Add point light for headlight glow
            const light = new THREE.PointLight(0x00d9ff, 0.5, 5);
            light.position.copy(headlight.position);
            this.car.add(light);
        });

        // Taillights
        const taillightMaterial = new THREE.MeshStandardMaterial({
            color: 0xff3366,
            emissive: 0xff3366,
            emissiveIntensity: 2,
            metalness: 1,
            roughness: 0
        });

        const taillightPositions = [
            { x: -2.1, y: 0.2, z: 0.6 },
            { x: -2.1, y: 0.2, z: -0.6 }
        ];

        taillightPositions.forEach(pos => {
            const taillight = new THREE.Mesh(headlightGeometry, taillightMaterial);
            taillight.position.set(pos.x, pos.y, pos.z);
            this.car.add(taillight);
        });

        // Engine (hidden inside, visible in exploded view)
        const engineGeometry = new THREE.BoxGeometry(1, 0.6, 1.2);
        const engineMaterial = new THREE.MeshStandardMaterial({
            color: 0x9d4edd,
            metalness: 0.9,
            roughness: 0.3,
            emissive: 0x9d4edd,
            emissiveIntensity: 0.3
        });
        const engine = new THREE.Mesh(engineGeometry, engineMaterial);
        engine.position.set(1.5, 0, 0);
        engine.castShadow = true;
        engine.userData = { name: 'Electric Motor', description: 'Dual-motor 750HP system' };
        this.car.add(engine);
        this.carParts.push(engine);

        // Battery pack
        const batteryGeometry = new THREE.BoxGeometry(3, 0.3, 1.5);
        const batteryMaterial = new THREE.MeshStandardMaterial({
            color: 0x00d9ff,
            metalness: 0.8,
            roughness: 0.4,
            emissive: 0x00d9ff,
            emissiveIntensity: 0.2
        });
        const battery = new THREE.Mesh(batteryGeometry, batteryMaterial);
        battery.position.set(0, -0.65, 0);
        battery.castShadow = true;
        battery.userData = { name: 'Battery Pack', description: '100kWh lithium-ion' };
        this.car.add(battery);
        this.carParts.push(battery);

        this.car.position.y = 1;
        this.scene.add(this.car);

        // Store original positions for exploded view
        this.carParts.forEach(part => {
            part.userData.originalPosition = part.position.clone();
        });
    }

    createParticles() {
        const particlesGeometry = new THREE.BufferGeometry();
        const particleCount = 500;
        const positions = new Float32Array(particleCount * 3);
        const velocities = [];

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 10;
            positions[i + 1] = Math.random() * 5;
            positions[i + 2] = (Math.random() - 0.5) * 10;

            velocities.push({
                x: (Math.random() - 0.5) * 0.02,
                y: Math.random() * 0.02,
                z: (Math.random() - 0.5) * 0.02
            });
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            color: 0x00d9ff,
            size: 0.05,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        this.particles = new THREE.Points(particlesGeometry, particlesMaterial);
        this.particles.userData.velocities = velocities;
        this.scene.add(this.particles);
    }

    explodeCar() {
        this.isExploded = !this.isExploded;
        const explodeDistance = this.isExploded ? 3 : 0;

        this.carParts.forEach((part, index) => {
            const direction = new THREE.Vector3(
                part.position.x - this.car.position.x,
                part.position.y - this.car.position.y,
                part.position.z - this.car.position.z
            ).normalize();

            const targetPosition = part.userData.originalPosition.clone();
            if (this.isExploded) {
                targetPosition.add(direction.multiplyScalar(explodeDistance));
            }

            gsap.to(part.position, {
                x: targetPosition.x,
                y: targetPosition.y,
                z: targetPosition.z,
                duration: 1.5,
                ease: 'power2.inOut',
                delay: index * 0.1
            });

            gsap.to(part.rotation, {
                x: this.isExploded ? Math.random() * 0.5 : 0,
                y: this.isExploded ? Math.random() * 0.5 : 0,
                z: this.isExploded ? Math.random() * 0.5 : 0,
                duration: 1.5,
                ease: 'power2.inOut',
                delay: index * 0.1
            });
        });

        // Update button text
        const btn = document.getElementById('explode-btn');
        btn.querySelector('.btn-text').textContent = this.isExploded ? 'Reassemble' : 'Explore Assembly';
    }

    toggleBlueprint() {
        this.blueprintVisible = !this.blueprintVisible;

        this.carParts.forEach(part => {
            if (this.blueprintVisible) {
                part.material = new THREE.MeshBasicMaterial({
                    color: 0x00d9ff,
                    wireframe: true,
                    transparent: true,
                    opacity: 0.8
                });
            } else {
                // Restore original materials
                const color = part.userData.name.includes('Wheel') ? 0x1a1a2e :
                             part.userData.name.includes('Motor') ? 0x9d4edd :
                             part.userData.name.includes('Battery') ? 0x00d9ff : 0xff3366;
                
                part.material = new THREE.MeshStandardMaterial({
                    color: color,
                    metalness: 0.9,
                    roughness: 0.1,
                    emissive: color,
                    emissiveIntensity: 0.2
                });
            }
        });

        const btn = document.getElementById('blueprint-btn');
        btn.querySelector('.btn-text').textContent = this.blueprintVisible ? 'Hide Blueprints' : 'View Blueprints';
    }

    onMouseClick(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.carParts);

        if (intersects.length > 0) {
            const part = intersects[0].object;
            this.showPartInfo(part);
        }
    }

    showPartInfo(part) {
        const panel = document.getElementById('car-info-panel');
        const nameElement = document.getElementById('car-name');
        
        nameElement.textContent = part.userData.name || 'Car Part';
        
        // Show panel
        panel.classList.add('active');

        // Highlight selected part
        gsap.to(part.scale, {
            x: 1.1,
            y: 1.1,
            z: 1.1,
            duration: 0.3,
            yoyo: true,
            repeat: 1
        });
    }

    async loadCarData() {
        try {
            // Load car specifications
            const response = await fetch('/api/cars/1');
            const carData = await response.json();

            document.getElementById('spec-power').textContent = carData.specs.power;
            document.getElementById('spec-acceleration').textContent = carData.specs.acceleration;
            document.getElementById('spec-speed').textContent = carData.specs.top_speed;
            document.getElementById('spec-range').textContent = carData.specs.range;

            // Load manufacturing data
            const mfgResponse = await fetch('/api/manufacturing');
            const mfgData = await mfgResponse.json();

            const stagesList = document.getElementById('stages-list');
            mfgData.stages.forEach((stage, index) => {
                const stageElement = document.createElement('div');
                stageElement.className = 'stage-item fade-in';
                stageElement.style.animationDelay = `${index * 0.1}s`;
                stageElement.innerHTML = `
                    <div class="stage-number">${index + 1}</div>
                    <div class="stage-name">${stage}</div>
                `;
                stagesList.appendChild(stageElement);
            });

            // Load stats
            const statsResponse = await fetch('/api/stats');
            const stats = await statsResponse.json();

            this.animateCounter('cars-produced', stats.cars_produced_today);
            this.animateCounter('stat-robots', stats.active_robots);
            this.animateCounter('stat-efficiency', stats.efficiency_rate, '%');
            this.animateCounter('stat-quality', stats.quality_score, '%');
            this.animateCounter('stat-production', Math.floor(stats.total_production / 1000), 'K+');

        } catch (error) {
            console.error('Error loading car data:', error);
        }
    }

    animateCounter(elementId, target, suffix = '') {
        const element = document.getElementById(elementId);
        if (!element) return;

        gsap.to({ value: 0 }, {
            value: target,
            duration: 2,
            ease: 'power1.out',
            onUpdate: function() {
                element.textContent = Math.floor(this.targets()[0].value) + suffix;
            }
        });
    }

    setupEventListeners() {
        // Explode button
        document.getElementById('explode-btn').addEventListener('click', () => {
            this.explodeCar();
        });

        // Blueprint button
        document.getElementById('blueprint-btn').addEventListener('click', () => {
            this.toggleBlueprint();
        });

        // Close panel
        document.getElementById('close-panel').addEventListener('click', () => {
            document.getElementById('car-info-panel').classList.remove('active');
        });

        // Mouse click for part selection
        window.addEventListener('click', (event) => {
            this.onMouseClick(event);
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });

        // Smooth scroll for navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Rotate car slowly
        if (this.car && !this.isExploded) {
            this.car.rotation.y += 0.002;
        }

        // Animate particles
        if (this.particles) {
            const positions = this.particles.geometry.attributes.position.array;
            const velocities = this.particles.userData.velocities;

            for (let i = 0; i < positions.length; i += 3) {
                positions[i] += velocities[i / 3].x;
                positions[i + 1] += velocities[i / 3].y;
                positions[i + 2] += velocities[i / 3].z;

                // Reset particles that go too far
                if (positions[i + 1] > 5) {
                    positions[i + 1] = 0;
                }
                if (Math.abs(positions[i]) > 5) {
                    positions[i] = (Math.random() - 0.5) * 10;
                }
                if (Math.abs(positions[i + 2]) > 5) {
                    positions[i + 2] = (Math.random() - 0.5) * 10;
                }
            }

            this.particles.geometry.attributes.position.needsUpdate = true;
        }

        // Update controls
        this.controls.update();

        // Render scene
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize the showroom when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CarShowroom();
});
