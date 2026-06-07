class Mech {
    constructor(x, y, playerId) {
        this.x = x;
        this.y = y;
        this.width = 64;
        this.height = 80;
        this.playerId = playerId;
        this.health = 100;
        this.maxHealth = 100;
        this.speed = 3;
        this.isAttacking = false;
        this.isDefending = false;
        this.attackCooldown = 0;
        this.attackDuration = 0;
        this.direction = playerId === 1 ? 1 : -1;
        this.animationFrame = 0;
        this.animationTimer = 0;
        this.state = 'idle';
        this.hitTimer = 0;
        this.colors = playerId === 1 
            ? { main: '#ff6b6b', dark: '#c92a2a', light: '#ffa8a8', accent: '#ffa94d' }
            : { main: '#60a5fa', dark: '#1e40af', light: '#93c5fd', accent: '#64ffda' };
    }

    move(direction) {
        if (this.state !== 'hit') {
            this.direction = direction;
            this.x += this.speed * direction;
            if (this.x < 20) this.x = 20;
            if (this.x > 640 - this.width - 20) this.x = 640 - this.width - 20;
            if (!this.isAttacking && !this.isDefending) {
                this.state = 'move';
            }
        }
    }

    attack() {
        if (this.attackCooldown <= 0 && !this.isDefending && this.state !== 'hit') {
            this.isAttacking = true;
            this.attackDuration = 20;
            this.attackCooldown = 40;
            this.state = 'attack';
            return true;
        }
        return false;
    }

    defend(isDefending) {
        if (this.state !== 'hit' && !this.isAttacking) {
            this.isDefending = isDefending;
            if (isDefending) {
                this.state = 'defend';
            }
        }
    }

    takeDamage(amount) {
        if (this.isDefending) {
            amount = Math.floor(amount * 0.3);
        }
        this.health -= amount;
        if (this.health < 0) this.health = 0;
        this.state = 'hit';
        this.hitTimer = 15;
        return amount;
    }

    update() {
        if (this.attackCooldown > 0) this.attackCooldown--;
        if (this.attackDuration > 0) {
            this.attackDuration--;
            if (this.attackDuration <= 0) {
                this.isAttacking = false;
                if (this.state === 'attack') this.state = 'idle';
            }
        }
        if (this.hitTimer > 0) {
            this.hitTimer--;
            if (this.hitTimer <= 0) {
                this.state = 'idle';
            }
        }

        if (!this.isAttacking && !this.isDefending && this.state !== 'hit' && this.state !== 'move') {
            this.state = 'idle';
        }

        this.animationTimer++;
        if (this.animationTimer >= 8) {
            this.animationTimer = 0;
            this.animationFrame = (this.animationFrame + 1) % 4;
        }
    }

    getAttackHitbox() {
        if (!this.isAttacking || this.attackDuration > 10) return null;
        return {
            x: this.direction === 1 ? this.x + this.width : this.x - 40,
            y: this.y + 20,
            width: 40,
            height: 40
        };
    }

    getHitbox() {
        return {
            x: this.x + 10,
            y: this.y + 10,
            width: this.width - 20,
            height: this.height - 20
        };
    }

    render(ctx) {
        ctx.save();
        ctx.translate(this.x + this.width / 2, this.y);
        if (this.direction === -1) {
            ctx.scale(-1, 1);
        }
        ctx.translate(-this.width / 2, 0);

        if (this.hitTimer > 0 && Math.floor(this.hitTimer / 3) % 2 === 0) {
            ctx.globalAlpha = 0.5;
        }

        this.drawPixelMech(ctx);
        ctx.restore();
        this.renderHealthBar(ctx);
    }

    drawPixelMech(ctx) {
        const c = this.colors;
        const bounce = this.state === 'move' ? Math.sin(this.animationFrame * Math.PI / 2) * 3 : 0;
        const legOffset = this.state === 'move' ? Math.sin(this.animationFrame * Math.PI) * 4 : 0;

        ctx.fillStyle = c.dark;
        ctx.fillRect(8, 55 + bounce, 16, 25);
        ctx.fillRect(40, 55 + bounce, 16, 25);
        ctx.fillStyle = c.main;
        ctx.fillRect(10, 57 + bounce + legOffset, 12, 21);
        ctx.fillRect(42, 57 + bounce - legOffset, 12, 21);
        ctx.fillStyle = c.light;
        ctx.fillRect(12, 70 + bounce + legOffset, 8, 4);
        ctx.fillRect(44, 70 + bounce - legOffset, 8, 4);

        ctx.fillStyle = c.dark;
        ctx.fillRect(12, 25 + bounce, 40, 32);
        ctx.fillStyle = c.main;
        ctx.fillRect(14, 27 + bounce, 36, 28);
        ctx.fillStyle = c.light;
        ctx.fillRect(16, 30 + bounce, 10, 8);
        ctx.fillStyle = c.accent;
        ctx.fillRect(30, 32 + bounce, 16, 4);
        ctx.fillRect(30, 40 + bounce, 16, 4);

        ctx.fillStyle = c.dark;
        ctx.fillRect(18, 8 + bounce, 28, 20);
        ctx.fillStyle = c.main;
        ctx.fillRect(20, 10 + bounce, 24, 16);
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(34, 14 + bounce, 8, 6);
        ctx.fillStyle = c.accent;
        ctx.fillRect(22, 16 + bounce, 8, 4);

        ctx.fillStyle = c.dark;
        ctx.fillRect(38, 2 + bounce, 4, 10);
        ctx.fillStyle = c.accent;
        ctx.fillRect(37, 0 + bounce, 6, 6);

        if (this.isAttacking) {
            ctx.fillStyle = c.dark;
            ctx.fillRect(48, 30 + bounce, 24, 12);
            ctx.fillStyle = c.main;
            ctx.fillRect(50, 32 + bounce, 20, 8);
            ctx.fillStyle = '#ff0000';
            ctx.fillRect(68, 34 + bounce, 8, 4);
            ctx.fillStyle = c.accent;
            ctx.fillRect(72, 30 + bounce, 12, 12);
        } else if (this.isDefending) {
            ctx.fillStyle = '#888888';
            ctx.fillRect(-4, 28 + bounce, 8, 24);
            ctx.fillStyle = '#aaaaaa';
            ctx.fillRect(-2, 30 + bounce, 4, 20);
            ctx.fillStyle = c.accent;
            ctx.fillRect(-1, 35 + bounce, 2, 10);
            ctx.fillStyle = c.dark;
            ctx.fillRect(50, 32 + bounce, 12, 12);
            ctx.fillStyle = c.main;
            ctx.fillRect(52, 34 + bounce, 8, 8);
        } else {
            const armSwing = this.state === 'move' ? Math.sin(this.animationFrame * Math.PI / 2) * 4 : 0;
            ctx.fillStyle = c.dark;
            ctx.fillRect(4, 30 + bounce + armSwing, 12, 20);
            ctx.fillStyle = c.main;
            ctx.fillRect(6, 32 + bounce + armSwing, 8, 16);
            ctx.fillStyle = c.dark;
            ctx.fillRect(48, 30 + bounce - armSwing, 12, 20);
            ctx.fillStyle = c.main;
            ctx.fillRect(50, 32 + bounce - armSwing, 8, 16);
        }
    }

    renderHealthBar(ctx) {
        const barWidth = 80;
        const barHeight = 8;
        const x = this.playerId === 1 ? 30 : 640 - 30 - barWidth;
        const y = 20;
        const healthPercent = this.health / this.maxHealth;

        ctx.fillStyle = '#333333';
        ctx.fillRect(x - 2, y - 2, barWidth + 4, barHeight + 4);
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(x, y, barWidth, barHeight);
        
        const healthColor = healthPercent > 0.5 ? '#4ade80' : healthPercent > 0.25 ? '#ffa94d' : '#ff6b6b';
        ctx.fillStyle = healthColor;
        ctx.fillRect(x, y, barWidth * healthPercent, barHeight);
        
        ctx.strokeStyle = this.playerId === 1 ? '#ff6b6b' : '#60a5fa';
        ctx.lineWidth = 2;
        ctx.strokeRect(x - 2, y - 2, barWidth + 4, barHeight + 4);

        ctx.fillStyle = '#ffffff';
        ctx.font = '12px "Courier New", monospace';
        ctx.textAlign = this.playerId === 1 ? 'left' : 'right';
        ctx.fillText(`P${this.playerId}`, this.playerId === 1 ? x : x + barWidth, y - 5);
    }
}
