const rocket = document.getElementById('rocket');
const moon = document.getElementById('moon');

let isPressing = false;
let trailInterval;

// --- РАКЕТАНЫН КУЙРУГУ ҮЧҮН КОД ---
rocket.addEventListener('mousedown', startTrail);
window.addEventListener('mouseup', stopTrail);
rocket.addEventListener('touchstart', (e) => { e.preventDefault(); startTrail(); });
window.addEventListener('touchend', stopTrail);

function startTrail() {
    isPressing = true;
    clearInterval(trailInterval);
    trailInterval = setInterval(() => {
        if (!isPressing) return;
        const rect = rocket.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        createTrailDot(x, y);
    }, 10); 
}

function stopTrail() {
    isPressing = false;
    clearInterval(trailInterval);
}

function createTrailDot(x, y) {
    const dot = document.createElement('div');
    dot.classList.add('trail-dot');
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    document.body.appendChild(dot);
    dot.addEventListener('animationend', () => { dot.remove(); });
}


// --- АЙДАН НУР ЧАЧЫРАТУУ КОДУ ---
moon.addEventListener('click', (e) => {
    // Айдын борборун аныктайбыз
    const rect = moon.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const rayCount = 24; // Канча даана нур чачырайт

    for (let i = 0; i < rayCount; i++) {
        // Ар бир нур үчүн тегерек боюнча бурч эсептейбиз (0дөн 360 градуска чейин)
        const angle = (i / rayCount) * 360;
        createRay(x, y, angle);
    }
});

function createRay(x, y, angle) {
    const ray = document.createElement('div');
    ray.classList.add('moon-ray');
    
    // Нурду Айдын так ортосуна коебуз
    ray.style.left = `${x - 2}px`; /* Калыңдыгынын жарымы (4px / 2) */
    ray.style.top = `${y - 15}px`; /* Узундугунун жарымы (30px / 2) */

    // CSS'теги анимацияга кайсы бурчту көздөй атылышы керек экенин айтабыз
    ray.style.setProperty('--angle', `${angle}deg`);

    document.body.appendChild(ray);

    // Анимация бүткөндө өчүрөбүз
    ray.addEventListener('animationend', () => {
        ray.remove();
    });
}