// @label: Show passwords
// @desc: Показывает пароли, скрытые звездочками
// @desc-en: Reveal passwords hidden behind asterisks
// @icon: show-password.svg
// @use: panel, outside

(function() {
    let old = document.getElementById('pwd-reveal-box');
    if (old) old.remove();

    const passwords = [...document.querySelectorAll('input[type="password"]')].map(el => el.value).filter(Boolean);

    let d = document.createElement('div');
    d.id = 'pwd-reveal-box';
    d.style.cssText = PANEL_CSS + 'max-width:300px;word-break:break-all;user-select:text;';

    if (!passwords.length) {
        d.textContent = 'Пароли не найдены';
        d.style.color = '#aaa';
        document.body.appendChild(d);
        setTimeout(() => d.remove(), 3000);
        return;
    }

    /* a password is text, not markup */
    d.append(
        box('margin-bottom:8px;color:#888;font-size:11px;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #444;padding-bottom:5px;', 'Найденные пароли'),
        box('white-space:pre-line;', passwords.join('\n')));
    document.body.appendChild(d);
    const t = setTimeout(() => d.remove(), 30000);
    closeOnOutsideClick(d, () => clearTimeout(t));
})();
