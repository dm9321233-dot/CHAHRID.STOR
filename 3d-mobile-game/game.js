// Initialize Three.js scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('game-canvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Add ambient light
const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
scene.add(ambientLight);

// Add directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

// Create particle system for effects
const particleGeometry = new THREE.BufferGeometry();
const particleCount = 1000;
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

    colors[i * 3] = Math.random();
    colors[i * 3 + 1] = Math.random();
    colors[i * 3 + 2] = Math.random();
}

particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const particleMaterial = new THREE.PointsMaterial({
    size: 0.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.8
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// Create interactive spheres
const spheres = [];
const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const sphereMaterials = [
    new THREE.MeshPhongMaterial({ color: 0xff0000 }),
    new THREE.MeshPhongMaterial({ color: 0x00ff00 }),
    new THREE.MeshPhongMaterial({ color: 0x0000ff }),
    new THREE.MeshPhongMaterial({ color: 0xffff00 }),
    new THREE.MeshPhongMaterial({ color: 0xff00ff }),
    new THREE.MeshPhongMaterial({ color: 0x00ffff })
];

for (let i = 0; i < 6; i++) {
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterials[i]);
    sphere.position.set(
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10
    );
    sphere.userData = { originalColor: sphereMaterials[i].color, isAnimating: false };
    spheres.push(sphere);
    scene.add(sphere);
}

camera.position.z = 5;

// Touch controls
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let score = 0;
const scoreElement = document.getElementById('score');

function onTouchStart(event) {
    event.preventDefault();
    const touch = event.touches[0];
    mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(spheres);

    if (intersects.length > 0) {
        const sphere = intersects[0].object;
        if (!sphere.userData.isAnimating) {
            sphere.userData.isAnimating = true;
            score += 10;
            scoreElement.textContent = `النقاط: ${score}`;

            // Animate sphere
            const originalScale = sphere.scale.clone();
            const targetScale = originalScale.clone().multiplyScalar(1.5);

            new TWEEN.Tween(sphere.scale)
                .to(targetScale, 300)
                .easing(TWEEN.Easing.Quadratic.Out)
                .onComplete(() => {
                    new TWEEN.Tween(sphere.scale)
                        .to(originalScale, 300)
                        .easing(TWEEN.Easing.Quadratic.In)
                        .onComplete(() => {
                            sphere.userData.isAnimating = false;
                        })
                        .start();
                })
                .start();

            // Change color randomly
            const randomMaterial = sphereMaterials[Math.floor(Math.random() * sphereMaterials.length)];
            sphere.material.color.setHex(randomMaterial.color.getHex());

            // Add particle effect
            for (let i = 0; i < 50; i++) {
                const particleIndex = Math.floor(Math.random() * particleCount);
                const particlePosition = particleGeometry.attributes.position.array;
                particlePosition[particleIndex * 3] = sphere.position.x + (Math.random() - 0.5) * 2;
                particlePosition[particleIndex * 3 + 1] = sphere.position.y + (Math.random() - 0.5) * 2;
                particlePosition[particleIndex * 3 + 2] = sphere.position.z + (Math.random() - 0.5) * 2;
            }
            particleGeometry.attributes.position.needsUpdate = true;
        }
    }
}

document.addEventListener('touchstart', onTouchStart, false);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate spheres
    spheres.forEach((sphere, index) => {
        sphere.rotation.x += 0.01;
        sphere.rotation.y += 0.01;
        sphere.position.y += Math.sin(Date.now() * 0.001 + index) * 0.005;
    });

    // Animate particles
    const particlePosition = particleGeometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
        particlePosition[i * 3 + 1] += Math.sin(Date.now() * 0.001 + i) * 0.01;
        if (particlePosition[i * 3 + 1] > 10) {
            particlePosition[i * 3 + 1] = -10;
        }
    }
    particleGeometry.attributes.position.needsUpdate = true;

    // Rotate camera slightly
    camera.position.x = Math.cos(Date.now() * 0.0005) * 2;
    camera.position.z = 5 + Math.sin(Date.now() * 0.0005) * 2;
    camera.lookAt(0, 0, 0);

    TWEEN.update();
    renderer.render(scene, camera);
}

animate();

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Prevent default touch behaviors
document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchend', (e) => e.preventDefault(), { passive: false });