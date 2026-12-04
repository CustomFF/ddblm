// @label: Search logins/passwords
// @desc: Ищет логины для сайта на BugMeNot и Google
// @desc-en: Find logins for the site on BugMeNot and Google
// @icon: bugmenot.svg
// @use: panel, outside, menu

(function() {
    let old = document.getElementById('bmn-menu-box');
    if (old) old.remove();

    const host = window.location.hostname.replace(/^www\./, '');

    let d = document.createElement('div');
    d.id = 'bmn-menu-box';
    d.style.cssText = PANEL_CSS + 'min-width:180px;text-align:center;';
    d.append(
        box('margin-bottom:5px;color:#aaa;font-weight:bold;', 'Поиск паролей'),
        box('margin-bottom:10px;color:#666;font-size:10px;border-bottom:1px solid #444;padding-bottom:5px;', host),
        menuLink('🐞 BugMeNot', 'https://bugmenot.com/view/' + encodeURIComponent(host)),
        menuLink('🔍 Google', 'https://www.google.com/search?q=site:' + encodeURIComponent(host) + '+login+password'));
    document.body.appendChild(d);
    closeOnOutsideClick(d);
})();
