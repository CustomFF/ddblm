/* Fade the box out and remove it: after `ms`, or at once on a click on it. */
const fadeAfter = (d, ms) => {
    const remove = () => {
        d.style.transition = 'opacity 0.5s';
        d.style.opacity = '0';
        setTimeout(() => d.remove(), 500);
    };
    setTimeout(remove, ms);
    d.onclick = remove;
};
