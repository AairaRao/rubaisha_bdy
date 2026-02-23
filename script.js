document.addEventListener('DOMContentLoaded', () => {
    // Letter overlay
    const letterBtn = document.getElementById('letterBtn');
    const letterOverlay = document.getElementById('letterOverlay');
    const letterClose = document.getElementById('letterClose');

    letterBtn.addEventListener('click', () => {
        letterOverlay.classList.add('visible');
        letterOverlay.scrollTop = 0;
    });

    letterClose.addEventListener('click', () => {
        letterOverlay.classList.remove('visible');
    });

    letterOverlay.addEventListener('click', (e) => {
        if (e.target === letterOverlay) letterOverlay.classList.remove('visible');
    });

    // Cake overlay + confetti
    const cakeBtn = document.getElementById('cakeBtn');
    const cakeOverlay = document.getElementById('cakeOverlay');
    const cakeClose = document.getElementById('cakeClose');
    const birthdayCake = document.getElementById('birthdayCake');
    const cakeCandles = document.getElementById('cakeCandles');

    const CONFETTI_COLORS = ['#a78bfa', '#c4b5fd', '#e9d5ff', '#8b5cf6', '#7c3aed', '#fbbf24', '#ec4899'];

    class Confetti {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.particles = [];
            this.raf = null;
            this.resize();
            window.addEventListener('resize', () => this.resize());
        }
        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
        launch(duration = 4000) {
            const end = Date.now() + duration;
            const spawn = () => {
                if (Date.now() > end) return;
                for (let i = 0; i < 8; i++) {
                    this.particles.push({
                        x: Math.random() * this.canvas.width,
                        y: -10,
                        size: 5 + Math.random() * 8,
                        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
                        vy: 2 + Math.random() * 6,
                        vx: (Math.random() - 0.5) * 4,
                        rot: Math.random() * 360,
                        rotSpeed: (Math.random() - 0.5) * 10
                    });
                }
                setTimeout(spawn, 80);
            };
            spawn();
            this.animate();
        }
        animate() {
            if (this.raf) return;
            const loop = () => {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.particles = this.particles.filter(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.rot += p.rotSpeed;
                    if (p.y > this.canvas.height + 30) return false;
                    this.ctx.save();
                    this.ctx.translate(p.x, p.y);
                    this.ctx.rotate(p.rot * Math.PI / 180);
                    this.ctx.fillStyle = p.color;
                    this.ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
                    this.ctx.restore();
                    return true;
                });
                this.raf = this.particles.length ? requestAnimationFrame(loop) : null;
            };
            loop();
        }
    }

    const confetti = new Confetti(document.getElementById('cake-confetti'));

    cakeBtn.addEventListener('click', () => {
        cakeOverlay.classList.add('visible');
        confetti.launch(3500);
    });

    cakeClose.addEventListener('click', () => {
        cakeOverlay.classList.remove('visible');
        cakeCandles.querySelectorAll('.cake-candle').forEach(c => c.classList.remove('blown'));
        cakeOverlay.classList.remove('candle-blown');
    });

    cakeOverlay.addEventListener('click', (e) => {
        if (e.target === cakeOverlay) {
            cakeOverlay.classList.remove('visible');
            cakeCandles.querySelectorAll('.cake-candle').forEach(c => c.classList.remove('blown'));
            cakeOverlay.classList.remove('candle-blown');
        }
    });

    birthdayCake.addEventListener('click', () => {
        if (cakeCandles.querySelector('.cake-candle.blown')) return;
        cakeCandles.querySelectorAll('.cake-candle').forEach(c => c.classList.add('blown'));
        cakeOverlay.classList.add('candle-blown');
        confetti.launch(3000);
    });

    // Wish overlay
    const wishBtn = document.getElementById('wishBtn');
    const wishOverlay = document.getElementById('wishOverlay');
    const wishClose = document.getElementById('wishClose');
    const wishBox = document.getElementById('wishBox');

    wishBtn.addEventListener('click', () => {
        wishOverlay.classList.add('visible');
        wishOverlay.classList.remove('letter-open');
    });

    wishClose.addEventListener('click', () => {
        wishOverlay.classList.remove('visible');
        wishOverlay.classList.remove('letter-open');
    });

    wishOverlay.addEventListener('click', (e) => {
        if (e.target === wishOverlay) {
            wishOverlay.classList.remove('visible');
            wishOverlay.classList.remove('letter-open');
        }
    });

    wishBox.addEventListener('click', () => {
        wishOverlay.classList.add('letter-open');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            letterOverlay.classList.remove('visible');
            cakeOverlay.classList.remove('visible');
            wishOverlay.classList.remove('visible');
            wishOverlay.classList.remove('letter-open');
            cakeCandles.querySelectorAll('.cake-candle').forEach(c => c.classList.remove('blown'));
            cakeOverlay.classList.remove('candle-blown');
        }
    });

    // Music - A Diva Birthday (play on load, toggle with button)
    const btn = document.getElementById('musicBtn');
    const audio = new Audio('A Diva Birthday.mp3');
    audio.loop = true;

    function toggleMusic() {
        if (audio.paused) {
            audio.play().catch(() => {});
            btn.classList.add('playing');
        } else {
            audio.pause();
            btn.classList.remove('playing');
        }
    }

    btn.addEventListener('click', toggleMusic);

    // Auto-play when page loads (browsers may block until user interacts)
    audio.play().then(() => {
        btn.classList.add('playing');
    }).catch(() => {
        btn.classList.remove('playing');
    });
});
