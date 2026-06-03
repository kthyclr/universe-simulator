const renderNavbar = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    return `
        <div class="logo">UNIVERSE.SIM</div>
        <ul class="nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="simulator.html">Simulator</a></li>
            <li><a href="about.html">About</a></li>
            ${user ? '<li><a href="profile.html">Profile</a></li>' : '<li><a href="#" onclick="mockLogin()">Login</a></li>'}
        </ul>
    `;
};

const mockLogin = () => {
    const name = prompt("Enter Commander Name:");
    if (name) {
        localStorage.setItem('user', JSON.stringify({ name: name, joined: new Date().toLocaleDateString() }));
        window.location.reload();
    }
};

const logout = () => {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
};
