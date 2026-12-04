// @label: KPFinder
// @desc: Поиск и просмотр фильмов с Кинопоиска
// @desc-en: Search and browse movies from Kinopoisk
// @icon: kinopoisk-film.svg
// @token: __KP_TOKEN__
// @token-desc: API-ключ для Kinopoisk Api Unofficial
// @token-desc-en: API key for Kinopoisk Api Unofficial
// @token-link: https://kinopoiskapiunofficial.tech/

(function() {
    const pageUrl = location.href;
    /* a new tab from a normal page; from about:newtab and the like, where that is blocked, in this one */
    const openUrl = url => {
        /^(https?|file):/i.test(pageUrl) ? window.open(url, '_blank') : location.href = url;
    };

    /* on a film's page of Kinopoisk there is nothing to search for */
    if (/^https:\/\/www\.kinopoisk\.ru\/(film|series)\//.test(pageUrl)) {
        openUrl(pageUrl.replace('kinopoisk.ru', 'kinokino.vip'));
        return;
    }

    const API_KEY = '__KP_TOKEN__';

    const el = (tag, css, text, parent) => {
        const e = document.createElement(tag);
        if (css) e.style.cssText = css;
        if (text) e.textContent = text;
        if (parent) parent.appendChild(e);
        return e;
    };

    let host = document.getElementById('kp-bm');
    if (host) host.remove();
    host = el('div', 'all:initial;position:fixed;inset:0;z-index:2147483647');
    host.id = 'kp-bm';
    (document.body || document.documentElement).appendChild(host);
    const root = host.attachShadow({ mode: 'open' });

    const overlay = el('div', 'position:absolute;inset:0;background:rgba(0,0,0,.9);display:flex;justify-content:center;align-items:center;font-family:sans-serif', '', root);
    const dialog = el('div', 'background:#1a1a1a;padding:20px;border-radius:10px;width:400px;display:flex;flex-direction:column;gap:10px;color:#fff;box-sizing:border-box;box-shadow:0 10px 30px #000', '', overlay);

    const title = el('div', 'display:flex;align-items:center;gap:10px;margin-bottom:5px', '', dialog);
    el('img', 'width:24px;height:24px', '', title).src = 'data:image/gif;base64,R0lGODlhGAAYAOMLAP////+ZM/+ZAP9mAP/Mmf/MzP/MZv+ZZv/MM/9mM///zBchKxchKxchKxchKxchKyH5BAEKAA8ALAAAAAAYABgAAATfUAQh6az4aosCEl0YGOInUtU0GQXgAoURqOhcU2/uxum96kCAJUMZKAAETwugmBGYm5TBNRu5DiqXjKZaTgZTwDbgUgxpL8WBRXiOloCBamABEihPXYBekdvleTk2A3QTaTNIT2twexKNA0sHhVQCfkx0hXwHVBObADZkAJJ7jxMtSQFLBU4wEph7cnRBepWYdAQFlQJwOrmET4QJAZuoYLwxcohJhKGqBFhVB7g6tQPLToEvbbDW3DABbdptcG3SAAmEYDtJAgnu6QPSeQTwwPD36e9I6Onc/fjpsBCKAAA7';
    el('span', 'font-weight:bold;font-size:16px;color:#f60', 'KPFinder', title);

    const input = el('input', 'padding:10px;border:1px solid #555;background:#111;color:#fff;border-radius:6px;outline:none;font-size:14px;box-sizing:border-box', '', dialog);
    input.placeholder = 'Поиск...';

    const BUTTON_CSS = 'flex:1;padding:10px;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:bold;background:';
    const buttons = el('div', 'display:flex;gap:10px', '', dialog);
    const searchButton = el('button', BUTTON_CSS + '#f60', 'Поиск', buttons);
    const cancelButton = el('button', BUTTON_CSS + '#444', 'Отмена', buttons);

    const results = el('div', 'max-height:300px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;margin-top:10px', '', dialog);
    const message = text => {
        results.textContent = '';
        el('div', 'text-align:center;color:#aaa', text, results);
    };

    let rows = [];
    const close = () => host.remove();
    const openFilm = film => {
        openUrl('https://www.kinokino.vip/' + (film.type === 'TV_SERIES' ? 'series' : 'film') + '/' + film.filmId + '/');
        close();
    };

    setTimeout(() => input.focus(), 50);
    cancelButton.onclick = close;
    overlay.onmousedown = e => { if (e.target == overlay) close(); };

    input.onkeydown = e => {
        if (e.key === 'Enter') searchButton.click();
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowDown' && rows.length) rows[0].focus();
    };

    const showFilms = films => {
        results.textContent = '';
        films.forEach((film, idx) => {
            const row = el('div', 'display:flex;align-items:center;gap:10px;padding:8px;background:#222;border-radius:4px;cursor:pointer;outline:none;border:1px solid transparent;color:#fff;text-align:left', '', results);
            row.tabIndex = 0;
            row.onfocus = () => row.style.borderColor = '#f60';
            row.onblur = () => row.style.borderColor = 'transparent';

            el('img', 'width:30px;height:45px;border-radius:2px;background:#111;flex-shrink:0', '', row).src = film.posterUrlPreview || '';
            const info = el('div', 'font-size:13px;overflow:hidden', '', row);
            el('div', 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis', film.nameRu || film.nameEn || '?', info);
            el('span', 'color:#888', film.year || '', info);

            row.onclick = () => openFilm(film);
            row.onkeydown = e => {
                if (e.key === 'Enter') openFilm(film);
                if (e.key === 'ArrowDown' && rows[idx + 1]) rows[idx + 1].focus();
                if (e.key === 'ArrowUp') idx > 0 ? rows[idx - 1].focus() : input.focus();
                if (e.key === 'Escape') close();
            };
            rows.push(row);
        });
        rows[0].focus();
    };

    /* the API did not answer (no key, the limit, the network): offer the search on Kinopoisk itself */
    const showFallback = query => {
        results.textContent = '';
        const link = el('div', 'display:flex;align-items:center;justify-content:center;padding:15px;background:#f55;border-radius:4px;cursor:pointer;color:#fff;font-weight:bold;outline:none', '⚠️ Искать на Кинопоиске', results);
        link.tabIndex = 0;
        link.onclick = () => {
            openUrl('https://www.kinopoisk.ru/index.php?kp_query=' + encodeURIComponent(query));
            close();
        };
        link.onkeydown = e => {
            if (e.key === 'Enter') link.onclick();
            if (e.key === 'Escape') close();
        };
        link.focus();
    };

    searchButton.onclick = () => {
        const query = input.value.trim();
        if (!query) return;
        message('Ищем...');
        rows = [];

        fetch('https://kinopoiskapiunofficial.tech/api/v2.1/films/search-by-keyword?keyword=' + encodeURIComponent(query), {
            headers: {
                'accept': 'application/json',
                'X-API-KEY': API_KEY
            }
        })
        .then(res => res.json())
        .then(data => data.films && data.films.length ? showFilms(data.films) : message('Не найдено'))
        .catch(() => showFallback(query));
    };
})();
