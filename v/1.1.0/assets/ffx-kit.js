(function () {
    var ICONS = {
        'chevron-left': '<path d="M15 6l-6 6 6 6"/>',
        'chevron-right': '<path d="M9 6l6 6-6 6"/>',
        edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
        code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
        download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
        copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
        more: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
        pause: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
        archive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>',
        restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
        link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
        calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
        folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
        flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
        issue: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/>',
        task: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
        file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
        users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
        eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
        lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
        plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0zM12 17v5"/>',
        play: '<path d="M7 4l13 8-13 8z"/>',
        check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
        trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
        card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 14h2"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
        tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
        text: '<path d="M4 6h16M4 12h16M4 18h10"/>',
        globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
        plus: '<path d="M12 5v14M5 12h14"/>',
        minus: '<path d="M5 12h14"/>',
        list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
        grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'
    };
    ICONS.undo = '<path d="M4 9h10a6 6 0 0 1 0 12h-3M4 9l4-4M4 9l4 4"/>';
    ICONS.redo = '<path d="M20 9H10a6 6 0 0 0 0 12h3M20 9l-4-4M20 9l-4 4"/>';
    ICONS.external = '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>';
    ICONS.down = '<path d="M6 9l6 6 6-6"/>';
    ICONS.close = '<path d="M6 6l12 12M18 6L6 18"/>';
    ICONS.bell = '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>';
    ICONS.home = '<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>';
    ICONS.gear = '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>';
    ICONS.send = '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>';
    ICONS.sun = '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>';
    ICONS.fit = '<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/>';
    ICONS.tablet = '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>';
    ICONS.phone = '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>';
    ICONS.moon = '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>';
    ICONS.menu = '<path d="M4 7h16M4 12h16M4 17h16"/>';

    var SCALE = { none: '0px', sm: 'var(--ffx-r-sm)', md: 'var(--ffx-r-md)', lg: 'var(--ffx-r-lg)', full: '999px' };
    var R_OPT = [['none', '없음'], ['sm', '작게'], ['md', '기본'], ['lg', '크게'], ['full', '둥글게']];
    var FILL = {
        primary: ['기본 색 채움', 'primary', 'primary-fg', 'primary'], point: ['포인트 채움', 'point', 'point-fg', 'point'],
        soft: ['포인트 옅게', 'point-soft', 'point-text', 'point-line'], muted: ['회색', 'muted', 'heading', 'muted'], card: ['흰 카드', 'card', 'heading', 'line']
    };
    var TONE = { primary: '검정', point: '포인트', good: '초록', plan: '파랑' };
    function v(n) { return 'var(--ffx-' + n + ')'; }
    function num(k, label, def, min, max, step, unit, o) { return Object.assign({ k: k, label: label, type: 'num', def: def, min: min, max: max, step: step || 1, unit: unit == null ? 'px' : unit }, o || {}); }
    function rad(k, label, def) { return { k: k, label: label, type: 'sel', def: def, opts: R_OPT, css: SCALE, radius: true }; }
    function sel(k, label, def, opts, o) { return Object.assign({ k: k, label: label, type: 'sel', def: def, opts: opts }, o || {}); }
    function fill(k, label, def, keys) { return { k: k, label: label, type: 'fill', def: def, opts: keys.map(function (x) { return [x, FILL[x][0]]; }) }; }
    function tone(k, label, def, keys) { return { k: k, label: label, type: 'tone', def: def, opts: (keys || ['primary', 'point', 'good', 'plan']).map(function (x) { return [x, TONE[x]]; }) }; }
    function sw(k, label, def, on, off) { return { k: k, label: label, type: 'sw', def: def, on: on, off: off }; }

    var COLORS = [
        ['신호', [['point', '포인트', '#ff4400', '#ff4400', '지금 봐야 할 것에만']]],
        ['글자', [['heading', '제목', '#1b1b1b', '#ebebeb', '제목·강한 글자'], ['base', '본문', '#353535', '#d6d6d6', '읽는 글'], ['secondary', '보조', '#757575', '#a3a3a3', '설명·라벨'], ['mute', '흐림', '#999999', '#8f8f8f', '자리 표시·장식']]],
        ['바탕', [['page', '페이지', '#efefef', '#0b0b0b', '화면 전체'], ['card', '카드', '#ffffff', '#1b1b1b', '카드·패널'], ['muted', '옅은 바탕', '#f6f6f6', '#242424', '호버·트랙']]],
        ['선', [['line', '기본 선', '#e2e2e2', '#353535', '카드 테두리'], ['line-soft', '옅은 선', '#eeeeee', '#2b2b2b', '카드 안 구분'], ['line-control', '입력 선', '#ababab', '#4d4d4d', '버튼·입력 테두리']]],
        ['주 행동', [['primary', '주 버튼', '#111111', '#f2f2f2', '가장 중요한 행동'], ['primary-fg', '주 버튼 글자', '#ffffff', '#111111', '주 버튼 위 글자']]],
        ['상태', [['good', '완료', '#1f9d55', '#4cc485', '끝났어요·정상'], ['plan', '진행', '#3d7ce4', '#6d9ef0', '하는 중·예정'], ['caution', '주의', '#c26a00', '#e7a84a', '기다림·확인 필요'], ['warn', '위험', '#e02020', '#ff6b6b', '오류·삭제']]]
    ];
    var FLAT = [];
    COLORS.forEach(function (g) { g[1].forEach(function (c) { FLAT.push(c); }); });
    var FONTS = {
        wanted: ['Wanted Sans', "'Wanted Sans', Tossface, sans-serif", 'https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@1.0.3/packages/wanted-sans/fonts/webfonts/static/split/WantedSans.min.css'],
        pretendard: ['Pretendard', "'Pretendard', Tossface, sans-serif", 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css'],
        suit: ['SUIT', "'SUIT', Tossface, sans-serif", 'https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/static/woff2/SUIT.css'],
        plex: ['IBM Plex Sans KR', "'IBM Plex Sans KR', Tossface, sans-serif", 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&display=swap'],
        noto: ['Noto Sans KR', "'Noto Sans KR', Tossface, sans-serif", 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap'],
        gowun: ['고운돋움', "'Gowun Dodum', Tossface, sans-serif", 'https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap'],
        serif: ['본명조', "'Noto Serif KR', Tossface, serif", 'https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700;900&display=swap'],
        galmuri: ['갈무리 11', "'Galmuri11', Tossface, sans-serif", 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css']
    };
    var NOON = 'https://cdn.jsdelivr.net/gh/projectnoonnu/';
    var DISPLAY = {
        hs: ['HS굴토끼', "'HsGultokki', var(--ffx-font-body)", '', [['HsGultokki', 400, NOON + 'noonfonts_2210-2@1.0/HSGooltokki.woff2', 'woff2']]], same: ['본문과 같게', 'var(--ffx-font-body)'],
        gmarket: ['G마켓 산스', "'GmarketSans', var(--ffx-font-body)", '', [['GmarketSans', 500, NOON + 'noonfonts_2001@1.1/GmarketSansMedium.woff', 'woff'], ['GmarketSans', 700, NOON + 'noonfonts_2001@1.1/GmarketSansBold.woff', 'woff']]],
        suite: ['SUITE', "'SUITE', var(--ffx-font-body)", 'https://cdn.jsdelivr.net/gh/sun-typeface/SUITE@2/fonts/static/woff2/SUITE.css'],
        blackhan: ['검은고딕', "'Black Han Sans', var(--ffx-font-body)", 'https://fonts.googleapis.com/css2?family=Black+Han+Sans&display=swap'],
        dohyeon: ['도현체', "'Do Hyeon', var(--ffx-font-body)", 'https://fonts.googleapis.com/css2?family=Do+Hyeon&display=swap'],
        jua: ['주아체', "'Jua', var(--ffx-font-body)", 'https://fonts.googleapis.com/css2?family=Jua&display=swap'],
        gaegu: ['개구체', "'Gaegu', var(--ffx-font-body)", 'https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&display=swap'],
        serif: ['본명조', "'Noto Serif KR', var(--ffx-font-body)", 'https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;600;700;900&display=swap'],
        myeongjo: ['나눔명조', "'Nanum Myeongjo', var(--ffx-font-body)", 'https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap'],
        batang: ['고운바탕', "'Gowun Batang', var(--ffx-font-body)", 'https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap'],
        galmuri: ['갈무리 14', "'Galmuri14', var(--ffx-font-body)", 'https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css']
    };
    var EMOJI = { toss: ['토스페이스', 'Tossface'], ffixelface: ['ffixelface', 'ffixelface'], system: ['기기 기본 이모지', "'Apple Color Emoji', 'Segoe UI Emoji'"] };
    var TEX = { none: ['없음', 'none'], window: ['창문', 'conic-gradient(from 270deg at 5px 5px, color-mix(in srgb, var(--ffx-point) 5%, transparent) 90deg, transparent 0)'], dot: ['점', 'radial-gradient(color-mix(in srgb, var(--ffx-heading) 16%, transparent) 1.2px, transparent 1.2px)'], grid: ['모눈', 'linear-gradient(color-mix(in srgb, var(--ffx-heading) 8%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--ffx-heading) 8%, transparent) 1px, transparent 1px)'], line: ['줄', 'repeating-linear-gradient(135deg, color-mix(in srgb, var(--ffx-heading) 6%, transparent) 0 2px, transparent 2px 10px)'] };
    var BTNLOOK = { flat: ['평평하게', '0 0 0 0 transparent'], raise: ['살짝 떠 있게', 'var(--ffx-sh-raise)'], push: ['도톰하게', '0 3px 0 color-mix(in srgb, var(--ffx-heading) 45%, var(--ffx-card))'], hard: ['또렷한 그림자', '3px 3px 0 var(--ffx-heading)'] };
    var CARDLOOK = { plain: ['기본', 'var(--ffx-card-shadow)'], push: ['도톰하게', '0 4px 0 var(--ffx-line)'], hard: ['또렷한 그림자', '5px 5px 0 var(--ffx-heading)'] };
    var EASE = { soft: ['부드럽게', 'cubic-bezier(.2,.8,.2,1)'], snap: ['톡 튀게', 'cubic-bezier(.3,1.4,.5,1)'], even: ['고르게', 'ease-in-out'] };
    function cssOf(map) { var o = {}; Object.keys(map).forEach(function (k) { o[k] = map[k][1]; }); return o; }
    function optOf(map) { return Object.keys(map).map(function (k) { return [k, map[k][0]]; }); }

    function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function ic(name) { return ICONS[name] ? '<svg class="ffx-ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>' : ''; }
    function em(e, style) { return '<span class="ffx-emoji" aria-hidden="true"' + (style ? ' style="' + style + '"' : '') + '>' + e + '</span>'; }
    function btn(label, cls, icon, attr) { return '<button type="button" class="ffx-btn' + (cls ? ' ' + cls.split(' ').map(function (c) { return /^is-/.test(c) ? c : 'ffx-btn--' + c; }).join(' ') : '') + '"' + (attr ? ' ' + attr : '') + '>' + (icon ? ic(icon) : '') + label + '</button>'; }
    function badge(label, t) { return '<span class="ffx-badge' + (t ? ' ffx-badge--' + t : '') + '">' + label + '</span>'; }
    function iconbtn(icon, label, cls) { return '<button type="button" class="ffx-iconbtn' + (cls ? ' ' + cls : '') + '" aria-label="' + label + '" data-tip="' + label + '">' + ic(icon) + '</button>'; }
    function field(label, ctl, hint, err) { return '<label class="ffx-field' + (err ? ' is-error' : '') + '"><span class="ffx-field__label">' + label + '</span>' + ctl + (hint ? '<span class="ffx-field__hint">' + hint + '</span>' : '') + '</label>'; }
    function input(val, ph, cls, attr) { return '<input class="ffx-input' + (cls ? ' ' + cls : '') + '" type="text" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '"' + (attr ? ' ' + attr : '') + '>'; }
    function select(opts) { return '<span class="ffx-select"><select class="ffx-input">' + opts.map(function (o) { return '<option>' + o + '</option>'; }).join('') + '</select>' + ic('down') + '</span>'; }
    function toggle(label, on, dis) { return '<label class="ffx-toggle"><input type="checkbox"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + (label ? '' : ' aria-label="켜기"') + '><i></i>' + label + '</label>'; }
    var uid = 0;
    function check(label, on, dis) { return '<label class="ffx-check"><input type="checkbox"' + (on ? ' checked' : '') + (dis ? ' disabled' : '') + '><i></i>' + label + '</label>'; }
    function radios(list, on) { var n = 'ffxr' + (++uid); return list.map(function (l, i) { return '<label class="ffx-check ffx-check--radio"><input type="radio" name="' + n + '"' + (i === on ? ' checked' : '') + '><i></i>' + l + '</label>'; }).join(''); }
    function seg(list, on, label) { return '<div class="ffx-seg" role="tablist" aria-label="' + (label || '보기') + '">' + list.map(function (l, i) { return '<button type="button" role="tab" aria-selected="' + (i === on) + '"' + (i === on ? ' class="is-on"' : '') + '>' + l + '</button>'; }).join('') + '</div>'; }
    function chips(list, on) { return '<div class="ffx-chips">' + list.map(function (l, i) { var s = on.indexOf(i) >= 0; return '<button type="button" class="ffx-chip' + (s ? ' is-on' : '') + '" aria-pressed="' + s + '">' + l + '</button>'; }).join('') + '</div>'; }
    var MAN = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="var(--ffx-point-soft)"/><circle cx="24" cy="19" r="8" fill="var(--ffx-point)"/><path d="M7 48c1-11 8-17 17-17s16 6 17 17z" fill="var(--ffx-point)"/></svg>';
    function face(code, size) { return BR ? MAN : window.SFBanjang ? SFBanjang.svg(code, { size: size || 36 }) : ''; }
    function avatar(inner, cls) { return '<span class="ffx-avatar' + (cls ? ' ffx-avatar--' + cls : '') + '">' + inner + '</span>'; }
    function item(emo, t, d, side, cls) { return '<li class="ffx-item' + (cls ? ' ' + cls : '') + '"><span class="ffx-item__tile">' + em(emo) + '</span><span class="ffx-item__txt"><b>' + t + '</b><small>' + d + '</small></span>' + (side ? '<span class="ffx-item__side">' + side + '</span>' : '') + '</li>'; }
    function notice(t, emo, title, text, act) { return '<div class="ffx-notice' + (t ? ' ffx-notice--' + t : '') + '" role="status">' + em(emo) + '<div class="ffx-notice__txt"><b>' + title + '</b><p>' + text + '</p></div>' + (act || '') + '</div>'; }
    function toast(emo, text, act) { return '<div class="ffx-toast" role="status">' + em(emo) + '<span>' + text + '</span>' + (act ? '<button type="button">' + act + '</button>' : '') + '</div>'; }
    function modal(emo, t, d, foot) { return '<div class="ffx-modal" role="dialog" aria-label="' + t + '">' + em(emo) + '<h3>' + t + '</h3><p>' + d + '</p><div class="ffx-modal__foot">' + foot + '</div></div>'; }
    function card(title, body, side, foot) { return '<section class="ffx-card"><div class="ffx-card__head"><h3 class="ffx-card__title">' + title + '</h3>' + (side || '') + '</div><div class="ffx-card__body">' + body + '</div>' + (foot ? '<div class="ffx-card__foot">' + foot + '</div>' : '') + '</section>'; }
    function stat(emo, label, val, sub) { return '<div class="ffx-stat"><span>' + em(emo) + label + '</span><strong>' + val + '</strong><small>' + sub + '</small></div>'; }
    function bar(p) { return '<div class="ffx-bar" role="progressbar" aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100" style="--p:' + p + '%"><i></i></div>'; }
    function nav(list) { return '<nav class="ffx-nav" aria-label="메뉴">' + list.map(function (n) { return typeof n === 'string' ? '<div class="ffx-nav__group">' + n + '</div>' : '<button type="button" class="ffx-nav__item' + (n[3] ? ' is-on" aria-current="page' : '') + '">' + em(n[0]) + n[1] + (n[2] ? '<span class="ffx-count">' + n[2] + '</span>' : '') + '</button>'; }).join('') + '</nav>'; }
    function pages(n, on) { var o = ''; for (var i = 1; i <= n; i++) o += '<button type="button"' + (i === on ? ' class="is-on" aria-current="page"' : '') + '>' + i + '</button>'; return '<nav class="ffx-pages" aria-label="쪽 이동">' + o + '</nav>'; }
    function acc(list) { return '<div class="ffx-acc">' + list.map(function (a, i) { return '<details' + (i ? '' : ' open') + '><summary>' + a[0] + ic('down') + '</summary><div>' + a[1] + '</div></details>'; }).join('') + '</div>'; }
    function menu(hover) { return '<div class="ffx-menu" role="menu"><button type="button" role="menuitem"' + (hover ? ' class="is-hover"' : '') + '>' + ic('edit') + '이름 바꾸기<kbd>E</kbd></button><button type="button" role="menuitem">' + ic('copy') + '복제하기<kbd>⌘D</kbd></button><button type="button" role="menuitem">' + ic('link') + '링크 복사</button><hr><button type="button" role="menuitem" class="is-danger">' + ic('trash') + '삭제하기</button></div>'; }
    function empty(emo, t, d, b) { return '<div class="ffx-empty">' + em(emo) + '<b>' + t + '</b><p>' + d + '</p>' + (b || '') + '</div>'; }
    function table() { return '<div class="ffx-tablewrap"><table class="ffx-table"><thead><tr><th>작업</th><th>상태</th><th>담당</th><th class="is-num">금액</th></tr></thead><tbody>' + [['메인 화면 손보기', badge('완료', 'good'), '홈반장', '480,000'], ['상품 상세 다듬기', badge('진행 중', 'plan'), '디자인 반장', '720,000'], ['주문서 오류 고치기', badge('확인 필요', 'caution'), '개발 반장', '150,000']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td class="is-num">' + r[3] + '</td></tr>'; }).join('') + '</tbody></table></div>'; }
    function box(w, html) { return '<div style="width:min(' + w + 'px,100%)">' + html + '</div>'; }
    function line(html, gap) { return '<div class="fxd-line"' + (gap ? ' style="gap:' + gap + 'px"' : '') + '>' + html + '</div>'; }

    var GROUPS = [['start', '시작하기'], ['base', '기초'], ['action', '누르기'], ['input', '입력'], ['show', '보여 주기'], ['tell', '알리기'], ['move', '이동'], ['pattern', '화면 패턴'], ['brand', '브랜드']];
    var P = [];
    function part(id, group, emoji, name, en, desc, o) { P.push(Object.assign({ id: id, group: group, emoji: emoji, name: name, en: en, desc: desc, controls: [], dos: [], donts: [], a11y: [] }, o || {})); }

    part('intro', 'start', '🏠', '소개', 'Introduction', '홈반장이 만든 모든 화면의 기준이에요. 색 하나, 간격 하나까지 같은 자리에서 정하고 함께 써요.', { kind: 'intro' });
    part('principles', 'start', '🧭', '디자인 원칙', 'Principles', '무엇을 고를지 고민될 때 이 원칙부터 읽어요.', { kind: 'principles',
        list: ['무채색이 먼저, 포인트는 신호만|화면은 회색으로 만들고, 포인트 색은 지금 봐야 할 것에만 써요. 한 화면에 세 곳을 넘기지 않아요.', '가장 중요한 행동은 하나|검정 버튼은 한 화면에 하나예요. 나머지는 한 단계씩 낮춰서 손이 갈 곳을 분명하게 해요.', '같은 역할은 같은 모양|어디에 있든 같은 일을 하는 부품은 크기, 색, 글자가 같아요.', '촘촘하지만 숨 쉬게|4의 배수로 간격을 정해요. 정보는 많이 담되 묶음 사이는 확실히 띄워요.', '말은 사람처럼|해요체로 짧게 써요. 무슨 일이 일어났고, 이제 뭘 하면 되는지 알려 줘요.', '움직임은 이유가 있을 때|상태가 이어진다는 걸 보여 줄 때만 움직여요. 움직임 줄이기를 켠 사람에겐 멈춰요.'] });
    part('use', 'start', '📦', '가져다 쓰기', 'Getting started', 'CSS 한 줄이면 같은 모양을 바로 쓸 수 있어요.', { kind: 'use' });
    part('changelog', 'start', '🕘', '바뀐 내용', 'Changelog', '버전마다 무엇이 달라졌는지 모았어요.', { kind: 'changelog' });

    part('color', 'base', '🎨', '색', 'Color', '거의 모든 면은 무채색이에요. 색은 뜻이 있을 때만 쓰고, 밝은 화면과 어두운 화면 값을 짝으로 정해요.', { kind: 'color', controls: [num('soft.l', '옅은 바탕 농도 · 밝게', 9, 3, 24, 1, '%'), num('soft.d', '옅은 바탕 농도 · 어둡게', 17, 6, 34, 1, '%')],
        dos: ['색 이름이 아니라 역할 이름(제목, 선, 완료)으로 골라요.', '상태는 색과 글자를 함께 써서 색을 구분하기 어려워도 알 수 있게 해요.'], donts: ['포인트 색으로 넓은 면을 칠하지 않아요.', '상태 색을 꾸미기 용도로 쓰지 않아요.'] });
    part('type', 'base', '🔤', '글자', 'Typography', '여덟 단계 크기와 세 가지 굵기로 모든 위계를 만들어요. 사이 값은 만들지 않아요.', { kind: 'type', controls: [
        sel('font.body', '본문 글꼴', 'wanted', optOf(FONTS), { css: cssOf(FONTS), group: '글꼴', drop: true }), sel('font.display', '브랜드 글꼴', 'hs', optOf(DISPLAY), { css: cssOf(DISPLAY), group: '글꼴', drop: true }), num('w.display', '브랜드 글꼴 굵기', 400, 400, 900, 100, '', { group: '글꼴' }),
        num('t.display', '디스플레이', 24, 18, 72, 1, 'px', { group: '크기' }), num('t.metric', '숫자', 28, 18, 48, 1, 'px', { group: '크기' }), num('t.title', '화면 제목', 20, 16, 40, 1, 'px', { group: '크기' }), num('t.page', '창 제목', 18, 14, 32, 1, 'px', { group: '크기' }), num('t.section', '묶음 제목', 15, 12, 24, 1, 'px', { group: '크기' }), num('t.body', '본문', 13, 12, 18, 1, 'px', { group: '크기' }), num('t.caption', '설명', 12, 11, 16, 1, 'px', { group: '크기' }), num('t.micro', '아주 작게', 11, 10, 14, 1, 'px', { group: '크기' }),
        num('w.body', '본문 굵기', 400, 300, 500, 100, '', { group: '굵기와 간격' }), num('w.strong', '강조 굵기', 500, 400, 700, 100, '', { group: '굵기와 간격' }), num('w.bold', '제목 굵기', 600, 500, 800, 100, '', { group: '굵기와 간격' }), num('lh', '줄 간격', 1.55, 1.2, 2, .05, '', { group: '굵기와 간격' }), num('ls', '글자 사이', -1, -5, 5, .5, 'em', { div: 100, show: '%', group: '굵기와 간격' })],
        dos: ['숫자 칸은 자릿수 폭을 맞춰서 세로로 줄을 세워요.', '한 카드 안에서는 글자 크기를 세 가지까지만 써요.'], donts: ['굵기와 크기와 색을 한꺼번에 바꿔 강조하지 않아요.', '브랜드 글꼴로 본문이나 버튼을 쓰지 않아요.'] });
    part('space', 'base', '📐', '간격', 'Spacing', '가까우면 한 묶음, 멀면 다른 묶음이에요. 다섯 단계만 써요.', { kind: 'space', controls: [num('sp.tight', '바짝', 4, 0, 12), num('sp.item', '항목 사이', 8, 2, 20), num('sp.group', '묶음 안', 16, 8, 32), num('sp.block', '묶음 사이', 24, 12, 48), num('sp.component', '큰 덩어리', 32, 16, 72)],
        dos: ['안쪽 간격은 바깥 간격보다 작게 잡아요.', '간격으로 묶을 수 있으면 선을 긋지 않아요.'], donts: ['7px, 13px 같은 단계 밖 값을 만들지 않아요.', '빈 요소를 넣어 간격을 만들지 않아요.'] });
    part('radius', 'base', '⬜', '모서리', 'Radius', '반듯한 4px이 홈반장의 기본이에요. 떠 있는 큰 상자만 조금 더 둥글게 해요.', { kind: 'radius', controls: [num('r.sm', '작게', 2, 0, 12), num('r.md', '기본', 4, 0, 24), num('r.lg', '크게', 8, 0, 40), num('line.w', '선 굵기', 1, 1, 3, .5)],
        dos: ['안쪽 상자는 바깥 상자보다 덜 둥글게 해요.'], donts: ['같은 줄에 있는 버튼과 입력칸의 모서리를 다르게 하지 않아요.'] });
    part('shadow', 'base', '🌗', '그림자', 'Elevation', '바닥에 놓인 카드는 선으로 나누고, 떠 있는 것에만 그림자를 써요.', { kind: 'shadow', controls: [].concat.apply([], [['raise', '살짝', 1, 3, 10], ['pop', '떠 있음', 8, 28, 10], ['modal', '맨 위', 24, 64, 22]].map(function (s) { return [num('sh.' + s[0] + '.y', '내려온 거리', s[2], 0, 48, 1, 'px', { group: s[1] }), num('sh.' + s[0] + '.b', '퍼짐', s[3], 0, 96, 1, 'px', { group: s[1] }), num('sh.' + s[0] + '.o', '진하기', s[4], 0, 60, 1, '%', { group: s[1] })]; })),
        dos: ['메뉴, 알림, 창처럼 다른 것 위에 뜰 때만 써요.'], donts: ['카드 안에 그림자 있는 카드를 또 넣지 않아요.'] });
    part('motion', 'base', '💫', '움직임', 'Motion', '빠르게 반응하고 부드럽게 멈춰요. 상태가 이어진다는 걸 보여 줄 때만 움직여요.', { kind: 'motion', controls: [num('d.fast', '빠르게 · 누름', 140, 60, 300, 10, 'ms'), num('d.base', '기본 · 색과 선', 200, 80, 500, 10, 'ms'), num('d.slide', '미끄러짐 · 위치', 340, 120, 900, 10, 'ms'), sel('ease', '느낌', 'soft', optOf(EASE), { css: cssOf(EASE) }), num('press', '누를 때 크기', 98.5, 90, 100, .5, '', { div: 100, show: '%' })],
        dos: ['사라지는 건 나타나는 것보다 빠르게 해요.', '움직임 줄이기를 켠 기기에서는 바로 바꿔요.'], donts: ['읽는 중인 글을 움직이지 않아요.', '기다리게 하려고 움직임을 길게 만들지 않아요.'] });
    part('icon', 'base', '✏️', '아이콘', 'Icon', '제목과 목록에는 이모지를, 버튼 안에는 선 아이콘을 써요.', { kind: 'icon', controls: [num('ic.size', '크기', 16, 12, 28), num('ic.stroke', '선 굵기', 1.8, 1, 3, .1, ''), sel('ic.cap', '선 끝', 'round', [['round', '둥글게'], ['butt', '반듯하게']]), sel('emoji.font', '이모지 글꼴', 'ffixelface', optOf(EMOJI), { css: cssOf(EMOJI), drop: true })],
        dos: ['아이콘만 있는 버튼에는 이름표를 꼭 달아요.'], donts: ['한 버튼에 이모지와 선 아이콘을 같이 넣지 않아요.'] });
    part('face', 'base', '😀', 'ffixelface', 'Emoji', '가로세로 16칸에 점을 하나씩 놓아 그린 홈반장 이모지예요. 유니코드 17.0의 3,953개를 모두 그렸어요.', { kind: 'face', only: 'main',
        dos: ['크기는 16, 32, 48처럼 16의 배수로 써요.', '목록과 빈 화면처럼 분위기를 전하는 자리에 써요.', '뜻이 중요한 이모지에는 글을 함께 적어요.'], donts: ['버튼 안의 기능 아이콘을 대신하지 않아요.', '그림의 색이나 점 자리를 따로 바꾸지 않아요.', '한 화면에서 다른 이모지 글꼴과 섞지 않아요.'] });
    part('layout', 'base', '🧱', '배치', 'Layout', '왼쪽 메뉴, 위쪽 막대, 본문. 어떤 화면이든 이 뼈대에서 시작해요.', { kind: 'layout', controls: [num('lay.side', '옆 메뉴 폭', 248, 180, 320, 4), num('lay.top', '위 막대 높이', 64, 44, 88, 2), num('lay.max', '본문 최대 폭', 1200, 880, 1680, 20), num('lay.gutter', '화면 여백', 16, 8, 40, 2), sel('tex', '바탕 무늬', 'none', optOf(TEX), { css: cssOf(TEX) })],
        dos: ['900px 아래에서는 옆 메뉴를 서랍으로 바꿔요.', '어떤 폭에서도 옆으로 밀리지 않게 해요.'], donts: ['기준점을 화면마다 새로 만들지 않아요.'] });

    part('button', 'action', '🔘', '버튼', 'Button', '눌러서 일을 시작해요. 검정은 가장 중요한 행동 하나, 테두리는 그다음, 글자만 있는 버튼은 가벼운 행동이에요.', {
        controls: [num('btn.h.lg', '큰 버튼 높이', 48, 36, 64, 2, 'px', { group: '크기' }), num('btn.h.md', '기본 높이', 36, 28, 52, 2, 'px', { group: '크기' }), num('btn.h.sm', '작은 버튼 높이', 30, 22, 40, 2, 'px', { group: '크기' }), num('btn.px', '좌우 여백', 16, 8, 32, 1, 'px', { group: '크기' }), num('btn.gap', '아이콘 간격', 6, 2, 14, 1, 'px', { group: '크기' }), rad('btn.radius', '모서리', 'md'), fill('btn.main', '주 버튼 색', 'primary', ['primary', 'point']), num('btn.weight', '글자 굵기', 400, 400, 700, 100, ''), sel('btn.look', '입체감', 'flat', optOf(BTNLOOK), { css: cssOf(BTNLOOK), drop: true })],
        hero: function () { return line(btn('변경 저장하기', 'primary lg') + btn('미리 보기', 'line lg')); }, measure: '.ffx-btn',
        rows: function () { return [['종류', '중요한 순서대로', line(btn('저장하기', 'primary') + btn('미리 보기', 'line') + btn('건너뛰기', 'ghost') + btn('삭제하기', 'danger'))], ['크기', '48 · 36 · 30처럼 세 단계', line(btn('크게', 'primary lg') + btn('기본', 'primary') + btn('작게', 'primary sm'))], ['아이콘', '글자 앞에 하나만', line(btn('새로 만들기', 'primary', 'plus') + btn('내려받기', 'line', 'download') + btn('링크 복사', 'ghost', 'link'))], ['상태', '보통 · 올림 · 초점 · 불러오는 중 · 못 누름', line(btn('보통', 'line') + btn('올림', 'line is-hover') + btn('초점', 'line is-focus') + '<button type="button" class="ffx-btn ffx-btn--line is-loading" aria-busy="true"><span class="ffx-spin"></span>저장 중</button>' + btn('못 누름', 'line', '', 'disabled'))]]; },
        ok: function () { return line(btn('취소', 'ghost') + btn('저장하기', 'primary')); }, no: function () { return line(btn('취소', 'primary') + btn('저장하기', 'primary')); },
        dos: ['주 버튼은 한 화면에 하나만 둬요.', '누르면 일어날 일을 동사로 써요. "저장하기", "보내기"처럼요.', '오래 걸리면 버튼 안에 진행 중임을 보여 줘요.'], donts: ['같은 무게의 버튼을 세 개 넘게 늘어놓지 않아요.', '"확인", "제출"처럼 결과를 알 수 없는 말을 쓰지 않아요.'],
        a11y: ['Enter와 Space로 눌러요.', '초점이 오면 포인트 색 테두리가 보여요.', '불러오는 중에는 aria-busy를 켜요.'], code: function () { return btn('저장하기', 'primary') + btn('미리 보기', 'line'); } });
    part('iconbtn', 'action', '🔲', '아이콘 버튼', 'Icon button', '자리가 좁고 뜻이 분명할 때 써요. 이름표는 꼭 달아요.', {
        controls: [num('iconbtn.size', '크기', 36, 24, 56, 2), num('iconbtn.icon', '아이콘 크기', 18, 12, 28), rad('iconbtn.radius', '모서리', 'md'), sw('iconbtn.line', '테두리', 0, v('line'), 'transparent')],
        hero: function () { return line(iconbtn('search', '찾기') + iconbtn('bell', '알림', 'ffx-iconbtn--badge') + iconbtn('gear', '설정') + iconbtn('more', '더 보기')); }, measure: '.ffx-iconbtn',
        rows: function () { return [['상태', '보통 · 올림 · 켜짐', line(iconbtn('grid', '격자') + iconbtn('grid', '격자', 'is-hover') + iconbtn('grid', '격자', 'is-on'))], ['새 소식', '점 하나로 알려요', line(iconbtn('bell', '알림, 새 소식 있음', 'ffx-iconbtn--badge'))]]; },
        ok: function () { return '<div class="fxd-tipdemo"><span class="ffx-tip">링크 복사</span>' + iconbtn('link', '링크 복사', 'is-hover') + '</div>'; }, no: function () { return line(iconbtn('flag', '표시') + iconbtn('chip', '칩') + iconbtn('archive', '보관')); },
        dos: ['마우스를 올리면 이름이 뜨게 해요.', '자리가 있으면 아이콘 옆에 글자를 써요.'], donts: ['뜻이 여러 가지인 아이콘을 이름 없이 두지 않아요.'], a11y: ['aria-label로 이름을 알려 줘요.', '손가락으로 쓰는 화면에서는 누르는 자리를 44px 이상으로 키워요.'], code: function () { return iconbtn('search', '찾기'); } });
    part('seg', 'action', '🎚️', '나눔 탭', 'Segmented control', '둘에서 다섯 가지 보기를 바로 바꿔요. 선택한 칸이 미끄러지듯 옮겨 가요.', {
        controls: [num('seg.h', '칸 높이', 30, 22, 48, 2), num('seg.pad', '바깥 여백', 3, 0, 8), rad('seg.radius', '모서리', 'md'), fill('seg.on', '선택한 칸', 'card', ['card', 'primary', 'soft'])],
        hero: function () { return seg(['전체 <small>24</small>', '진행 중 <small>8</small>', '완료 <small>16</small>'], 0); }, measure: '.ffx-seg',
        rows: function () { return [['글자만', '짧은 보기', seg(['일', '주', '월'], 1, '기간')], ['아이콘과 함께', '보기 방식', seg([ic('list') + '목록', ic('grid') + '격자'], 0, '보기 방식')]]; },
        ok: function () { return seg(['목록', '격자'], 0); }, no: function () { return '<div style="display:flex;gap:18px"><span style="padding-bottom:8px;border-bottom:2px solid ' + v('point') + '">목록</span><span class="ffx-muted">격자</span></div>'; },
        dos: ['선택은 칸을 채워서 보여 줘요.', '건수가 도움이 되면 이름 뒤에 작게 붙여요.'], donts: ['밑줄이나 옆줄로 선택을 표시하지 않아요.', '여섯 개가 넘으면 쓰지 말고 고르기 칸을 써요.'], a11y: ['role="tablist"와 aria-selected를 써요.', '왼쪽·오른쪽 화살표로 옮겨요.'], code: function () { return seg(['전체', '진행 중', '완료'], 0); } });
    part('chip', 'action', '🏷️', '칩', 'Chip', '여러 조건을 켜고 끄며 좁혀 가요.', {
        controls: [num('chip.h', '높이', 30, 22, 44, 2), num('chip.px', '좌우 여백', 12, 6, 24), rad('chip.radius', '모서리', 'md'), fill('chip.on', '선택했을 때', 'primary', ['primary', 'soft', 'muted'])],
        hero: function () { return chips(['여성의류', '남성의류', '잡화', '키즈', '리빙'], [0, 2]); }, measure: '.ffx-chip.is-on',
        rows: function () { return [['여러 개 고르기', '눌러서 켜고 꺼요', chips(['#미니멀', '#빈티지', '#스포티'], [1])]]; },
        ok: function () { return chips(['오늘', '이번 주'], [0]); }, no: function () { return chips(['저장하기', '취소'], [0]); },
        dos: ['필터와 주제처럼 켜고 끄는 값에 써요.'], donts: ['저장, 보내기 같은 행동에는 버튼을 써요.'], a11y: ['aria-pressed로 켜졌는지 알려 줘요.'], code: function () { return chips(['여성의류', '잡화'], [0]); } });

    part('input', 'input', '⌨️', '입력칸', 'Text field', '글자를 적거나 고르는 칸이에요. 이름표는 늘 위에 둬요.', {
        controls: [num('input.h', '높이', 36, 28, 60, 2), num('input.px', '좌우 여백', 12, 6, 24), rad('input.radius', '모서리', 'md'), sel('input.line', '테두리', 'control', [['control', '진하게'], ['line', '옅게'], ['none', '없음']], { css: { control: v('line-control'), line: v('line'), none: 'transparent' } }), sel('input.fill', '바탕', 'card', [['card', '흰색'], ['muted', '옅은 회색']], { css: { card: v('card'), muted: v('muted') } }), sel('input.focus', '초점 색', 'heading', [['heading', '검정'], ['point', '포인트']], { css: { heading: v('heading'), point: v('point') } })],
        hero: function () { return box(340, field('쇼핑몰 이름', input('홈반장 상점'), '고객에게 보이는 이름이에요.')); }, measure: '.ffx-input',
        rows: function () { return [['상태', '빈 칸 · 초점 · 오류 · 못 씀', '<div class="fxd-cols">' + field('빈 칸', input('', '예: 홈반장 상점')) + field('초점', input('홈반장', '', 'is-focus')) + field('오류', input('홈반장!'), '특수문자는 쓸 수 없어요.', true) + field('못 씀', input('superfixer', '', '', 'disabled')) + '</div>'], ['종류', '찾기 · 고르기 · 긴 글', '<div class="fxd-cols"><label class="ffx-field"><span class="ffx-field__label">찾기</span><span class="ffx-searchbox">' + ic('search') + input('', '이름이나 태그로 찾기') + '</span></label>' + field('고르기', select(['여성의류', '남성의류', '잡화'])) + field('긴 글 <em>선택</em>', '<textarea class="ffx-input" data-no-autosave placeholder="남길 말이 있으면 적어 주세요"></textarea>') + '</div>']]; },
        ok: function () { return box(240, field('전화번호', input('', '010-0000-0000'))); }, no: function () { return box(240, input('', '전화번호를 입력하세요')); },
        dos: ['이름표는 칸 위에 두고 늘 보이게 해요.', '오류는 무엇을 고치면 되는지 바로 아래에 써요.', '꼭 안 적어도 되는 칸에 "선택"을 붙여요.'], donts: ['자리 표시 글자를 이름표 대신 쓰지 않아요.', '적는 도중에 오류를 띄우지 않아요.'], a11y: ['label로 이름표와 칸을 이어요.', '오류가 나면 aria-invalid와 설명을 연결해요.'], code: function () { return field('쇼핑몰 이름', input('', '예: 홈반장 상점'), '고객에게 보이는 이름이에요.'); } });
    part('check', 'input', '☑️', '체크와 라디오', 'Checkbox & radio', '여러 개는 체크, 하나만은 라디오로 골라요.', {
        controls: [num('check.size', '크기', 18, 14, 28), num('check.gap', '글자 간격', 8, 4, 16), rad('check.radius', '체크 모서리', 'sm'), tone('check.tone', '켜졌을 때', 'primary')],
        hero: function () { return '<div class="fxd-stack">' + check('주문 알림 받기', true) + check('배송 알림 받기', true) + check('소식 받기') + '</div>'; }, measure: '.ffx-check',
        rows: function () { return [['라디오', '하나만 골라요', line(radios(['바로 공개', '나만 보기', '예약하기'], 0), 20)], ['못 씀', '이유를 함께 적어요', line(check('켜진 채 잠김', true, true) + check('꺼진 채 잠김', false, true), 20)]]; },
        ok: function () { return '<div class="fxd-stack">' + radios(['매일', '매주'], 0) + '</div>'; }, no: function () { return '<div class="fxd-stack">' + radios(['알림을 받지 않지 않을래요'], 0) + '</div>'; },
        dos: ['글자를 눌러도 선택되게 해요.', '고르는 말은 긍정문으로 써요.'], donts: ['하나뿐인 켜고 끄기에는 라디오를 쓰지 않아요.'], a11y: ['Space로 켜고 꺼요.', '라디오는 화살표로 옮겨요.'], code: function () { return check('주문 알림 받기', true); } });
    part('toggle', 'input', '🔛', '스위치', 'Switch', '누르는 즉시 켜지고 꺼져요. 따로 저장하지 않는 설정에 써요.', {
        controls: [num('toggle.w', '폭', 34, 26, 64, 2), num('toggle.h', '높이', 20, 14, 36, 2), num('toggle.pad', '손잡이 여백', 2, 1, 6), tone('toggle.tone', '켜졌을 때', 'point')],
        hero: function () { return '<div class="fxd-stack">' + toggle('다크 모드', true) + toggle('자동 저장') + '</div>'; }, measure: '.ffx-toggle',
        rows: function () { return [['상태', '켜짐 · 꺼짐 · 못 씀', line(toggle('켜짐', true) + toggle('꺼짐') + toggle('못 씀', true, true), 24)]]; },
        ok: function () { return toggle('새 주문 알림', true); }, no: function () { return line(toggle('약관에 동의해요') + btn('가입하기', 'primary sm'), 16); },
        dos: ['바로 적용되는 설정에 써요.'], donts: ['저장 버튼을 눌러야 적용된다면 체크를 써요.'], a11y: ['role="switch"로 읽히게 하고 켜짐 여부를 알려요.'], code: function () { return toggle('다크 모드', true); } });
    part('slider', 'input', '🎛️', '슬라이더', 'Slider', '정확한 숫자보다 느낌으로 맞출 때 써요.', {
        controls: [num('slider.track', '막대 두께', 4, 2, 12), num('slider.knob', '손잡이 크기', 18, 12, 32), tone('slider.tone', '채운 색', 'primary')],
        hero: function () { return box(320, '<input class="ffx-slider" type="range" min="0" max="100" value="62" style="--p:62%" aria-label="밝기">'); },
        rows: function () { return [['숫자와 함께', '지금 값을 옆에 보여 줘요', box(320, '<div style="display:flex;align-items:center;gap:14px"><input class="ffx-slider" type="range" min="0" max="100" value="30" style="--p:30%" aria-label="크기" data-fxd-out><b style="min-width:36px;text-align:right">30</b></div>')]]; },
        dos: ['움직이는 즉시 결과가 보이게 해요.'], donts: ['금액처럼 정확해야 하는 값에는 쓰지 않아요.'], a11y: ['화살표로 한 칸씩 움직여요.'], code: function () { return '<input class="ffx-slider" type="range" min="0" max="100" value="62" aria-label="밝기">'; } });

    part('badge', 'show', '🔖', '뱃지', 'Badge', '지금 어떤 상태인지 짧게 알려 줘요.', {
        controls: [num('badge.h', '높이', 22, 16, 32), num('badge.px', '좌우 여백', 8, 4, 16), rad('badge.radius', '모서리', 'md'), sel('badge.look', '채우기', 'soft', [['soft', '옅게'], ['line', '테두리'], ['solid', '진하게']], { attr: 'badge' }), sw('badge.dot', '앞에 점', 0, 'block', 'none'), num('badge.weight', '글자 굵기', 600, 400, 700, 100, '')],
        hero: function () { return line(badge('완료', 'good') + badge('진행 중', 'plan') + badge('확인 필요', 'caution') + badge('문제 있음', 'warn')); }, measure: '.ffx-badge',
        rows: function () { return [['뜻', '색마다 뜻이 정해져 있어요', line(badge('임시 저장') + badge('새 소식', 'point') + badge('완료', 'good') + badge('진행 중', 'plan') + badge('기다리는 중', 'caution') + badge('실패', 'warn'))], ['숫자', '읽지 않은 수', line('<span class="ffx-count">3</span><span class="ffx-count">12</span><span class="ffx-count">99+</span>')]]; },
        ok: function () { return line(badge('결제 완료', 'good')); }, no: function () { return line(badge('결제', 'good') + badge('결제', 'plan') + badge('결제', 'warn')); },
        dos: ['두세 글자에서 여섯 글자 안으로 써요.', '색과 글자를 같이 써요.'], donts: ['한 줄에 세 개 넘게 붙이지 않아요.', '누를 수 있는 것처럼 보이게 하지 않아요.'], a11y: ['색만으로 뜻을 전하지 않아요.'], code: function () { return badge('완료', 'good') + badge('진행 중', 'plan'); } });
    part('avatar', 'show', '👷', '아바타', 'Avatar', '사람은 홈반장 그림체 반장으로 보여 줘요. 그림이 없으면 이름 첫 글자를 써요.', {
        controls: [num('avatar.size', '기본 크기', 36, 24, 64, 2), rad('avatar.radius', '모서리', 'full')],
        hero: function () { return line(avatar(face('bj:hong', 56), 'lg') + avatar(face(pre(3), 56), 'lg') + avatar(face(pre(5), 56), 'lg')); }, measure: '.ffx-avatar',
        rows: function () { return [['크기', '작게 · 기본 · 크게', line(avatar(face('bj:hong', 24), 'sm') + avatar(face('bj:hong', 36)) + avatar(face('bj:hong', 56), 'lg'))], ['그림이 없을 때', '이름 첫 글자', line(avatar('김') + avatar('이') + avatar('박'))], ['여러 명', '겹쳐서 보여 줘요', '<span class="ffx-avatars">' + [0, 3, 5, 6].map(function (i) { return avatar(face(pre(i), 36)); }).join('') + avatar('+4') + '</span>']]; },
        dos: ['옆에 이름이 없으면 올렸을 때 이름이 뜨게 해요.'], donts: ['장식으로 쓰지 않아요. 실제 사람이나 크루일 때만 써요.'], a11y: ['이름이 옆에 있으면 그림은 읽지 않게 숨겨요.'], code: function () { return avatar('김'); } });
    part('card', 'show', '🗂️', '카드', 'Card', '한 가지 이야기를 담는 상자예요. 그림자 없이 선 하나로 나눠요.', {
        controls: [num('card.pad', '안쪽 여백', 20, 8, 40, 2), rad('card.radius', '모서리', 'md'), sw('card.line', '테두리', 1, v('line'), 'transparent'), sw('card.rule', '머리 구분선', 1, v('line'), 'transparent'), sw('card.shadow', '그림자', 0, v('sh-pop'), 'none'), sel('card.look', '입체감', 'plain', optOf(CARDLOOK), { css: cssOf(CARDLOOK), drop: true })],
        hero: function () { return box(380, card(em('🛠️') + '오늘의 출동', '<p class="ffx-flat">고칠 곳 세 군데를 찾았어요. 급한 것부터 살펴볼게요.</p>', badge('진행 중', 'plan'), btn('나중에', 'ghost') + btn('살펴보기', 'primary'))); }, measure: '.ffx-card__body',
        rows: function () { return [['내용만', '머리가 없는 작은 카드', box(300, '<section class="ffx-card"><div class="ffx-card__body"><b style="color:' + v('heading') + '">스킨 업데이트</b><p class="ffx-flat ffx-small" style="margin-top:4px">새 버전 2.4가 나왔어요.</p></div></section>')]]; },
        dos: ['카드 하나에는 한 가지 주제만 담아요.', '제목 왼쪽에 이모지 하나로 성격을 보여 줘요.'], donts: ['카드 안에 카드를 겹쳐 넣지 않아요.'], a11y: ['제목을 heading으로 써서 건너뛰며 읽을 수 있게 해요.'], code: function () { return card('오늘의 출동', '<p>고칠 곳 세 군데를 찾았어요.</p>', '', btn('살펴보기', 'primary')); } });
    part('list', 'show', '📋', '목록', 'List', '같은 종류를 줄 세워 훑어보게 해요. 줄 전체를 누를 수 있어요.', {
        controls: [num('list.h', '줄 최소 높이', 64, 40, 96, 2), num('list.tile', '그림 칸 크기', 32, 20, 56, 2), rad('list.radius', '그림 칸 모서리', 'md'), sw('list.rule', '줄 사이 선', 1, v('line-soft'), 'transparent')],
        hero: function () { return box(420, '<div class="ffx-card"><ul class="ffx-list">' + item('💬', '배송은 언제 시작되나요?', '홈반장 상점 · 김하늘', '방금') + item('🧾', '견적서를 확인했어요', '리뉴얼 프로젝트 · 박서준', badge('승인', 'good'), 'is-hover') + item('🖼️', '메인 배너 시안 3종', '디자인 반장', '2시간 전') + '</ul></div>'); }, measure: '.ffx-item',
        dos: ['이름은 굵게, 설명은 한 줄로 줄여요.', '오른쪽에는 시간이나 상태 하나만 둬요.'], donts: ['줄마다 같은 버튼을 반복해서 넣지 않아요.'], a11y: ['ul과 li로 묶어서 몇 개인지 알 수 있게 해요.'], code: function () { return '<ul class="ffx-list">' + item('💬', '배송은 언제 시작되나요?', '김하늘', '방금') + '</ul>'; } });
    part('table', 'show', '📊', '표', 'Table', '여러 값을 나란히 견줄 때 써요.', {
        controls: [num('table.head', '머리 높이', 36, 28, 56, 2), num('table.row', '줄 높이', 52, 32, 80, 2), rad('table.radius', '모서리', 'md'), sw('table.zebra', '줄무늬', 0, 'color-mix(in srgb, ' + v('muted') + ' 55%, transparent)', 'transparent')],
        hero: function () { return '<div style="width:100%">' + table() + '</div>'; }, measure: '.ffx-table tbody tr',
        dos: ['숫자는 오른쪽으로 맞추고 자릿수 폭을 같게 해요.', '좁은 화면에서는 표 안에서만 옆으로 밀게 해요.'], donts: ['값이 하나뿐이면 표 대신 목록을 써요.'], a11y: ['머리 칸은 th로 써요.'], code: function () { return '<table class="ffx-table"><thead><tr><th>작업</th><th>상태</th></tr></thead><tbody><tr><td><b>메인 화면</b></td><td>' + badge('완료', 'good') + '</td></tr></tbody></table>'; } });
    part('stat', 'show', '🔢', '숫자 칸', 'Stat', '가장 중요한 숫자 서너 개를 한눈에 보여 줘요.', {
        controls: [num('stat.pad', '안쪽 여백', 20, 10, 36, 2), sel('stat.look', '나누는 법', 'joined', [['joined', '한 카드 안에서'], ['split', '따로 떨어뜨려']], { vars: function (x) { return x === 'split' ? { 'stat-gap': v('sp-item'), 'stat-outer': 'transparent', 'stat-inner': v('line'), 'stat-fill': 'none', 'stat-radius': v('card-radius') } : { 'stat-gap': '1px', 'stat-outer': v('line'), 'stat-inner': 'transparent', 'stat-fill': v('line'), 'stat-radius': '0px' }; } })],
        hero: function () { return '<div style="width:100%"><div class="ffx-stats">' + stat('🧰', '진행 중', '12', '이번 주 +3') + stat('💬', '답을 기다려요', '4', '가장 오래된 건 2시간 전') + stat('✅', '이번 달 완료', '38', '지난달보다 6건 많아요') + '</div></div>'; }, measure: '.ffx-stat',
        dos: ['숫자 아래에 비교할 기준을 한 줄 적어요.'], donts: ['다섯 개 넘게 늘어놓지 않아요.', '칸마다 다른 색을 칠하지 않아요.'], a11y: ['이름, 숫자, 설명 순서로 읽히게 해요.'], code: function () { return '<div class="ffx-stats">' + stat('🧰', '진행 중', '12', '이번 주 +3') + '</div>'; } });
    part('acc', 'show', '🪗', '펼침 목록', 'Accordion', '자주 묻는 질문처럼 필요한 것만 펼쳐 읽게 해요.', {
        controls: [num('acc.h', '줄 높이', 52, 36, 80, 2), rad('acc.radius', '모서리', 'md')],
        hero: function () { return box(460, acc([['설치하는 데 얼마나 걸리나요?', '보통 하루 안에 끝나요. 끝나면 바로 알려 드려요.'], ['마음에 안 들면 되돌릴 수 있나요?', '네, 언제든 이전 모습으로 되돌릴 수 있어요.'], ['수정은 몇 번까지 되나요?', '견적서에 적힌 횟수만큼 무료로 고쳐 드려요.']])); }, measure: '.ffx-acc summary',
        dos: ['제목만 읽어도 내용을 짐작할 수 있게 써요.'], donts: ['꼭 읽어야 하는 내용을 접어 두지 않아요.'], a11y: ['details와 summary를 써서 키보드로도 열려요.'], code: function () { return acc([['설치하는 데 얼마나 걸리나요?', '보통 하루 안에 끝나요.']]); } });

    part('notice', 'tell', '📣', '안내 상자', 'Notice', '화면 안에 머물면서 상황과 할 일을 알려 줘요.', {
        controls: [num('notice.pad', '안쪽 여백', 16, 8, 28), rad('notice.radius', '모서리', 'md'), sel('notice.look', '모양', 'soft', [['soft', '옅은 바탕'], ['line', '테두리만']], { attr: 'notice' }), num('notice.edge', '테두리 진하기', 25, 0, 80, 5, '%')],
        hero: function () { return box(480, notice('point', '🔔', '새 버전이 나왔어요', '지금 올리면 바뀐 모습이 바로 보여요.', btn('올리기', 'primary sm'))); }, measure: '.ffx-notice',
        rows: function () { return [['뜻', '기본 · 완료 · 주의 · 위험', '<div class="fxd-stack" style="width:100%">' + notice('', '💡', '알아 두면 좋아요', '순서는 끌어서 바꿀 수 있어요.') + notice('good', '✅', '연결됐어요', '이제 주문을 자동으로 가져와요.') + notice('caution', '⏳', '확인이 필요해요', '사업자 정보를 아직 안 적었어요.') + notice('warn', '🚨', '연결이 끊겼어요', '다시 로그인하면 이어서 쓸 수 있어요.') + '</div>']]; },
        dos: ['무슨 일인지 먼저, 할 일은 그다음에 써요.'], donts: ['한 화면에 두 개 넘게 띄우지 않아요.'], a11y: ['급한 내용만 role="alert"를 써요.'], code: function () { return notice('good', '✅', '연결됐어요', '이제 주문을 자동으로 가져와요.'); } });
    part('toast', 'tell', '🍞', '토스트', 'Toast', '방금 한 일의 결과를 잠깐 알려 주고 사라져요.', {
        controls: [num('toast.px', '좌우 여백', 18, 10, 32), rad('toast.radius', '모서리', 'md'), sel('toast.skin', '바탕', 'dark', [['dark', '반전'], ['card', '흰 카드']], { vars: function (x) { return x === 'card' ? { 'toast-skin-bg': v('card'), 'toast-skin-fg': v('heading'), 'toast-skin-line': v('line') } : { 'toast-skin-bg': v('primary'), 'toast-skin-fg': v('primary-fg'), 'toast-skin-line': v('primary') }; } })],
        hero: function () { return toast('✅', '저장했어요'); }, measure: '.ffx-toast',
        rows: function () { return [['되돌리기', '실수를 바로 돌려요', toast('🗑️', '휴지통으로 옮겼어요', '되돌리기')], ['문제 알림', '왜 안 됐는지 말해 줘요', toast('⚠️', '인터넷이 끊겨서 저장하지 못했어요', '다시 하기')]]; },
        ok: function () { return toast('✅', '주소를 복사했어요'); }, no: function () { return toast('✅', '성공'); },
        dos: ['끝난 일을 "했어요"로 말해요.', '되돌릴 수 있으면 되돌리기를 붙여요.'], donts: ['꼭 읽어야 하는 내용을 토스트로 알리지 않아요.'], a11y: ['role="status"로 조용히 읽어 줘요.', '버튼이 있으면 더 오래 띄워요.'], code: function () { return toast('✅', '저장했어요'); } });
    part('modal', 'tell', '🪟', '확인 창', 'Dialog', '하던 일을 멈추고 꼭 확인해야 할 때만 띄워요.', {
        controls: [num('modal.w', '폭', 420, 300, 680, 10), num('modal.pad', '안쪽 여백', 28, 16, 48, 2), rad('modal.radius', '모서리', 'lg'), sel('modal.look', '정렬', 'left', [['left', '왼쪽'], ['center', '가운데']], { vars: function (x) { return { 'modal-align': x, 'modal-foot': x === 'center' ? 'center' : 'flex-end' }; } }), num('modal.scrim', '뒤 어둡기', 32, 0, 80, 2, '', { div: 100, show: '%' })],
        hero: function () { return '<div class="ffx-scrim" style="width:100%">' + modal('🗑️', '이 시안을 지울까요?', '달린 의견 4개도 함께 사라져요. 되돌릴 수 없어요.', btn('취소', 'ghost') + btn('지우기', 'danger')) + '</div>'; }, flush: true, measure: '.ffx-modal',
        dos: ['제목은 질문으로, 버튼은 그 대답으로 써요.', '함께 사라지는 것을 숫자로 알려요.'], donts: ['되돌릴 수 있는 일에는 띄우지 않아요.', '브라우저 기본 창을 쓰지 않아요.'], a11y: ['열리면 초점이 창 안에 머물고, 닫히면 원래 자리로 돌아가요.', 'Esc로 닫혀요.'], code: function () { return modal('🗑️', '이 시안을 지울까요?', '되돌릴 수 없어요.', btn('취소', 'ghost') + btn('지우기', 'danger')); } });
    part('tip', 'tell', '💬', '툴팁', 'Tooltip', '올려 두면 이름이나 짧은 설명을 보여 줘요.', {
        controls: [num('tip.px', '좌우 여백', 10, 6, 20), rad('tip.radius', '모서리', 'md'), sel('tip.skin', '바탕', 'dark', [['dark', '반전'], ['card', '흰 카드']], { vars: function (x) { return x === 'card' ? { 'tip-skin-bg': v('card'), 'tip-skin-fg': v('heading') } : { 'tip-skin-bg': v('primary'), 'tip-skin-fg': v('primary-fg') }; } })],
        hero: function () { return '<div class="fxd-tipdemo"><span class="ffx-tip">링크 복사 ⌘L</span>' + iconbtn('link', '링크 복사', 'is-hover') + '</div>'; }, measure: '.ffx-tip',
        dos: ['한 줄로 끝나게 써요.', '단축키가 있으면 같이 알려 줘요.'], donts: ['꼭 필요한 설명을 툴팁에만 두지 않아요. 손가락으로 쓰는 화면에서는 안 보여요.'], a11y: ['초점이 왔을 때도 보여 줘요.'], code: function () { return '<span class="ffx-tip" role="tooltip">링크 복사</span>'; } });
    part('progress', 'tell', '⏳', '진행과 기다림', 'Progress & skeleton', '얼마나 왔는지, 곧 무엇이 나올지 알려 줘요.', {
        controls: [num('bar.h', '막대 두께', 6, 2, 20), rad('bar.radius', '모서리', 'full'), tone('bar.tone', '채운 색', 'primary')],
        hero: function () { return box(340, '<div style="display:flex;justify-content:space-between;margin-bottom:8px"><b style="color:' + v('heading') + '">사진 올리는 중</b><span class="ffx-small">8개 중 5개</span></div>' + bar(62)); },
        rows: function () { return [['자리 잡기', '곧 나올 모양 그대로', box(340, '<div style="display:flex;gap:12px;align-items:center"><span class="ffx-skel" style="width:36px;height:36px;border-radius:50%"></span><span style="flex:1;display:grid;gap:8px"><span class="ffx-skel" style="width:60%;height:14px"></span><span class="ffx-skel" style="width:90%;height:12px"></span></span></div>')], ['짧은 기다림', '버튼 안에서', line('<button type="button" class="ffx-btn ffx-btn--primary is-loading" aria-busy="true"><span class="ffx-spin"></span>보내는 중</button>')]]; },
        dos: ['셀 수 있으면 "8개 중 5개"처럼 숫자로 말해요.'], donts: ['0.3초 안에 끝나는 일에는 띄우지 않아요.'], a11y: ['role="progressbar"와 지금 값을 넣어요.'], code: function () { return bar(62); } });
    part('empty', 'tell', '🫙', '빈 화면', 'Empty state', '비어 있는 이유와 첫걸음을 함께 알려 줘요.', {
        controls: [num('empty.emoji', '이모지 크기', 34, 20, 72, 2), num('empty.pad', '위아래 여백', 40, 16, 96, 4), sel('empty.look', '정렬', 'center', [['center', '가운데'], ['left', '왼쪽']], { vars: function (x) { return { 'empty-align': x === 'left' ? 'start' : 'center', 'empty-text': x }; } })],
        hero: function () { return box(420, '<div class="ffx-card">' + empty('🗂️', '아직 프로젝트가 없어요', '첫 프로젝트를 만들면 여기에 모여요.', btn('프로젝트 만들기', 'primary', 'plus')) + '</div>'); }, measure: '.ffx-empty',
        ok: function () { return empty('🔍', '‘반팔’을 못 찾았어요', '다른 말로 찾아보세요.'); }, no: function () { return empty('', 'No data', ''); },
        dos: ['왜 비었는지 말하고 바로 할 수 있는 일을 하나 줘요.'], donts: ['"데이터 없음"으로 끝내지 않아요.'], a11y: ['이모지는 읽지 않게 숨겨요.'], code: function () { return empty('🗂️', '아직 프로젝트가 없어요', '첫 프로젝트를 만들면 여기에 모여요.', btn('프로젝트 만들기', 'primary')); } });

    part('nav', 'move', '🧭', '옆 메뉴', 'Side navigation', '어디에 있는지, 어디로 갈 수 있는지 늘 보여 줘요.', {
        controls: [num('nav.h', '칸 높이', 40, 28, 56, 2), num('nav.gap', '칸 사이', 2, 0, 12), rad('nav.radius', '모서리', 'md'), fill('nav.on', '지금 있는 곳', 'primary', ['primary', 'muted', 'soft', 'point'])],
        hero: function () { return box(248, '<div class="ffx-card" style="padding:10px">' + nav([['🏠', '대시보드', '', 1], '작업', ['🗂️', '프로젝트', '3'], ['📌', '레퍼런스'], '고객', ['💬', '문의·접수', '12'], ['🏪', '고객 쇼핑몰']]) + '</div>'); }, measure: '.ffx-nav__item.is-on',
        dos: ['묶음 이름은 두 글자에서 네 글자로 써요.', '권한이 없는 메뉴는 숨겨요.'], donts: ['색 선으로 지금 있는 곳을 표시하지 않아요.', '세 단계 넘게 접어 넣지 않아요.'], a11y: ['지금 있는 곳에 aria-current="page"를 넣어요.'], code: function () { return nav([['🏠', '대시보드', '', 1], ['🗂️', '프로젝트', '3']]); } });
    part('menu', 'move', '📑', '더보기 메뉴', 'Menu', '가끔 쓰는 행동을 접어 둬요. 위험한 건 맨 아래에 떼어 놔요.', {
        controls: [num('menu.w', '폭', 220, 160, 320, 4), num('menu.h', '칸 높이', 36, 26, 52, 2), num('menu.pad', '바깥 여백', 5, 0, 12), rad('menu.radius', '모서리', 'md')],
        hero: function () { return menu(true); }, measure: '.ffx-menu button.is-hover',
        dos: ['자주 쓰는 순서로 놓아요.', '단축키를 오른쪽에 적어요.'], donts: ['가장 중요한 행동을 여기 숨기지 않아요.'], a11y: ['위아래 화살표로 옮기고 Esc로 닫아요.'], code: function () { return menu(); } });
    part('pages', 'move', '🔖', '경로와 쪽', 'Breadcrumb & pagination', '깊이 들어왔을 때 돌아갈 길을 보여 줘요.', {
        controls: [num('pages.size', '칸 크기', 32, 24, 48, 2), rad('pages.radius', '모서리', 'md'), fill('pages.on', '지금 쪽', 'primary', ['primary', 'muted', 'soft'])],
        hero: function () { return pages(5, 2); }, measure: '.ffx-pages button.is-on',
        rows: function () { return [['경로', '지금 있는 곳만 진하게', '<nav class="ffx-crumb" aria-label="위치"><a href="#" data-fxd-noop>프로젝트</a><span>/</span><a href="#" data-fxd-noop>봄 리뉴얼</a><span>/</span><b>메인 화면</b></nav>']]; },
        dos: ['마지막 칸은 지금 보고 있는 화면 이름이에요.'], donts: ['한 단계뿐이면 경로를 보여 주지 않아요.'], a11y: ['nav로 묶고 이름을 붙여요.'], code: function () { return pages(3, 1); } });

    part('p-dash', 'pattern', '🏠', '대시보드', 'Dashboard', '숫자를 늘어놓는 곳이 아니라 지금 할 일을 알려 주는 곳이에요.', { uses: ['stat', 'card', 'list', 'badge', 'button'], wide: true,
        hero: function () { return '<div style="display:grid;gap:' + v('sp-group') + ';width:100%"><div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px"><div><h3 class="ffx-flat" style="color:' + v('heading') + ';font-family:' + v('font-display') + ';font-size:' + v('t-display') + ';font-weight:' + v('w-display') + ';line-height:1.3">좋은 아침이에요, 반장님</h3><p class="ffx-flat ffx-muted">오늘 챙길 일이 세 건 있어요.</p></div>' + btn('새 프로젝트', 'primary', 'plus') + '</div><div class="ffx-stats">' + stat('🧰', '진행 중', '12', '이번 주 +3') + stat('💬', '답을 기다려요', '4', '가장 오래된 건 2시간 전') + stat('✅', '이번 달 완료', '38', '지난달보다 6건 많아요') + '</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:' + v('sp-group') + '"><section class="ffx-card"><div class="ffx-card__head"><h3 class="ffx-card__title">' + em('📌') + '오늘 할 일</h3>' + badge('급해요', 'warn') + '</div><ul class="ffx-list">' + item('🧾', '견적서 보내기', '봄 리뉴얼 · 오늘까지') + item('🎨', '배너 시안 확인', '디자인 반장이 올렸어요') + '</ul></section><section class="ffx-card"><div class="ffx-card__head"><h3 class="ffx-card__title">' + em('💬') + '새 문의</h3><span class="ffx-small">4건</span></div><ul class="ffx-list">' + item('🙋', '배송은 언제 시작되나요?', '김하늘', '방금') + item('🙋', '색상을 바꿀 수 있나요?', '이도윤', '1시간 전') + '</ul></section></div></div>'; },
        dos: ['가장 먼저 할 일을 맨 위에 하나 뽑아요.', '나란한 카드는 아래 끝을 맞춰요.'], donts: ['값이 0인 칸을 자리 채우려고 두지 않아요.'] });
    part('p-form', 'pattern', '📝', '설정 화면', 'Settings form', '묻는 순서가 곧 화면 순서예요. 저장은 한 번에 해요.', { uses: ['input', 'toggle', 'seg', 'button', 'card'],
        hero: function () { return box(520, card(em('🏪') + '쇼핑몰 정보', '<div style="display:grid;gap:' + v('sp-group') + '">' + field('쇼핑몰 이름', input('홈반장 상점')) + field('업종', select(['여성의류', '남성의류', '잡화'])) + '<div class="ffx-field"><span class="ffx-field__label">공개 범위</span><div>' + seg(['모두에게', '회원만', '나만'], 0, '공개 범위') + '</div></div>' + toggle('새 주문이 오면 알려 주기', true) + '</div>', '', btn('취소', 'ghost') + btn('저장하기', 'primary'))); },
        dos: ['칸은 한 줄로 세워 위에서 아래로 읽게 해요.', '바뀐 게 있을 때만 저장할 수 있게 해요.'], donts: ['필수 표시를 칸마다 붙이지 않아요.'] });
    part('p-chat', 'pattern', '📱', '대화 화면', 'Conversation', '휴대폰에서 고객과 나누는 이야기예요. 답을 쓰는 칸은 늘 손 닿는 곳에 있어요.', { uses: ['avatar', 'input', 'iconbtn', 'badge'],
        hero: function () { return '<div class="ffx-card fxd-phone"><div class="ffx-card__head"><h3 class="ffx-card__title">' + avatar(face('bj:hong', 36)) + '홈반장</h3>' + badge('답하는 중', 'good') + '</div><div class="fxd-phone__body"><span class="ffx-small" style="text-align:center">오늘</span><div class="ffx-bubble ffx-bubble--me">메인 배너가 휴대폰에서 잘려 보여요</div><div class="ffx-bubble">살펴봤어요. 사진 비율 때문이에요. 지금 고쳐 드릴까요?</div><div class="ffx-bubble ffx-bubble--me">네, 부탁드려요!</div><div class="ffx-bubble">다 고쳤어요. 새로고침하면 보여요 ' + em('🛠️') + '</div></div><div class="ffx-card__foot" style="align-items:center">' + input('', '답장 쓰기') + iconbtn('send', '보내기', 'is-on') + '</div></div>'; },
        dos: ['내 말은 오른쪽, 상대 말은 왼쪽에 둬요.', '키보드가 올라와도 입력칸이 가려지지 않게 해요.'], donts: ['말풍선마다 시간을 붙이지 않아요.'] });

    part('logo', 'brand', '🧩', '로고', 'Logo', '어긋난 점 하나를 제자리에 끼우면 ffixel이 완성돼요. 그 점이 홈반장이 하는 일이에요.', { kind: 'logo', only: 'main', controls: [num('logo.gap', '칸 사이 틈', 8, 0, 30, 2, '%'), num('logo.r', '칸 둥글기', 0, 0, 50, 5, '%'), tone('logo.tone', '점 색', 'point', ['point', 'good', 'plan', 'primary'])],
        dos: ['로고 둘레에 점 두 칸만큼 비워 둬요.', '색 있는 점은 하나만 써요.'], donts: ['기울이거나 늘이지 않아요.', '복잡한 사진 위에 바로 올리지 않아요.'] });
    part('character', 'brand', '👷', '반장', 'Character', '홈반장의 얼굴이에요. 작은 점눈과 옅은 미소로 믿음직하고 순한 인상을 줘요.', { kind: 'character', only: 'main', dos: ['빈 화면, 인사, 완료처럼 마음이 놓이는 순간에 써요.', '작은 점눈과 가는 미소를 지켜요.'], donts: ['오류나 결제처럼 심각한 순간에 웃는 얼굴을 쓰지 않아요.', '눈을 크게 키우거나 반짝이게 바꾸지 않아요.'] });
    part('voice', 'brand', '🗣️', '말투', 'Voice & tone', '옆집 반장님처럼 쉽고 다정하게 말해요. 짧고, 분명하고, 사람 말 같아야 해요.', { kind: 'voice',
        list: ['저장되었습니다.|저장했어요.', '필수 입력 항목입니다.|이름을 적어 주세요.', '오류가 발생했습니다. (500)|지금은 저장이 안 돼요. 잠시 뒤에 다시 해 주세요.', '데이터가 존재하지 않습니다.|아직 주문이 없어요.', '정말 삭제하시겠습니까?|이 사진을 지울까요?'],
        dos: ['해요체로 말해요.', '다음에 할 일을 알려 줘요.', '어려운 말 대신 쉬운 우리말을 써요.'], donts: ['"~되었습니다"처럼 딱딱하게 쓰지 않아요.', '고객 탓으로 들리는 말을 하지 않아요.', '느낌표를 두 개 이상 쓰지 않아요.'] });

    part('b-story', 'start', '🌱', '브랜드 이야기', 'Brand story', '이 브랜드가 왜 있고, 어떤 사람처럼 보이고 싶은지 적어요.', { kind: 'bstory', only: 'brand', listName: '성격', listAdd: '성격 더하기', list: ['또렷한|무엇을 하는 브랜드인지 한눈에 알아봐요.', '다정한|처음 온 사람도 편하게 느껴요.', '믿음직한|약속한 것을 지켜요.'] });
    part('b-logo', 'brand', '🧩', '로고', 'Logo', '로고는 브랜드의 서명이에요. 모양과 색을 바꾸지 않고 늘 같은 모습으로 써요.', { kind: 'blogo', only: 'brand', dos: ['로고 둘레에 로고 높이의 4분의 1만큼 비워 둬요.', '바탕과 잘 구분되는 색의 로고를 골라요.', '작은 자리에는 심볼만 써요.'], donts: ['늘이거나 기울이거나 그림자를 넣지 않아요.', '로고 색을 마음대로 바꾸지 않아요.', '복잡한 사진 위에 바로 올리지 않아요.'] });
    part('b-image', 'brand', '📷', '사진과 그림', 'Imagery', '사진과 그림이 한 사람이 만든 것처럼 보이게 해요.', { kind: 'bimage', only: 'brand', listName: '방향', listAdd: '방향 더하기', list: ['빛|자연스러운 빛을 써요.', '구도|주인공 하나를 크게 담아요.', '색감|브랜드 색이 사진 안에 작게 들어가게 해요.'], dos: ['한 화면 안의 사진은 밝기와 색감을 맞춰요.'], donts: ['뜻 없는 배경 사진으로 자리를 채우지 않아요.'] });
    part('b-words', 'brand', '✏️', '이름과 낱말', 'Wording', '같은 것은 어디서나 같은 이름으로 불러요.', { kind: 'bwords', only: 'brand', listName: '이렇게 부르고, 이건 피해요', listAdd: '한 쌍 더하기', list: ['장바구니|카트', '회원|유저', '문의하기|컨택'], dos: ['새 이름을 만들기 전에 이 목록을 먼저 봐요.'], donts: ['한 화면에서 같은 것을 두 이름으로 부르지 않아요.'] });
    part('b-emoji', 'brand', '👾', '픽셀 이모지', 'Pixel emoji', '16칸 점 그림 ffixelface에 브랜드 색을 입힌 이모지예요. 알림, 빈 화면, 이벤트에 써요.', { kind: 'bemoji', only: 'brand', dos: ['크기는 16의 배수로 써요.', '분위기를 전하는 자리에 하나씩 써요.'], donts: ['버튼 안의 기능 아이콘을 대신하지 않아요.', '따로 떼어 글꼴이나 스티커로 팔지 않아요.'] });
    part('b-apply', 'pattern', '🖼️', '적용 모습', 'In use', '앱, 웹, 명함과 간판에 함께 놓았을 때의 모습이에요.', { kind: 'bapply', only: 'brand' });

    var PLAIN = {
        intro: function (b) { return b.name + '의 모든 화면과 물건이 함께 따르는 기준이에요. 색 하나, 간격 하나까지 같은 자리에서 정하고 함께 써요.'; },
        radius: '모서리 단계가 브랜드의 첫인상을 정해요. 세 단계만 정해 두고 부품마다 골라 써요.',
        shadow: '높이가 다른 것끼리 구분할 때 그림자를 써요. 세 단계만 써요.',
        icon: '제목과 목록에는 이모지를, 버튼 안에는 선 아이콘을 써요.',
        avatar: '사람은 사진이나 그림으로 보여 줘요. 그림이 없으면 이름 첫 글자를 써요.',
        button: '눌러서 일을 시작해요. 채운 버튼은 가장 중요한 행동 하나, 테두리는 그다음, 글자만 있는 버튼은 가벼운 행동이에요.',
        card: '한 가지 이야기를 담는 상자예요.',
        color: '색은 역할 이름으로 골라요. 밝은 화면과 어두운 화면 값을 짝으로 정해 뒀어요.',
        voice: '쉽고 분명하게 말해요. 무슨 일이 일어났고, 이제 무엇을 하면 되는지 알려 줘요.'
    };
    var BR = null, LOGO = {}, PIXEL = {};
    function use(doc) { BR = doc && doc.b || null; }
    function parts(doc) { var m = doc && doc.b ? 'brand' : 'main'; var l = P.filter(function (p) { return !p.only || p.only === m; }); if (m === 'brand') l.splice(1, 0, l.splice(l.indexOf(BY['b-story']), 1)[0]); return l; }
    function pf(s, doc) { var b = doc ? doc.b : BR; return b ? String(s).replace(/ffx/g, b.slug) : s; }
    function talk(html, doc) {
        var b = doc.b, n = esc(b.name);
        return html.replace(/홈반장 상점/g, n).replace(/디자인 반장/g, '김하늘').replace(/개발 반장/g, '이준호').replace(/반장님/g, '고객님').replace(/홈반장/g, n).replace(/ffixel\.css/g, b.slug + '.css').replace(/ffixel\.md/g, 'DESIGN.md').replace(/ffixel 모양/g, n + ' 모양').replace(/토스페이스/g, EMOJI[doc.v['emoji.font']][0]);
    }
    function str(x, n) { return String(x == null ? '' : x).replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n); }
    function cleanB(b) {
        if (!b || typeof b !== 'object' || !str(b.name, 40)) return null;
        var o = { name: str(b.name, 40), en: str(b.en, 60), slug: /^[a-z][a-z0-9]{1,11}$/.test(b.slug) && !/ffx|fxd/.test(b.slug) ? b.slug : 'brand', line: str(b.line, 80), key: hex(b.key) || '#111111', sub: hex(b.sub) || '', mix: {} };
        ['color', 'shape', 'type', 'space', 'motion'].forEach(function (k) { if (b.mix && /^[a-z]{2,12}$/.test(b.mix[k])) o.mix[k] = b.mix[k]; });
        if (b.logo) o.logo = b.logo;
        return o;
    }

    var BY = {}, CTL = {};
    P.forEach(function (p) { BY[p.id] = p; p.controls.forEach(function (c) { CTL[c.k] = c; c.part = p.id; }); });
    function pre(i) { return window.SFBanjang && SFBanjang.PRESETS[i] ? SFBanjang.code(SFBanjang.PRESETS[i][1]) : 'bj:hong'; }

    function defaults(b) {
        var o = { v: {}, t: {}, hide: [] };
        if (b) { o.b = b; o.hide = ['b-emoji']; }
        FLAT.forEach(function (c) { o.v['c.l.' + c[0]] = c[2]; o.v['c.d.' + c[0]] = c[3]; });
        Object.keys(CTL).forEach(function (k) { o.v[k] = CTL[k].def; });
        parts(o).forEach(function (p) { var n = b && PLAIN[p.id]; o.t[p.id] = { desc: n ? (typeof n === 'function' ? n(b) : n) : p.desc, dos: p.dos.slice(), donts: p.donts.slice() }; if (p.list) o.t[p.id].list = p.list.slice(); });
        return o;
    }
    function hex(x) { x = String(x || '').trim().toLowerCase(); if (/^#?[0-9a-f]{3}$/.test(x)) x = x.replace('#', '').replace(/./g, '$&$&'); return /^#?[0-9a-f]{6}$/.test(x) ? '#' + x.replace('#', '') : ''; }
    function cleanVal(k, x, d) {
        if (/^c\.[ld]\./.test(k)) return hex(x) || d;
        var c = CTL[k];
        if (!c) return d;
        if (c.type === 'num') { var n = Number(x); return x === '' || x == null || !isFinite(n) ? d : Math.min(c.max, Math.max(c.min, +n.toFixed(2))); }
        if (c.type === 'sw') return +x ? 1 : 0;
        return c.opts.some(function (o) { return o[0] === x; }) ? x : d;
    }
    function strs(a, d, n, len) { return Array.isArray(a) ? a.map(function (s) { return String(s).slice(0, len); }).filter(function (s) { return s.trim(); }).slice(0, n) : d; }
    function clean(doc) {
        var src = doc || {}, b = cleanB(src.b), d = defaults(b), o = { v: {}, t: {}, hide: [] };
        if (b) o.b = b;
        Object.keys(d.v).forEach(function (k) { o.v[k] = src.v && k in src.v ? cleanVal(k, src.v[k], d.v[k]) : d.v[k]; });
        Object.keys(d.t).forEach(function (id) {
            var a = (src.t || {})[id] || {}, b = d.t[id];
            o.t[id] = { desc: typeof a.desc === 'string' && a.desc.trim() ? a.desc.slice(0, 300) : b.desc, dos: strs(a.dos, b.dos, 8, 160), donts: strs(a.donts, b.donts, 8, 160) };
            if (b.list) o.t[id].list = strs(a.list, b.list, 12, 240);
        });
        o.hide = (Array.isArray(src.hide) ? src.hide : []).filter(function (id, i, a) { return BY[id] && id !== 'intro' && a.indexOf(id) === i; });
        return o;
    }

    function vn(k) { return k.replace(/\./g, '-'); }
    function shadow(val, n, m) { return '0 ' + val['sh.' + n + '.y'] + 'px ' + val['sh.' + n + '.b'] + 'px rgba(0, 0, 0, ' + Math.min(.8, val['sh.' + n + '.o'] / 100 * m).toFixed(3) + ')'; }
    function vars(doc, mode) {
        var val = doc.v, o = {}, m = mode === 'dark' ? 'd' : 'l', soft = val['soft.' + m] + '%';
        FLAT.forEach(function (c) { o[c[0]] = val['c.' + m + '.' + c[0]]; });
        o['point-fg'] = ink(o.point);
        if (doc.b) { o.brand = doc.b.key; o['brand-fg'] = ink(doc.b.key); o.sub = doc.b.sub || doc.b.key; o['sub-fg'] = ink(o.sub); }
        o['warn-fg'] = m === 'd' ? '#111111' : '#ffffff';
        ['point', 'good', 'plan', 'caution', 'warn'].forEach(function (n) {
            o[n + '-soft'] = 'color-mix(in srgb, ' + v(n) + ' ' + soft + ', ' + v('card') + ')';
            o[n + '-text'] = 'color-mix(in srgb, ' + v(n) + ' ' + (m === 'd' ? 78 : 70) + '%, ' + v('heading') + ')';
        });
        o['point-line'] = 'color-mix(in srgb, ' + v('point') + ' 26%, ' + v('card') + ')';
        ['raise', 'pop', 'modal'].forEach(function (n) { o['sh-' + n] = shadow(val, n, m === 'd' ? 3 : 1); });
        Object.keys(CTL).forEach(function (k) {
            var c = CTL[k], x = val[k], n = vn(k);
            if (/^(sh|soft|logo)\./.test(k) && k !== 'logo.tone') return;
            if (c.vars) { var e = c.vars(x); Object.keys(e).forEach(function (q) { o[q] = e[q]; }); return; }
            if (c.attr) return;
            if (c.type === 'num') o[n] = +(c.div ? x / c.div : x).toFixed(4) + (c.div && c.unit !== 'em' ? '' : c.unit);
            else if (c.type === 'sw') o[n] = x ? c.on : c.off;
            else if (c.type === 'fill') { o[n + '-bg'] = v(FILL[x][1]); o[n + '-fg'] = v(FILL[x][2]); o[n + '-line'] = v(FILL[x][3]); }
            else if (c.type === 'tone') { o[n] = v(x); o[n + '-fg'] = x === 'primary' ? v('primary-fg') : x === 'point' ? v('point-fg') : m === 'd' ? '#111111' : '#ffffff'; }
            else o[n] = c.css ? c.css[x] : x;
        });
        if (val['emoji.font'] !== 'toss') Object.keys(o).forEach(function (k) { if (/^font-/.test(k) && typeof o[k] === 'string') o[k] = o[k].replace('Tossface', EMOJI[val['emoji.font']][1]); });
        return o;
    }
    function block(o, ind) { return Object.keys(o).map(function (k) { return (ind || '    ') + '--ffx-' + k + ': ' + o[k] + ';'; }).join('\n'); }
    function css(doc, sel) {
        var l = vars(doc, 'light'), d = vars(doc, 'dark'), diff = {};
        Object.keys(d).forEach(function (k) { if (d[k] !== l[k] || /var\(/.test(d[k])) diff[k] = d[k]; });
        var s = sel || '.ffx';
        return s + ' {\n' + block(l) + '\n}\n\n' + s.split(',').map(function (x) { return x.trim() + '[data-mode="dark"]'; }).join(', ') + ' {\n' + block(diff) + '\n}\n';
    }
    function attrs(doc, mode) { return ' data-mode="' + (mode === 'dark' ? 'dark' : 'light') + '" data-badge="' + doc.v['badge.look'] + '" data-notice="' + doc.v['notice.look'] + '"'; }
    function ink(h) { return contrast(h, '#ffffff') >= 2.9 ? '#ffffff' : '#111111'; }
    var TOSS = 'https://cdn.jsdelivr.net/gh/toss/tossface/dist/tossface.css', PIX = 'https://super-fixer.github.io/ffixelface/ffixelface.css';
    function fontUrls(doc) { var f = FONTS[doc.v['font.body']], d = DISPLAY[doc.v['font.display']], l = [f[2]]; if (d[2] && l.indexOf(d[2]) < 0) l.push(d[2]); l.push(TOSS); if (doc.v['emoji.font'] === 'ffixelface') l.push(PIX); return l; }
    function faces(doc) { return (DISPLAY[doc.v['font.display']][3] || []).map(function (x) { return "@font-face {\n    font-family: '" + x[0] + "';\n    src: url('" + x[2] + "') format('" + x[3] + "');\n    font-weight: " + x[1] + ';\n    font-display: swap;\n}\n\n'; }).join(''); }
    function exportCss(doc) {
        return fontUrls(doc).map(function (u) { return '@import url("' + u + '");\n'; }).join('') + '\n' + faces(doc) + css(doc, '.ffx');
    }
    function exportJson(doc, version) {
        var o = { $schema: 'https://www.designtokens.org/schemas/2025.10/format.json', $description: (doc.b ? doc.b.name : 'ffixel') + ' ' + (version || ''), color: { light: {}, dark: {} }, token: {} };
        FLAT.forEach(function (c) { o.color.light[c[0]] = { $type: 'color', $value: doc.v['c.l.' + c[0]], $description: c[1] }; o.color.dark[c[0]] = { $type: 'color', $value: doc.v['c.d.' + c[0]], $description: c[1] }; });
        Object.keys(CTL).forEach(function (k) {
            var c = CTL[k], x = doc.v[k], e = { $description: BY[c.part].name + ' · ' + c.label };
            if (c.type === 'num' && c.unit === 'px') { e.$type = 'dimension'; e.$value = { value: x, unit: 'px' }; }
            else if (c.type === 'num' && c.unit === 'ms') { e.$type = 'duration'; e.$value = { value: x, unit: 'ms' }; }
            else if (c.type === 'num') { e.$type = 'number'; e.$value = c.div ? x / c.div : x; }
            else e.$value = c.type === 'sw' ? !!x : x;
            o.token[vn(k)] = e;
        });
        if (doc.b) { o.color.brand = { $type: 'color', $value: doc.b.key, $description: '브랜드 색' }; if (doc.b.sub) o.color.sub = { $type: 'color', $value: doc.b.sub, $description: '보조 색' }; }
        return JSON.stringify(o, null, 2);
    }

    function show(k, x) {
        if (/^c\./.test(k)) return String(x).toUpperCase();
        var c = CTL[k];
        if (!c) return String(x);
        if (c.type === 'num') return x + (c.show || (c.unit === 'em' ? '' : c.unit));
        if (c.type === 'sw') return x ? '켬' : '끔';
        var o = c.opts.filter(function (q) { return q[0] === x; })[0];
        return o ? o[1] : String(x);
    }
    function nameOf(k) {
        var m = /^c\.([ld])\.(.+)$/.exec(k);
        if (m) { var c = FLAT.filter(function (q) { return q[0] === m[2]; })[0]; return { part: 'color', label: (c ? c[1] : m[2]) + (m[1] === 'l' ? ' · 밝게' : ' · 어둡게') }; }
        return CTL[k] ? { part: CTL[k].part, label: (CTL[k].group && /^sh\./.test(k) ? CTL[k].group + ' ' : '') + CTL[k].label } : { part: 'intro', label: k };
    }
    function diff(a, b) {
        var out = [];
        Object.keys(b.v).forEach(function (k) { if (a.v[k] !== b.v[k]) { var n = nameOf(k); out.push({ k: k, part: n.part, label: n.label, a: show(k, a.v[k]), b: show(k, b.v[k]), color: /^c\./.test(k) }); } });
        Object.keys(b.t).forEach(function (id) {
            var x = a.t[id] || {}, y = b.t[id];
            if (x.desc !== y.desc) out.push({ k: 't.' + id + '.desc', part: id, label: '소개 글', a: x.desc, b: y.desc, text: true });
            [['dos', '이렇게 써요'], ['donts', '이건 피해요'], ['list', '본문 목록']].forEach(function (f) { if (y[f[0]] && JSON.stringify(x[f[0]] || []) !== JSON.stringify(y[f[0]])) out.push({ k: 't.' + id + '.' + f[0], part: id, label: f[1], a: (x[f[0]] || []).length + '줄', b: y[f[0]].length + '줄', text: true }); });
        });
        if (a.b && b.b) [['name', '이름'], ['en', '영문 이름'], ['slug', '짧은 이름'], ['line', '한 줄 소개'], ['key', '브랜드 색'], ['sub', '보조 색']].forEach(function (f) { if (a.b[f[0]] !== b.b[f[0]]) out.push({ k: 'b.' + f[0], part: 'b-story', label: f[1], a: a.b[f[0]], b: b.b[f[0]], color: f[0] === 'key' || f[0] === 'sub' }); });
        parts(b).forEach(function (p) { var x = a.hide.indexOf(p.id) >= 0, y = b.hide.indexOf(p.id) >= 0; if (x !== y) out.push({ k: 'hide.' + p.id, part: p.id, label: '웹에 보이기', a: x ? '숨김' : '보임', b: y ? '숨김' : '보임' }); });
        return out;
    }

    function rgb(h) { h = hex(h).slice(1); return [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
    function lum(h) { var a = rgb(h).map(function (x) { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
    function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }

    var GLYPH = { f: ['011', '100', '111', '100', '100', '100', '100'], i: ['o', '0', '1', '1', '1', '1', '1'], x: ['00000', '00000', '10001', '01010', '00100', '01010', '10001'], e: ['0000', '0000', '0110', '1001', '1111', '1000', '0111'], l: ['10', '10', '10', '10', '10', '10', '01'], a: ['0000', '0000', '0110', '0001', '0111', '1001', '0111'], c: ['0000', '0000', '0111', '1000', '1000', '1000', '0111'] };
    function mark(b, h, cls) {
        var g = b.logo || LOGO[b.slug] || {}, i = g.info || {};
        if (!g.main) return '<span class="fxd-mark fxd-mark--txt' + (cls ? ' ' + cls : '') + '" style="font-size:' + Math.round(h * .78) + 'px;line-height:' + h + 'px">' + esc(b.name) + '</span>';
        var flip = !g.dark && i.mono && !i.op && i.lum < .4, flat = i.mono && !i.op && i.lum > .75;
        return '<span class="fxd-mark fxd-mark--img' + (cls ? ' ' + cls : '') + (i.op || !i.mono ? ' is-full' : '') + (!g.dark && !i.mono && !i.op && i.low ? ' is-plate' : '') + '" style="--h:' + h + 'px" role="img" aria-label="' + esc(b.name) + '"><img class="is-l' + (flat ? ' is-dim' : '') + '" src="' + esc(g.main) + '" alt=""><img class="is-d' + (flip ? ' is-flip' : '') + '" src="' + esc(g.dark || g.main) + '" alt=""></span>';
    }
    function tile(b, h) {
        var g = b.logo || LOGO[b.slug] || {};
        if (g.symbol) return '<span class="fxd-mark fxd-mark--img" style="--h:' + h + 'px" role="img" aria-label="' + esc(b.name) + '"><img src="' + esc(g.symbol) + '" alt=""></span>';
        return '<span class="fxd-mark fxd-mark--tile" style="width:' + h + 'px;height:' + h + 'px;font-size:' + Math.round(h * .5) + 'px" role="img" aria-label="' + esc(b.name) + '">' + esc(b.name.slice(0, 1)) + '</span>';
    }
    function wordmark(doc, h, word) {
        if (doc.b) return mark(doc.b, h);
        var U = 10, g = doc.v['logo.gap'] / 100 * U, r = doc.v['logo.r'] / 100 * (U - g), x = 0, out = '';
        (word || 'ffixel').split('').forEach(function (ch) {
            var G = GLYPH[ch], w = G[0].length;
            G.forEach(function (row, y) { row.split('').forEach(function (c, i) { if (c !== '0') out += '<rect' + (c === 'o' ? ' class="fxd-dot" fill="var(--ffx-logo-tone)"' : '') + ' x="' + ((x + i) * U + g / 2) + '" y="' + (y * U + g / 2) + '" width="' + (U - g) + '" height="' + (U - g) + '" rx="' + r + '"/>'; }); });
            x += w + 1;
        });
        return '<svg class="fxd-mark" viewBox="0 0 ' + (x - 1) * U + ' 70" height="' + h + '" fill="currentColor" role="img" aria-label="' + (word || 'ffixel') + '" overflow="visible">' + out + '</svg>';
    }
    function symbol(doc, h) {
        if (doc.b) return tile(doc.b, h);
        var U = 10, g = doc.v['logo.gap'] / 100 * U, r = doc.v['logo.r'] / 100 * (U - g), out = '';
        ['0110o', '10000', '11100', '10000', '10000'].forEach(function (row, y) { row.split('').forEach(function (c, i) { if (c !== '0') out += '<rect' + (c === 'o' ? ' class="fxd-dot" fill="var(--ffx-logo-tone)"' : '') + ' x="' + (i * U + g / 2) + '" y="' + (y * U + g / 2) + '" width="' + (U - g) + '" height="' + (U - g) + '" rx="' + r + '"/>'; }); });
        return '<svg class="fxd-mark" viewBox="0 0 50 50" height="' + h + '" fill="currentColor" role="img" aria-label="ffixel" overflow="visible">' + out + '</svg>';
    }

    window.FFX = { PARTS: P, iconbtn: iconbtn, LOGO: LOGO, PIXEL: PIXEL, tile: tile, parts: parts, use: use, pf: pf, talk: talk, cleanB: cleanB, mark: mark, fontUrls: fontUrls, faces: faces, ink: ink, DISPLAY: DISPLAY, EMOJI: EMOJI, rgb: rgb, lum: lum, BY: BY, CTL: CTL, GROUPS: GROUPS, COLORS: COLORS, FLAT: FLAT, FONTS: FONTS, ICONS: ICONS, EASE: EASE, SCALE: SCALE,
        esc: esc, ic: ic, em: em, btn: btn, badge: badge, face: face, pre: pre, avatar: avatar, seg: seg, toggle: toggle, card: card, line: line, box: box, item: item, notice: notice,
        defaults: defaults, clean: clean, cleanVal: cleanVal, hex: hex, css: css, vars: vars, attrs: attrs, exportCss: exportCss, exportJson: exportJson, show: show, nameOf: nameOf, diff: diff, contrast: contrast, vn: vn, wordmark: wordmark, symbol: symbol };
})();
