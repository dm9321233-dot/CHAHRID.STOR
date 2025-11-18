// Game Configuration
const CONFIG = {
    playerSpeed: 0.15,
    obstacleSpeed: 0.1,
    starSpeed: 0.08,
    jumpForce: 0.3,
    gravity: 0.015,
    spawnDistance: 50,
    lanes: [-3, 0, 3]
};

// Game State
let gameState = {
    score: 0,
    level: 1,
    isPlaying: false,
    isJumping: false,
    playerLane: 1,
    playerY: 0,
    velocityY: 0,
    obstacles: [],
    stars: [],
    particles: []
};

// Three.js Setup
let scene, camera, renderer, player;
let clock = new THREE.Clock();

// Initialize Three.js
function initThree() {
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000033, 10, 100);
    
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(0, 5, 10);
    camera.lookAt(0, 0, 0);
    
    renderer = new THREE.WebGLRenderer({
        canvas: document.getElementById('game-canvas'),
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    const pointLight1 = new THREE.PointLight(0xff00ff, 1, 50);
    pointLight1.position.set(-10, 5, -10);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x00ffff, 1, 50);
    pointLight2.position.set(10, 5, -10);
    scene.add(pointLight2);
    
    // Create Ground
    createGround();
    
    // Create Player
    createPlayer();
    
    // Create Background
    createBackground();
}

function createGround() {
    const groundGeometry = new THREE.PlaneGeometry(20, 200);
    const groundMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.8,
        metalness: 0.2
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.z = -50;
    ground.receiveShadow = true;
    scene.add(ground);
    
    // Grid lines
    for (let i = 0; i < 50; i++) {
        const lineGeometry = new THREE.BoxGeometry(20, 0.1, 0.2);
        const lineMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            transparent: true,
            opacity: 0.3
        });
        const line = new THREE.Mesh(lineGeometry, lineMaterial);
        line.position.z = -i * 4;
        scene.add(line);
    }
}

function createPlayer() {
    const playerGroup = new THREE.Group();
    
    // Body
    const bodyGeometry = new THREE.BoxGeometry(1, 1.5, 1);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0xff6b6b,
        emissive: 0xff0000,
        emissiveIntensity: 0.2,
        roughness: 0.5,
        metalness: 0.5
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    playerGroup.add(body);
    
    // Head
    const headGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const headMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd93d,
        emissive: 0xffaa00,
        emissiveIntensity: 0.3
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.2;
    head.castShadow = true;
    playerGroup.add(head);
    
    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.1, 16, 16);
    const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.2, 1.3, 0.4);
    playerGroup.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.2, 1.3, 0.4);
    playerGroup.add(rightEye);
    
    // Glow effect
    const glowGeometry = new THREE.SphereGeometry(1.2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xff6b6b,
        transparent: true,
        opacity: 0.2
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    playerGroup.add(glow);
    
    playerGroup.position.set(0, 0.75, 5);
    scene.add(playerGroup);
    player = playerGroup;
}

function createBackground() {
    // Stars in background
    const starGeometry = new THREE.BufferGeometry();
    const starVertices = [];
    
    for (let i = 0; i < 1000; i++) {
        const x = (Math.random() - 0.5) * 200;
        const y = (Math.random() - 0.5) * 200;
        const z = (Math.random() - 0.5) * 200 - 50;
        starVertices.push(x, y, z);
    }
    
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.5,
        transparent: true,
        opacity: 0.8
    });
    
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
}

