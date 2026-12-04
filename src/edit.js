// @label: Edit mode
// @desc: Включает designMode для редактирования текста на странице
// @desc-en: Enable designMode to edit text on the page
// @icon: edit_mode.svg
// @use: panel, fade

(function() {
    let notif = document.getElementById('edit-mode-box');
    if (notif) notif.remove();
    let indicator = document.getElementById('edit-mode-indicator');
    const isEditing = document.designMode === 'on';

    const showNotif = (title, color, text, borderColor) => {
        let d = document.createElement('div');
        d.id = 'edit-mode-box';
        d.style.cssText = PANEL_CSS + `border-color:${borderColor};text-align:left;cursor:pointer;min-width:160px;`;
        d.append(box(`color:${color};font-weight:bold;margin-bottom:5px;`, title), box('white-space:pre-line;', text));
        document.body.appendChild(d);
        fadeAfter(d, 2000);
    };

    if (isEditing) {
        document.designMode = 'off';
        if (indicator) indicator.remove();
        showNotif('🔒 Edit Mode: OFF', '#f55', 'Редактирование\nзавершено.', '#444');
    } else {
        document.designMode = 'on';
        indicator = document.createElement('div');
        indicator.id = 'edit-mode-indicator';
        indicator.append(box('', '● EDIT MODE'), box('font-size:9px;font-weight:normal;opacity:0.8;margin-top:2px;', '(Жми закладку для выхода)'));
        indicator.style.cssText = 'position:fixed;top:10px;right:10px;z-index:2147483647;background:#d00;color:#fff;padding:6px 10px;border-radius:4px;font-family:sans-serif;font-size:11px;font-weight:bold;box-shadow:0 2px 5px rgba(0,0,0,0.3);letter-spacing:0.5px;cursor:help;transition:opacity 0.3s;text-align:right;';
        indicator.onmouseenter = () => indicator.style.opacity = '0';
        indicator.onmouseleave = () => indicator.style.opacity = '1';
        document.body.appendChild(indicator);
        showNotif('✏️ Edit Mode: ON', '#4f9', 'Теперь можно менять\nтекст на странице.', '#4f9');
    }
})();