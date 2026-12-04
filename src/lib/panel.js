/* The dark box in the top left corner of the page that the bookmarklets show.
   PANEL_CSS is its style, to be continued; box() makes a line of it.
   Elements, not innerHTML: pages with Trusted Types (LinkedIn, Google) strip or reject HTML strings. */
const PANEL_CSS = 'position:fixed;top:15px;left:15px;z-index:2147483647;background:rgba(30,30,30,0.95);color:#fff;padding:15px;border-radius:6px;font-family:monospace;font-size:13px;box-shadow:0 4px 15px rgba(0,0,0,0.5);border:1px solid #444;';
const box = (css, text) => {
    const e = document.createElement('div');
    e.style.cssText = css;
    e.textContent = text;
    return e;
};