function createObstacle(lane) {
    const obstacleGroup = new THREE.Group();
    
    const types = ['cube', 'pyramid', 'cylinder'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let geometry;
    if (type === 'cube') {
        geometry = new THREE.BoxGeometry(1.5, 2, 1.5);
    } else if (type === 'pyramid') {
        geometry = new THREE.ConeGeometry(1, 2, 4);
    } else {
        geometry = new THREE.CylinderGeometry(0.7, 0.7, 2, 32);
    }
    
    const material = new THREE.MeshStandardMaterial({
        color: Math.random() * 0xffffff,
        emissive: 0xff0000,
        emissiveIntensity: 0.5,
        roughness: 0.3,
        metalness: 0.7
    });
    
    const obstacle = new THREE.Mesh(geometry, material);
    obstacle.castShadow = true;
    obstacleGroup.add(obstacle);
    
    obstacleGroup.position.set(CONFIG.lanes[lane], 1, -CONFIG.spawnDistance);
    scene.add(obstacleGroup);
    
    return {
        mesh: obstacleGroup,
        lane: lane,
        type: type
    };
}

function createStar(lane) {
    const starGroup = new THREE.Group();
    
    // Star shape
    const starShape = new THREE.Shape();
    const outerRadius = 0.5;
    const innerRadius = 0.2;
    const points = 5;
    
    for (let i = 0; i < points * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (i * Math.PI) / points;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        if (i === 0) {
            starShape.moveTo(x, y);
        } else {
            starShape.lineTo(x, y);
        }
    }
    starShape.closePath();
    
    const extrudeSettings = {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.1,
        bevelSize: 0.1,
        bevelSegments: 3
    };
    
    const geometry = new THREE.ExtrudeGeometry(starShape, extrudeSettings);
    const material = new THREE.MeshStandardMaterial({
        color: 0xffd700,
        emissive: 0xffaa00,
        emissiveIntensity: 0.8,
        metalness: 0.8,
        roughness: 0.2
    });
    
    const star = new THREE.Mesh(geometry, material);
    star.castShadow = true;
    starGroup.add(star);
    
    starGroup.position.set(CONFIG.lanes[lane], 2, -CONFIG.spawnDistance);
    scene.add(starGroup);
    
    return {
        mesh: starGroup,
        lane: lane
    };
}

function createParticle(x, y, z, color) {
    const geometry = new THREE.SphereGeometry(0.1, 8, 8);
    const material = new THREE.MeshBasicMaterial({ color: color });
    const particle = new THREE.Mesh(geometry, material);
    
    particle.position.set(x, y, z);
    scene.add(particle);
    
    return {
        mesh: particle,
        velocity: {
            x: (Math.random() - 0.5) * 0.2,
            y: Math.random() * 0.3,
            z: (Math.random() - 0.5) * 0.2
        },
        life: 1.0
    };
}

// Game Logic
function startGame() {
    gameState = {
        score: 0,
        level: 1,
        isPlaying: true,
        isJumping: false,
        playerLane: 1,
        playerY: 0,
        velocityY: 0,
        obstacles: [],
        stars: [],
        particles: []
    };
    
    updateUI();
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('controls').style.display = 'flex';
    
    gameLoop();
}

function gameOver() {
    gameState.isPlaying = false;
    document.getElementById('final-score').textContent = gameState.score;
    document.getElementById('game-over-screen').classList.remove('hidden');
    document.getElementById('controls').style.display = 'none';
}

function movePlayer(direction) {
    if (!gameState.isPlaying) return;
    
    if (direction === 'left' && gameState.playerLane > 0) {
        gameState.playerLane--;
    } else if (direction === 'right' && gameState.playerLane < 2) {
        gameState.playerLane++;
    }
}

function jump() {
    if (!gameState.isPlaying || gameState.isJumping) return;
    
    gameState.isJumping = true;
    gameState.velocityY = CONFIG.jumpForce;
}

function updatePlayer(delta) {
    // Smooth lane movement
    const targetX = CONFIG.lanes[gameState.playerLane];
    player.position.x += (targetX - player.position.x) * CONFIG.playerSpeed;
    
    // Jump physics
    if (gameState.isJumping) {
        gameState.velocityY -= CONFIG.gravity;
        gameState.playerY += gameState.velocityY;
        
        if (gameState.playerY <= 0) {
            gameState.playerY = 0;
            gameState.velocityY = 0;
            gameState.isJumping = false;
        }
    }
    
    player.position.y = 0.75 + gameState.playerY;
    
    // Rotation animation
    player.rotation.y += delta * 2;
    player.children[0].rotation.x = Math.sin(Date.now() * 0.003) * 0.1;
}

function updateObstacles(delta) {
    // Spawn new obstacles
    if (Math.random() < 0.02 * (1 + gameState.level * 0.1)) {
        const lane = Math.floor(Math.random() * 3);
        gameState.obstacles.push(createObstacle(lane));
    }
    
    // Update existing obstacles
    for (let i = gameState.obstacles.length - 1; i >= 0; i--) {
        const obstacle = gameState.obstacles[i];
        obstacle.mesh.position.z += CONFIG.obstacleSpeed * (1 + gameState.level * 0.1);
        
        // Rotation animation
        if (obstacle.type === 'cube') {
            obstacle.mesh.rotation.y += delta * 2;
        } else if (obstacle.type === 'pyramid') {
            obstacle.mesh.rotation.y += delta * 3;
        }
        
        // Check collision
        if (Math.abs(obstacle.mesh.position.z - player.position.z) < 1 &&
            obstacle.lane === gameState.playerLane &&
            gameState.playerY < 1.5) {
            gameOver();
            return;
        }
        
        // Remove if passed
        if (obstacle.mesh.position.z > 10) {
            scene.remove(obstacle.mesh);
            gameState.obstacles.splice(i, 1);
        }
    }
}

function updateStars(delta) {
    // Spawn new stars
    if (Math.random() < 0.015) {
        const lane = Math.floor(Math.random() * 3);
        gameState.stars.push(createStar(lane));
    }
    
    // Update existing stars
    for (let i = gameState.stars.length - 1; i >= 0; i--) {
        const star = gameState.stars[i];
        star.mesh.position.z += CONFIG.starSpeed * (1 + gameState.level * 0.1);
        
        // Rotation animation
        star.mesh.rotation.z += delta * 3;
        star.mesh.position.y = 2 + Math.sin(Date.now() * 0.003 + i) * 0.3;
        
        // Check collection
        if (Math.abs(star.mesh.position.z - player.position.z) < 1 &&
            star.lane === gameState.playerLane) {
            gameState.score += 10;
            updateUI();
            
            // Create particles
            for (let j = 0; j < 10; j++) {
                gameState.particles.push(createParticle(
                    star.mesh.position.x,
                    star.mesh.position.y,
                    star.mesh.position.z,
                    0xffd700
                ));
            }
            
            scene.remove(star.mesh);
            gameState.stars.splice(i, 1);
            continue;
        }
        
        // Remove if passed
        if (star.mesh.position.z > 10) {
            scene.remove(star.mesh);
            gameState.stars.splice(i, 1);
        }
    }
}

function updateParticles(delta) {
    for (let i = gameState.particles.length - 1; i >= 0; i--) {
        const particle = gameState.particles[i];
        
        particle.mesh.position.x += particle.velocity.x;
        particle.mesh.position.y += particle.velocity.y;
        particle.mesh.position.z += particle.velocity.z;
        
        particle.velocity.y -= 0.01;
        particle.life -= delta * 2;
        
        particle.mesh.material.opacity = particle.life;
        
        if (particle.life <= 0) {
            scene.remove(particle.mesh);
            gameState.particles.splice(i, 1);
        }
    }
}

function updateUI() {
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('level').textContent = gameState.level;
    
    // Level up
    const newLevel = Math.floor(gameState.score / 100) + 1;
    if (newLevel > gameState.level) {
        gameState.level = newLevel;
    }
}

function gameLoop() {
    if (!gameState.isPlaying) return;
    
    const delta = clock.getDelta();
    
    updatePlayer(delta);
    updateObstacles(delta);
    updateStars(delta);
    updateParticles(delta);
    
    renderer.render(scene, camera);
    requestAnimationFrame(gameLoop);
}

// Event Listeners
document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('restart-btn').addEventListener('click', () => {
    document.getElementById('game-over-screen').classList.add('hidden');
    startGame();
});

document.getElementById('left-btn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    movePlayer('left');
});

document.getElementById('right-btn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    movePlayer('right');
});

document.getElementById('jump-btn').addEventListener('touchstart', (e) => {
    e.preventDefault();
    jump();
});

// Keyboard controls for testing
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') movePlayer('left');
    if (e.key === 'ArrowRight') movePlayer('right');
    if (e.key === 'ArrowUp' || e.key === ' ') jump();
});

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Initialize
initThree();
renderer.render(scene, camera);
