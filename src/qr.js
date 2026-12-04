// @label: QR
// @desc: Генерирует QR-код для текущей страницы
// @desc-en: Generate a QR code for the current page
// @icon: QRcode.svg
// @use: panel, outside

(async function() {
    let old = document.getElementById('qr-shortener-box');
    if (old) old.remove();

    let d = document.createElement('div');
    d.id = 'qr-shortener-box';
    d.style.cssText = PANEL_CSS + 'text-align:center;cursor:pointer;min-width:160px;';
    const show = (...lines) => d.replaceChildren(...lines);
    show(box('color:#aaa', 'Checking...'));
    document.body.appendChild(d);
    closeOnOutsideClick(d);

    /* the page forbids the image (CSP) or the shortener failed: the QR of the full address in a bare window */
    const runFallback = () => {
        d.style.borderColor = '#f55';
        show(box('color:#f55;margin-bottom:5px', '⚠️ CSP Block'), box('font-size:10px;color:#aaa', 'Opening Window...'));

        setTimeout(() => {
            const qrUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&margin=10&data=' + encodeURIComponent(window.location.href);
            const params = 'width=300,height=300,toolbar=no,location=no,directories=no,status=no,menubar=no,scrollbars=no,resizable=no,copyhistory=no'
                + ',left=' + (screen.width / 2 - 150) + ',top=' + (screen.height / 2 - 150);
            window.open(qrUrl, 'qr_fallback', params);
            d.remove();
        }, 1000);
    };

    /* the QR of the short link; a click on the box copies the link */
    const render = shortUrl => {
        const placeholder = box('width:150px;height:150px;line-height:150px;background:#444;border-radius:4px;margin:0 auto;color:#888;font-size:10px;', 'QR...');
        show(box('margin-bottom:10px;font-size:11px;color:#aaa;', 'Copy URL'), placeholder);

        d.onclick = () => {
            navigator.clipboard.writeText(shortUrl).then(() => {
                show(box('padding:40px 10px;color:#4f9;white-space:pre-line;', 'Copied!\n🚀'));
                setTimeout(() => d.remove(), 800);
            });
        };

        const img = new Image();
        img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(shortUrl)}&bgcolor=ffffff`;
        img.style.cssText = 'display:block;margin:0 auto;border-radius:4px;width:150px;height:150px;';
        img.onerror = runFallback;
        img.onload = () => placeholder.replaceWith(img);
    };

    try {
        const pageUrl = window.location.href;
        /* the short link is remembered for this tab only: the storage is the page's own, and sessionStorage empties itself */
        const cacheKey = 'bk_shrt_' + pageUrl;
        let shortUrl = sessionStorage.getItem(cacheKey);

        if (!shortUrl) {
            show(box('color:#aaa', 'Shortening...'));
            /* is.gd sends no CORS headers, so it is asked through the allorigins proxy */
            const isgd = 'https://is.gd/create.php?format=simple&url=' + encodeURIComponent(pageUrl);
            const r = await fetch('https://api.allorigins.win/raw?url=' + encodeURIComponent(isgd));
            if (!r.ok) throw new Error('ProxyErr');
            shortUrl = await r.text();
            if (!shortUrl.startsWith('http')) throw new Error('IsgdErr');
            sessionStorage.setItem(cacheKey, shortUrl);
        }
        render(shortUrl);
    } catch (e) {
        runFallback();
    }
})();
