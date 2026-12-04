// @label: Search on DuckDuckGo
// @desc: Повторяет текущий поисковой запрос (google, yandex, etc) в DuckDuckGo
// @desc-en: Rerun the current search query (Google, Yandex, etc.) in DuckDuckGo 
// @icon: duckduckgo.svg
// @use: panel, fade

(function() {
    let old = document.getElementById('ddg-warn-box');
    if (old) old.remove();

    const params = new URLSearchParams(window.location.search);
    const key = ['q', 'text', 'p', 'query', 'as_q', 'wd'].find(k => params.get(k));

    if (key) {
        window.location.href = 'https://duckduckgo.com/?q=' + encodeURIComponent(params.get(key));
        return;
    }

    let d = document.createElement('div');
    d.id = 'ddg-warn-box';
    d.style.cssText = PANEL_CSS + 'text-align:left;cursor:pointer;';
    d.append(box('color:#f55;font-weight:bold;margin-bottom:5px;', 'Ошибка'),
        box('white-space:pre-line;', 'Это не страница поиска.\nПараметры не найдены.'));
    document.body.appendChild(d);
    fadeAfter(d, 3000);
})();
