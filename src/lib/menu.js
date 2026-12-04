/* A button of a menu box: a link that opens in a new tab. */
const menuLink = (text, href) => {
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.textContent = text;
    a.style.cssText = 'display:block;width:100%;margin-bottom:8px;padding:8px 0;background:#444;color:#fff;text-decoration:none;border-radius:4px;transition:0.2s;border:1px solid #555;';
    return a;
};
