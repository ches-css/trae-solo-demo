class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.ctx.imageSmoothingEnabled = false;
        
        this.state = 'start';
        this.mechs = [];
        this.particles = [];
        this.damageNumbers = [];
        this.inputManager = new InputManager();
        this.p1AttackPressed = false;
        this.p2AttackPressed = false;
        this.winner = null;
        
        this.initUI();
        this.gameLoop = this.gameLoop.bind(this);
    }

    initUI() {
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
    }

    startGame() {
        this.state = 'battle';
        this.mechs = [
            new Mech(80, 320, 1),
            new Mech(640 - 80 - 64, 320, 2)
        ];
        this.particles = [];
        this.damageNumbers = [];
        this.p1AttackPressed = false;
        this.p2AttackPressed = false;
        this.winner = null;
        
        document.getElementById('start-screen').classList.remove('active');
        document.getElementById('end-screen').classList.remove('active');
        document.getElementById('mobile-controls').style.display = window.innerWidth <= 768 ? 'flex' : 'none';
        
        this.gameLoop();
    }

    restartGame() {
        this.startGame();
    }

    endGame(winner) {
        this.state = 'end';
        this.winner = winner;
        document.getElementById('winner-text').textContent = `玩家 ${winner} 获胜！`;
        document.getElementById('end-screen').classList.add('active');
        document.getElementById('mobile-controls').style.display = 'none';
    }

    update() {
        const p1Controls = this.inputManager.getPlayer1Controls();
        const p2Controls = this.inputManager.getPlayer2Controls();
        const p1 = this.mechs[0];
        const p2 = this.mechs[1];

        if (p1Controls.left) p1.move(-1);
        else if (p1Controls.right) p1.move(1);
        else if (p1.state === 'move') p1.state = 'idle';

        if (p1Controls.attack && !this.p1AttackPressed) {
            if (p1.attack()) {
                this.createAttackEffect(p1);
            }
        }
        this.p1AttackPressed = p1Controls.attack;

        p1.defend(p1Controls.defend);

        if (p2Controls.left) p2.move(-1);
        else if (p2Controls.right) p2.move(1);
        else if (p2.state === 'move') p2.state = 'idle';

        if (p2Controls.attack && !this.p2AttackPressed) {
            if (p2.attack()) {
                this.createAttackEffect(p2);
            }
        }
        this.p2AttackPressed = p2Controls.attack;

        p2.defend(p2Controls.defend);

        this.checkAttack(p1, p2);
        this.checkAttack(p2, p1);

        p1.update();
        p2.update();

        this.updateParticles();
        this.updateDamageNumbers();

        if (p1.health <= 0) {
            this.endGame(2);
        } else if (p2.health <= 0) {
            this.endGame(1);
        }
    }

    checkAttack(attacker, defender) {
        const attackBox = attacker.getAttackHitbox();
        if (attackBox) {
            const defenderBox = defender.getHitbox();
            if (this.checkRectCollision(attackBox, defenderBox)) {
                const damage = 15 + Math.floor(Math.random() * 10);
                const actualDamage = defender.takeDamage(damage);
                this.createHitEffect(defender);
                this.createDamageNumber(defender.x + defender.width / 2, defender.y, actualDamage);
            }
        }
    }

    checkRectCollision(a, b) {
        return a.x < b.x + b.width &&
               a.x + a.width > b.x &&
               a.y < b.y + b.height &&
               a.y + a.height > b.y;
    }

    createAttackEffect(mech) {
        const x = mech.direction === 1 ? mech.x + mech.width : mech.x;
        const y = mech.y + 40;
        for (let i = 0; i < 5; i++) {
            this.particles.push({
                x: x + (mech.direction * i * 8),
                y: y + (Math.random() - 0.5) * 20,
                vx: mech.direction * (2 + Math.random() * 3),
                vy: (Math.random() - 0.5) * 2,
                life: 15,
                maxLife: 15,
                color: mech.colors.accent,
                size: 4 + Math.random() * 4
            });
        }
    }

    createHitEffect(mech) {
        const x = mech.x + mech.width / 2;
        const y = mech.y + 40;
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 * i) / 8;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * (2 + Math.random() * 2),
                vy: Math.sin(angle) * (2 + Math.random() * 2),
                life: 20,
                maxLife: 20,
                color: '#ff6b6b',
                size: 3 + Math.random() * 3
            });
        }
    }

    createDamageNumber(x, y, damage) {
        this.damageNumbers.push({
            x: x,
            y: y,
            damage: damage,
            life: 40,
            maxLife: 40
        });
    }

    updateParticles() {
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life--;
            return p.life > 0;
        });
    }

    updateDamageNumbers() {
        this.damageNumbers = this.damageNumbers.filter(d => {
            d.y -= 1;
            d.life--;
            return d.life > 0;
        });
    }

    render() {
        this.ctx.fillStyle = '#0a192f';
        this.ctx.fillRect(0, 0, 640, 480);

        this.renderBackground();
        this.mechs.forEach(m => m.render(this.ctx));
        this.renderParticles();
        this.renderDamageNumbers();
    }

    renderBackground() {
        for (let x = 0; x < 640; x += 16) {
            for (let y = 200; y < 400; y += 16) {
                if (Math.random() > 0.7) {
                    this.ctx.fillStyle = '#1a365d';
                    this.ctx.fillRect(x, y, 8, 8);
                }
            }
        }

        this.ctx.fillStyle = '#1e3a5f';
        this.ctx.fillRect(0, 400, 640, 80);
        this.ctx.fillStyle = '#2d4a6f';
        this.ctx.fillRect(0, 400, 640, 8);

        for (let x = 0; x < 640; x += 32) {
            this.ctx.fillStyle = '#2d4a6f';
            this.ctx.fillRect(x, 416, 16, 4);
            this.ctx.fillRect(x + 8, 432, 16, 4);
            this.ctx.fillRect(x, 448, 16, 4);
        }

        this.ctx.fillStyle = '#64ffda';
        this.ctx.fillRect(0, 398, 640, 4);
    }

    renderParticles() {
        this.particles.forEach(p => {
            const alpha = p.life / p.maxLife;
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
        });
        this.ctx.globalAlpha = 1;
    }

    renderDamageNumbers() {
        this.damageNumbers.forEach(d => {
            const alpha = d.life / d.maxLife;
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = '#ff6b6b';
            this.ctx.font = 'bold 20px "Courier New", monospace';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(`-${d.damage}`, Math.floor(d.x), Math.floor(d.y));
        });
        this.ctx.globalAlpha = 1;
    }

    gameLoop() {
        if (this.state === 'battle') {
            this.update();
            this.render();
            requestAnimationFrame(this.gameLoop);
        } else if (this.state === 'end') {
            this.render();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
});
