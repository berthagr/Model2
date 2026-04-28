// Programming Runner Game
class ProgrammingRunner {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = 800;
        this.canvas.height = 400;
        
        // Game state
        this.gameState = 'menu'; // menu, playing, gameOver
        this.goldPoints = 0; // Points from programming languages
        this.greenPoints = 0; // Points from eliminating errors
        this.totalScore = 0;
        this.lives = 3;
        this.level = 1;
        this.gameSpeed = 2;
        this.baseSpeed = 2;
        this.fastSpeedMultiplier = 2.5;
        this.frameCount = 0;
        this.gameTime = 60; // 60 seconds game time
        this.timeLeft = 60;
        this.lastObstacleSpawn = 0;
        
        // Leaderboard
        this.leaderboard = this.loadLeaderboard();
        this.playerName = '';
        this.isNewHighScore = false;
        
        // Player
        this.player = {
            x: 100,
            y: 320,
            width: 40,
            height: 40,
            velocityY: 0,
            jumping: false,
            grounded: true,
            runningFast: false
        };
        
        // Game objects
        this.collectibles = [];
        this.obstacles = [];
        this.particles = [];
        
        // Programming languages
        this.languages = [
            { name: 'JS', color: '#f7df1e', points: 10 },
            { name: 'PY', color: '#3776ab', points: 15 },
            { name: 'JAVA', color: '#ed8b00', points: 20 },
            { name: 'C++', color: '#00599c', points: 25 }
        ];
        
