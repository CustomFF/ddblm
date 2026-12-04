// @label: unDisable element
// @desc: Принудительно включает неактивные элементы на странице
// @desc-en: Force-enable disabled elements on the page
// @icon: selectunlock.svg

(function() {
    const KEY = '__FINAL_DIS_TOGGLE';

    /* the second press switches the mode off */
    if (window[KEY]) {
        document.removeEventListener('click', window[KEY].onClick, true);
        document.body.style.cursor = window[KEY].cursor;
        delete window[KEY];
        return;
    }

    /* the disabled element is the clicked one, one of its 4 nearest ancestors, or a sibling */
    const findDisabled = el => {
        for (let cur = el, i = 0; i < 5 && cur && cur !== document.body; i++, cur = cur.parentElement) {
            if (cur.hasAttribute('disabled')) return cur;
        }
        return el.parentElement && [...el.parentElement.children].find(c => c.hasAttribute('disabled'));
    };

    const onClick = e => {
        e.preventDefault();
        e.stopPropagation();
        const target = findDisabled(e.target);
        if (!target) return;
        target.removeAttribute('disabled');
        target.style.outline = '4px solid #FF4500';
        setTimeout(() => {
            target.style.outline = 'none';
        }, 400);
    };

    window[KEY] = { onClick, cursor: document.body.style.cursor };
    document.body.style.cursor = 'crosshair';
    document.addEventListener('click', onClick, true);
})();
