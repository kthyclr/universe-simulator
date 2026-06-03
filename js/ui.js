let currentSpawnType = 'planet';

document.querySelectorAll('.spawn-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.spawn-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSpawnType = btn.dataset.type;
    });
});

let isDragging = false;
let startX, startY;

engine.canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY - 70;
});

engine.canvas.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    
    const endX = e.clientX;
    const endY = e.clientY - 70;
    
    const vx = (startX - endX) * 0.05;
    const vy = (startY - endY) * 0.05;

    let body;
    switch(currentSpawnType) {
        case 'planet':
            body = new Body(startX, startY, vx, vy, 100, 6, '#4da6ff', 'planet');
            break;
        case 'star':
            body = new Body(startX, startY, vx, vy, 5000, 15, '#ffcc00', 'star');
            break;
        case 'blackhole':
            body = new Body(startX, startY, vx, vy, 50000, 10, '#000', 'blackhole');
            break;
        case 'dust':
            body = new Body(startX, startY, vx, vy, 10, 2, '#888', 'dust');
            break;
    }
    engine.addBody(body);
});

document.getElementById('gravityRange').addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    Physics.G = val;
    document.getElementById('g-val').innerText = val.toFixed(1);
});

document.getElementById('pauseBtn').addEventListener('click', (e) => {
    engine.paused = !engine.paused;
    e.target.innerText = engine.paused ? "Play" : "Pause";
});

document.getElementById('resetBtn').addEventListener('click', () => {
    engine.bodies = [];
});

document.getElementById('saveUniverse').addEventListener('click', () => {
    const user = localStorage.getItem('user');
    if (!user) {
        alert("Please login to save your universe!");
        return;
    }
    
    const state = engine.bodies.map(b => ({
        x: b.x, y: b.y, vx: b.vx, vy: b.vy, mass: b.mass, 
        radius: b.radius, color: b.color, type: b.type
    }));
    
    localStorage.setItem('savedUniverse', JSON.stringify(state));
    const msg = document.getElementById('saveMsg');
    msg.style.display = 'block';
    setTimeout(() => msg.style.display = 'none', 2000);
});