        // Error types - now give green points when eliminated
        this.errorTypes = [
            { name: 'ERROR', points: 5 },
            { name: 'BUG', points: 8 },
            { name: '404', points: 6 },
            { name: 'NULL', points: 7 },
            { name: 'CRASH', points: 10 }
        ];
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.displayLeaderboard();
        this.gameLoop();
    }
    
    loadLeaderboard() {
        const saved = localStorage.getItem('programmingRunnerLeaderboard');
        if (saved) {
            return JSON.parse(saved);
        }
        return [];
    }
    
    saveLeaderboard() {
        localStorage.setItem('programmingRunnerLeaderboard', JSON.stringify(this.leaderboard));
    }
    
    addToLeaderboard(name, goldPoints, greenPoints, totalScore) {
        this.leaderboard.push({
            name: name,
            goldPoints: goldPoints,
            greenPoints: greenPoints,
            totalScore: totalScore,
            date: new Date().toLocaleDateString()
        });
        
        // Sort by total score (descending)
        this.leaderboard.sort((a, b) => b.totalScore - a.totalScore);
        
        // Keep only top 10
        this.leaderboard = this.leaderboard.slice(0, 10);
        
        this.saveLeaderboard();
    }
    
    isHighScore(score) {
        if (this.leaderboard.length < 10) return true;
        return score > this.leaderboard[this.leaderboard.length - 1].totalScore;
    }
    
    setupEventListeners() {
        // Keyboard controls
        const keys = {
            space: false,
            arrowRight: false
        };

        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                keys.space = true;
                this.jump();
            }
            if (e.code === 'ArrowRight') {
                e.preventDefault();
                keys.arrowRight = true;
                this.player.runningFast = true;
            }
        });

        document.addEventListener('keyup', (e) => {
            if (e.code === 'Space') {
                keys.space = false;
            }
            if (e.code === 'ArrowRight') {
                keys.arrowRight = false;
                this.player.runningFast = false;
            }
        });
        
        // Menu buttons
        document.getElementById('startButton').addEventListener('click', () => {
            this.startGame();
        });
        
        document.getElementById('instructionsButton').addEventListener('click', () => {
            this.showInstructions();
        });
        
        document.getElementById('restartButton').addEventListener('click', () => {
            this.startGame();
        });
        
        document.getElementById('menuButton').addEventListener('click', () => {
            this.showMenu();
        });
        
        document.getElementById('backButton').addEventListener('click', () => {
            this.showMenu();
        });
        
        document.getElementById('leaderboardButton').addEventListener('click', () => {
            this.showLeaderboard();
        });
        
        document.getElementById('backFromLeaderboard').addEventListener('click', () => {
            this.showMenu();
        });
        
        document.getElementById('submitScore').addEventListener('click', () => {
            this.submitScore();
        });
        
        document.getElementById('skipScore').addEventListener('click', () => {
            this.showMenu();
        });
        
        // Enter key support for name input
        document.getElementById('playerNameInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitScore();
            }
        });
    }
    
    startGame() {
        this.gameState = 'playing';
        this.goldPoints = 0;
        this.greenPoints = 0;
        this.totalScore = 0;
        this.lives = 3;
        this.level = 1;
        this.gameSpeed = 2;
        this.baseSpeed = 2;
        this.frameCount = 0;
        this.timeLeft = 60;
        this.lastObstacleSpawn = 0;
        
        // Reset player
        this.player.y = 320;
        this.player.velocityY = 0;
        this.player.jumping = false;
        this.player.grounded = true;
        this.player.runningFast = false;
        
        // Clear arrays
        this.collectibles = [];
        this.obstacles = [];
        this.particles = [];
        
        // Hide menu
        document.getElementById('gameMenu').style.display = 'none';
        document.getElementById('gameOver').style.display = 'none';
        document.getElementById('instructions').style.display = 'none';
    }
    
    showMenu() {
        this.gameState = 'menu';
        document.getElementById('gameMenu').style.display = 'block';
        document.getElementById('gameOver').style.display = 'none';
        document.getElementById('instructions').style.display = 'none';
        document.getElementById('leaderboard').style.display = 'none';
        this.displayLeaderboard();
    }
    
    showInstructions() {
        document.getElementById('gameMenu').style.display = 'none';
        document.getElementById('instructions').style.display = 'block';
        document.getElementById('leaderboard').style.display = 'none';
    }
    
    showLeaderboard() {
        document.getElementById('gameMenu').style.display = 'none';
        document.getElementById('instructions').style.display = 'none';
        document.getElementById('leaderboard').style.display = 'block';
        this.displayLeaderboard();
    }
    
    displayLeaderboard() {
        const leaderboardList = document.getElementById('leaderboardList');
        if (!leaderboardList) return;
        
        if (this.leaderboard.length === 0) {
            leaderboardList.innerHTML = '<li style="text-align: center; color: #888;">No hay puntuaciones aún</li>';
            return;
        }
        
        leaderboardList.innerHTML = this.leaderboard.map((entry, index) => `
            <li style="display: flex; justify-content: space-between; align-items: center; padding: 8px; border-bottom: 1px solid #eee;">
                <div>
                    <span style="font-weight: bold; color: ${index < 3 ? '#f39c12' : '#2c3e50'};">
                        ${index + 1}. ${entry.name}
                    </span>
                    <div style="font-size: 0.9em; color: #666;">${entry.date}</div>
                </div>
                <div style="text-align: right;">
                    <div style="color: #f39c12;">🥇 ${entry.goldPoints}</div>
                    <div style="color: #27ae60;">💚 ${entry.greenPoints}</div>
                    <div style="font-weight: bold; color: #2c3e50;">Total: ${entry.totalScore}</div>
                </div>
            </li>
        `).join('');
    }
    
    submitScore() {
        const nameInput = document.getElementById('playerNameInput');
        const name = nameInput.value.trim();
        
        if (name === '') {
            alert('Por favor, ingresa tu nombre');
            return;
        }
        
        if (name.length > 15) {
            alert('El nombre debe tener máximo 15 caracteres');
            return;
        }
        
        this.addToLeaderboard(name, this.goldPoints, this.greenPoints, this.totalScore);
        this.showMenu();
    }
    
    gameOver() {
        this.gameState = 'gameOver';
        this.isNewHighScore = this.isHighScore(this.totalScore);
        
        document.getElementById('finalScore').innerHTML = `
            <div style="color: #f39c12; font-weight: bold;">Puntos Dorados: ${this.goldPoints}</div>
            <div style="color: #27ae60; font-weight: bold;">Puntos Verdes: ${this.greenPoints}</div>
            <div style="color: #2c3e50; font-weight: bold; font-size: 1.2em;">Total: ${this.totalScore}</div>
            ${this.isNewHighScore ? '<div style="color: #e74c3c; font-weight: bold; font-size: 1.1em; margin-top: 10px;">🏆 ¡NUEVO RÉCORD!</div>' : ''}
        `;
        
        if (this.isNewHighScore) {
            document.getElementById('nameInput').style.display = 'block';
            document.getElementById('playerNameInput').value = '';
            document.getElementById('playerNameInput').focus();
        } else {
            document.getElementById('nameInput').style.display = 'none';
        }
        
        document.getElementById('gameOver').style.display = 'block';
    }
    
    jump() {
        if (this.gameState !== 'playing') return;
        
        if (this.player.grounded) {
            this.player.velocityY = -12;
            this.player.jumping = true;
            this.player.grounded = false;
        }
    }
    
    updatePlayer() {
        // Gravity
        this.player.velocityY += 0.6;
        this.player.y += this.player.velocityY;
        
        // Ground collision
        const groundY = 320;
        if (this.player.y >= groundY) {
            this.player.y = groundY;
            this.player.velocityY = 0;
            this.player.jumping = false;
            this.player.grounded = true;
        }
    }
    
    spawnCollectible() {
        if (Math.random() < 0.01) {
            const language = this.languages[Math.floor(Math.random() * this.languages.length)];
            this.collectibles.push({
                x: this.canvas.width,
                y: Math.random() < 0.5 ? 320 : 250, // Ground or floating
                width: 30,
                height: 30,
                language: language,
                collected: false
            });
        }
    }
    
    spawnObstacle() {
        // Space obstacles more apart - minimum 180 frames between obstacles (3 seconds at 60fps)
        if (this.frameCount - this.lastObstacleSpawn > 180 && Math.random() < 0.008) {
            const errorType = this.errorTypes[Math.floor(Math.random() * this.errorTypes.length)];
            this.obstacles.push({
                x: this.canvas.width,
                y: 320,
                width: 40,
                height: 40,
                errorData: errorType
            });
            this.lastObstacleSpawn = this.frameCount;
        }
    }
    
    updateCollectibles() {
        // Update game speed based on player running state
        const currentSpeed = this.player.runningFast ? 
            this.baseSpeed * this.fastSpeedMultiplier : this.baseSpeed;
        
        for (let i = this.collectibles.length - 1; i >= 0; i--) {
            const collectible = this.collectibles[i];
            collectible.x -= currentSpeed;
            
            // Check collision with player
            if (this.checkCollision(this.player, collectible) && !collectible.collected) {
                collectible.collected = true;
                this.goldPoints += collectible.language.points;
                this.totalScore = this.goldPoints + this.greenPoints;
                this.createParticles(collectible.x, collectible.y, collectible.language.color);
                this.collectibles.splice(i, 1);
            }
            
            // Remove if off screen
            else if (collectible.x < -collectible.width) {
                this.collectibles.splice(i, 1);
            }
        }
    }
    
    updateObstacles() {
        // Update game speed based on player running state
        const currentSpeed = this.player.runningFast ? 
            this.baseSpeed * this.fastSpeedMultiplier : this.baseSpeed;
            
        for (let i = this.obstacles.length - 1; i >= 0; i--) {
            const obstacle = this.obstacles[i];
            obstacle.x -= currentSpeed;
            
            // Check if player is jumping over the obstacle (eliminating it)
            if (this.checkCollision(this.player, obstacle)) {
                if (this.player.jumping && this.player.velocityY < 0) {
                    // Player is jumping over the error - eliminate it and gain green points
                    this.greenPoints += obstacle.errorData.points;
                    this.totalScore = this.goldPoints + this.greenPoints;
                    this.createParticles(obstacle.x, obstacle.y, '#27ae60'); // Green particles
                    this.obstacles.splice(i, 1);
                } else if (this.player.grounded) {
                    // Player hit the error while on ground - lose a life
                    this.lives--;
                    this.createParticles(obstacle.x, obstacle.y, '#e74c3c'); // Red particles
                    this.obstacles.splice(i, 1);
                    
                    if (this.lives <= 0) {
                        this.gameOver();
                    }
                }
            }
            
            // Remove if off screen
            else if (obstacle.x < -obstacle.width) {
                this.obstacles.splice(i, 1);
            }
        }
    }
    
    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    createParticles(x, y, color) {
        for (let i = 0; i < 8; i++) {
            this.particles.push({
                x: x,
                y: y,
                velocityX: (Math.random() - 0.5) * 10,
                velocityY: (Math.random() - 0.5) * 10,
                life: 20,
                maxLife: 20,
                color: color
            });
        }
    }
    
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            particle.x += particle.velocityX;
            particle.y += particle.velocityY;
            particle.life--;
            
            if (particle.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }
    
    updateGame() {
        if (this.gameState !== 'playing') return;
        
        this.frameCount++;
        
        // Update timer (assuming 60fps)
        if (this.frameCount % 60 === 0) {
            this.timeLeft--;
            if (this.timeLeft <= 0) {
                this.gameOver();
                return;
            }
        }
        
        // Increase difficulty over time
        if (this.frameCount % 1200 === 0) { // Every 20 seconds at 60fps
            this.level++;
            this.baseSpeed += 0.5;
        }
        
        // Update current game speed based on player state
        this.gameSpeed = this.player.runningFast ? 
            this.baseSpeed * this.fastSpeedMultiplier : this.baseSpeed;
        
        this.updatePlayer();
        this.spawnCollectible();
        this.spawnObstacle();
        this.updateCollectibles();
        this.updateObstacles();
        this.updateParticles();
        
        // Update UI
        document.getElementById('score').innerHTML = `
            <span style="color: #f39c12;">🥇 ${this.goldPoints}</span> | 
            <span style="color: #27ae60;">💚 ${this.greenPoints}</span> | 
            <span style="color: #2c3e50;">Total: ${this.totalScore}</span>
        `;
        document.getElementById('lives').textContent = this.lives;
        document.getElementById('level').textContent = `${Math.floor(this.timeLeft / 60)}:${String(this.timeLeft % 60).padStart(2, '0')}`;
    }
    
    drawBackground() {
        // Sky gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.7, '#98FB98');
        gradient.addColorStop(1, '#8FBC8F');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Ground
        this.ctx.fillStyle = '#654321';
        this.ctx.fillRect(0, 360, this.canvas.width, 40);
        
        // Moving ground pattern
        this.ctx.strokeStyle = '#8B4513';
        this.ctx.lineWidth = 2;
        const currentSpeed = this.player.runningFast ? 
            this.baseSpeed * this.fastSpeedMultiplier : this.baseSpeed;
        for (let i = 0; i < this.canvas.width + 50; i += 50) {
            const x = (i - (this.frameCount * currentSpeed) % 50);
            this.ctx.beginPath();
            this.ctx.moveTo(x, 360);
            this.ctx.lineTo(x + 25, 400);
            this.ctx.stroke();
        }
    }
    
    drawPlayer() {
        this.ctx.save();
        
        // Player body
        this.ctx.fillStyle = '#2ecc71';
        this.ctx.fillRect(this.player.x, this.player.y, this.player.width, this.player.height);
        
        // Player face
        this.ctx.fillStyle = '#f1c40f';
        this.ctx.fillRect(this.player.x + 5, this.player.y + 5, 30, 25);
        
        // Eyes
        this.ctx.fillStyle = '#2c3e50';
        this.ctx.fillRect(this.player.x + 10, this.player.y + 10, 5, 5);
        this.ctx.fillRect(this.player.x + 20, this.player.y + 10, 5, 5);
        
        // Simple running animation
        const animationSpeed = this.player.runningFast ? 10 : 20;
        if (this.frameCount % animationSpeed < animationSpeed/2) {
            // Left leg forward
            this.ctx.fillStyle = '#34495e';
            this.ctx.fillRect(this.player.x + 5, this.player.y + 35, 8, 10);
            this.ctx.fillRect(this.player.x + 27, this.player.y + 40, 8, 5);
        } else {
            // Right leg forward
            this.ctx.fillStyle = '#34495e';
            this.ctx.fillRect(this.player.x + 27, this.player.y + 35, 8, 10);
            this.ctx.fillRect(this.player.x + 5, this.player.y + 40, 8, 5);
        }
        
        // Speed indicator when running fast
        if (this.player.runningFast) {
            this.ctx.fillStyle = '#e74c3c';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.fillText('⚡ RÁPIDO', this.player.x - 10, this.player.y - 10);
        }
        
        this.ctx.restore();
    }
    
    drawCollectibles() {
        this.collectibles.forEach(collectible => {
            // Floating animation
            const floatY = collectible.y + Math.sin(this.frameCount * 0.1) * 3;
            
            // Background circle
            this.ctx.fillStyle = collectible.language.color;
            this.ctx.beginPath();
            this.ctx.arc(collectible.x + 15, floatY + 15, 18, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Border
            this.ctx.strokeStyle = '#2c3e50';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            
            // Text
            this.ctx.fillStyle = '#2c3e50';
            this.ctx.font = 'bold 10px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(collectible.language.name, collectible.x + 15, floatY + 20);
        });
    }
    
    drawObstacles() {
        this.obstacles.forEach(obstacle => {
            // Error box
            this.ctx.fillStyle = '#e74c3c';
            this.ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            
            // Border
            this.ctx.strokeStyle = '#c0392b';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            
            // Error text
            this.ctx.fillStyle = '#ffffff';
            this.ctx.font = 'bold 8px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(obstacle.errorData.name, obstacle.x + 20, obstacle.y + 25);
        });
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            const alpha = particle.life / particle.maxLife;
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = particle.color;
            this.ctx.fillRect(particle.x, particle.y, 3, 3);
        });
        this.ctx.globalAlpha = 1;
    }
    
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        if (this.gameState === 'playing') {
            this.drawBackground();
            this.drawPlayer();
            this.drawCollectibles();
            this.drawObstacles();
            this.drawParticles();
        } else {
            // Draw a static background when not playing
            this.drawBackground();
            
            // Game title screen
            if (this.gameState === 'menu') {
                this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                
                this.ctx.fillStyle = '#ffffff';
                this.ctx.font = 'bold 48px Arial';
                this.ctx.textAlign = 'center';
                this.ctx.fillText('Programming Runner', this.canvas.width / 2, this.canvas.height / 2);
            }
        }
    }
    
    gameLoop() {
        this.updateGame();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new ProgrammingRunner();
});