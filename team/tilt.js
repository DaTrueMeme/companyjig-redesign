const MAX_TILT = 6; 

document.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;

        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;

        card.style.setProperty('--ry', `${(px * 2 - 1) * MAX_TILT}deg`);
        card.style.setProperty('--rx', `${-(py * 2 - 1) * MAX_TILT}deg`);

        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
    });

    card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
    });
});
