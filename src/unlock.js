// @label: unlock right click
// @desc: Снимает запрет на выделение и правый клик
// @desc-en: Remove restrictions on selection and right-click
// @icon: enable-rightclick.svg
// @use: panel, fade

(function() {
    let old = document.getElementById('unlock-warn-box');
    if (old) old.remove();

    const style = window.getComputedStyle(document.body);
    const blocksFound = style.userSelect === 'none' || style.webkitUserSelect === 'none'
        || document.oncontextmenu !== null || !!document.body.getAttribute('oncontextmenu');

    ['contextmenu', 'selectstart', 'dragstart', 'mousedown', 'copy', 'cut', 'paste'].forEach(name => {
        document['on' + name] = null;
        document.body['on' + name] = null;
        document.addEventListener(name, e => e.stopPropagation(), true);
    });
    const s = document.createElement('style');
    s.textContent = '*{user-select:text!important;-webkit-user-select:text!important;user-drag:auto!important;}';
    document.body.appendChild(s);

    let d = document.createElement('div');
    d.id = 'unlock-warn-box';
    d.style.cssText = PANEL_CSS + 'text-align:left;cursor:pointer;min-width:180px;';
    if (blocksFound) {
        d.append(box('color:#4f9;font-weight:bold;margin-bottom:5px;', '🔓 Успешно'),
            box('white-space:pre-line;', 'Блокировки найдены\nи удалены.'));
    } else {
        d.append(box('color:#aaa;font-weight:bold;margin-bottom:5px;', '🕊️ Чисто'),
            box('', 'Явных блокировок нет.'),
            box('font-size:10px;color:#666;', '(Профилактика проведена)'));
    }
    document.body.appendChild(d);
    fadeAfter(d, 2500);
})();
