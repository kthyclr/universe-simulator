class Universe {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.bodies = [];
        this.paused = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight - 70;
    }

    addBody(body) {
        this.bodies.push(body);
    }

    step() {
        if (this.paused) return;

        for (let i = 0; i < this.bodies.length; i++) {
            for (let j = 0; j < this.bodies.length; j++) {
                if (i !== j) {
                    Physics.calculateGravity(this.bodies[i], this.bodies[j]);
                }
            }
        }

        this.bodies = this.bodies.filter(b => !b.destroyed);
        this.bodies.forEach(b => b.update());
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.bodies.forEach(b => b.draw(this.ctx));
        document.getElementById('obj-count').innerText = this.bodies.length;
    }

    loop() {
        this.step();
        this.render();
        requestAnimationFrame(() => this.loop());
    }
}

const engine = new Universe('universeCanvas');
engine.loop();
