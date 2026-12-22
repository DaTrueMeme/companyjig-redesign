const MAX_TILT = 6;

document.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;

        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const x = px * 2 - 1;
        const y = py * 2 - 1;

        card.style.setProperty('--ry', `${x * MAX_TILT}deg`);
        card.style.setProperty('--rx', `${-y * MAX_TILT}deg`);

        card.style.setProperty('--px', x);
        card.style.setProperty('--py', y);

        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
    });

    card.addEventListener('pointerleave', () => {
        ['--rx', '--ry', '--px', '--py'].forEach(p => card.style.removeProperty(p));
    });
});