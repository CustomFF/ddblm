/* Remove the box on a click outside it, then call onClose. */
const closeOnOutsideClick = (d, onClose) => setTimeout(() => {
    document.addEventListener('click', function h(e) {
        if (d.contains(e.target)) return;
        d.remove();
        document.removeEventListener('click', h);
        if (onClose) onClose();
    });
}, 200);
