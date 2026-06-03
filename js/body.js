class Body {
    constructor(x, y, vx, vy, mass, radius, color, type) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.mass = mass;
        this.radius = radius;
        this.color = color;
        this.type = type;
        this.destroyed = false;
        this.trail = [];
    }

    draw(ctx) {
        if (this.type !== 'dust') {
            ctx.beginPath();
            ctx.strokeStyle = this.color;
            ctx.globalAlpha = 0.2;
            ctx.lineWidth = 1;
            ctx.moveTo(this.trail[0]?.x, this.trail[0]?.y);
            this.trail.forEach(p => ctx.lineTo(p.x, p.y));
            ctx.stroke();
            ctx.globalAlpha = 1.0;
        }

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        
        if (this.type === 'blackhole') {
            ctx.shadowBlur = 15;
            ctx.shadowColor = "white";
            ctx.strokeStyle = "white";
            ctx.lineWidth = 2;
            ctx.stroke();
        } else {
            ctx.shadowBlur = this.type === 'star' ? 20 : 0;
            ctx.shadowColor = this.color;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.type !== 'dust') {
            this.trail.push({x: this.x, y: this.y});
            if (this.trail.length > 50) this.trail.shift();
        }
    }
}
