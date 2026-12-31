const viewer = document.querySelector('dialog');
let group = [], index = 0;
function show(i) {
    index = (i + group.length) % group.length;
    const img = group[index].querySelector('img');
    viewer.querySelector('img').src = img.src;
    viewer.querySelector('img').alt = img.alt;
    if (!viewer.open) viewer.showModal();
}
document.querySelectorAll('.art').forEach(art => art.addEventListener('click', () => {
    group = [...art.parentElement.querySelectorAll('.art')];
    show(group.indexOf(art));
}));
viewer.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
    const step = Number(b.dataset.go);
    step ? show(index + step) : viewer.close();
}));
viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
});
let startX = 0;
viewer.addEventListener('touchstart', e => startX = e.touches[0].clientX, { passive: true });
viewer.addEventListener('touchend', e => {
    const moved = e.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 60) show(index + (moved < 0 ? 1 : -1));
});
