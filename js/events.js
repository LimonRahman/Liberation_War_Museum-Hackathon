document.addEventListener('DOMContentLoaded', () => {
    const els = document.querySelectorAll('.countdown');
    function tick() {
        els.forEach(el => {
            const start = new Date(el.getAttribute('data-start'));
            const diff = start - new Date();
            if (diff <= 0) {
                el.textContent = 'Live now';
                return;
            }
            const h = Math.floor(diff / 3_600_000);
            const m = Math.floor((diff % 3_600_000) / 60_000);
            const s = Math.floor((diff % 60_000) / 1000);
            el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
        });
    }
    tick();
    setInterval(tick, 1000);
});


