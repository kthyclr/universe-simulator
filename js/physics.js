const Physics = {
    G: 1.0,

    calculateGravity(body1, body2) {
        if (body1.destroyed || body2.destroyed) return;

        const dx = body2.x - body1.x;
        const dy = body2.y - body1.y;
        const distanceSq = dx * dx + dy * dy;
        const distance = Math.sqrt(distanceSq);

        if (distance < body1.radius + body2.radius) {
            this.resolveCollision(body1, body2);
            return;
        }

        const force = (this.G * body1.mass * body2.mass) / (distanceSq + 100);
        const ax = (force * dx) / distance / body1.mass;
        const ay = (force * dy) / distance / body1.mass;

        body1.vx += ax;
        body1.vy += ay;
    },

    resolveCollision(b1, b2) {
        const bigger = b1.mass >= b2.mass ? b1 : b2;
        const smaller = b1.mass < b2.mass ? b1 : b2;

        const totalMass = b1.mass + b2.mass;
        bigger.vx = (b1.mass * b1.vx + b2.mass * b2.vx) / totalMass;
        bigger.vy = (b1.mass * b1.vy + b2.mass * b2.vy) / totalMass;
        
        bigger.mass += smaller.mass * 0.5;
        bigger.radius += smaller.radius * 0.2;
        
        smaller.destroyed = true;
    }
};
