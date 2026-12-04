// @label: WBack Machine
// @desc: Меню для просмотра страницы в Web Archive
// @desc-en: Menu for viewing the page in the Web Archive
// @icon: wback_machine.svg
// @use: panel, outside, menu

(function() {
    let old = document.getElementById('wb-menu-box');
    if (old) old.remove();

    const url = window.location.href;

    let d = document.createElement('div');
    d.id = 'wb-menu-box';
    d.style.cssText = PANEL_CSS + 'min-width:180px;text-align:center;';
    d.append(
        box('margin-bottom:10px;color:#aaa;font-weight:bold;border-bottom:1px solid #555;padding-bottom:5px;', 'Wayback Machine'),
        menuLink('📅 Календарь', 'https://web.archive.org/web/*/' + url),
        menuLink('⌚ Последняя', 'https://web.archive.org/web/29990101000000/' + url),
        menuLink('💾 Сохранить', 'https://web.archive.org/save/' + url));
    document.body.appendChild(d);
    closeOnOutsideClick(d);
})();
