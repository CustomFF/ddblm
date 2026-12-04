// @label: Send to Telegram
// @desc: Отправляет ссылку или выделенный текст в Telegram
// @desc-en: Send the current page link or selected text to Telegram
// @icon: tlg_share.svg

(function() {
    const sel = window.getSelection().toString();
    /* Telegram posts the url, a line break, then the text. For a selection the "url" is ``` and
       the text ends with ```, so that the selection arrives as a code block */
    const fence = '```';
    const tgUrl = 'https://t.me/share/url?url=' + (sel
        ? fence + '&text=' + encodeURIComponent(sel + '\n') + fence
        : encodeURIComponent(window.location.href));

    const win = window.open('', '_blank');
    if (!win) return;
    win.opener = null;
    win.location.href = tgUrl;
    /* the tab only hands the link over to the Telegram app */
    setTimeout(() => {
        try {
            win.close();
        } catch (e) {}
    }, 5000);
})();
