(function () {
    var F = window.FFX, esc = F.esc, ic = F.ic, em = F.em;
    var V = function (n) { return 'var(--ffx-' + n + ')'; };
    var BREAKS = [['1280px', '오른쪽 정보 칸을 접어요'], ['900px', '옆 메뉴가 서랍으로 바뀌어요'], ['760px', '메뉴와 알림이 화면 폭에 맞춰져요'], ['640px', '두 줄 입력칸이 한 줄이 돼요']];
    var TYPES = [['t.display', '오늘도 반듯하게 고쳐 놨어요', 'display'], ['t.metric', '1,280,000', 'bold'], ['t.title', '화면 제목은 이렇게 보여요', 'strong'], ['t.page', '이 시안을 지울까요?', 'bold'], ['t.section', '오늘의 출동', 'bold'], ['t.body', '고칠 곳 세 군데를 찾았어요. 급한 것부터 살펴볼게요.', 'body'], ['t.caption', '고객에게 보이는 이름이에요', 'body'], ['t.micro', '2시간 전 · 읽음', 'body']];

    function pretty(html) {
        var t = html.replace(/<svg class="ffx-ic"[^>]*>.*?<\/svg>/g, '<svg class="ffx-ic">…</svg>').replace(/ data-no-autosave| data-fxd-\w+/g, '').replace(/></g, '>\n<').split('\n'), d = 0;
        return t.map(function (l) {
            var close = /^<\//.test(l), open = /^<[a-z]/.test(l) && !/<\/[a-z0-9]+>$/.test(l) && !/^<(input|hr|img|br)/.test(l);
            if (close) d = Math.max(0, d - 1);
            var o = '  '.repeat(d) + l;
            if (open) d++;
            return o;
        }).join('\n');
    }
    function hl(code) {
        return esc(code).replace(/(&lt;\/?)([a-z0-9]+)/g, '$1<i class="t">$2</i>').replace(/([a-z-]+)=(&quot;.*?&quot;)/g, '<i class="a">$1</i>=<i class="s">$2</i>').replace(/(--ffx-[a-z0-9-]+)/g, '<i class="a">$1</i>');
    }
    function code(text, name) { return '<div class="fxd-code"><div class="fxd-code__bar"><span>' + (name || 'HTML') + '</span><button type="button" data-fxd-copy="' + esc(text) + '">' + ic('copy') + '복사</button></div><pre tabindex="0"><code>' + hl(text) + '</code></pre></div>'; }
    function copyVar(n) { return '<button type="button" class="fxd-var" data-fxd-copy="var(--ffx-' + n + ')" data-tip="복사하기">--ffx-' + n + '</button>'; }
    function view(c, html, o) {
        o = o || {};
        var m = o.mode || c.mode;
        return '<div class="fxd-view ffx' + (o.flush ? ' is-flush' : '') + (o.cls ? ' ' + o.cls : '') + '"' + F.attrs(c.doc, m) + (o.mode ? ' data-fxd-pin' : '') + '>' + html + '</div>';
    }
    function stage(c, html, o) {
        o = o || {};
        return '<figure class="fxd-stage' + (o.big ? ' is-big' : '') + (o.cls ? ' ' + o.cls : '') + '">' + view(c, html, o) + (o.tools === false ? '' : '<figcaption><button type="button" data-fxd-flip aria-pressed="false">' + ic(c.mode === 'dark' ? 'sun' : 'moon') + '<span>' + (c.mode === 'dark' ? '밝게 보기' : '어둡게 보기') + '</span></button></figcaption>') + '</figure>';
    }
    function sec(id, title, desc, html) { return '<section class="fxd-sec" id="' + id + '"><header><h2><a href="#' + id + '" data-fxd-anchor="' + id + '">' + esc(title) + '</a></h2>' + (desc ? '<p>' + esc(desc) + '</p>' : '') + '</header>' + html + '</section>'; }
    function rows(c, list) { return '<div class="fxd-rows">' + list.map(function (r) { return '<div class="fxd-row"><div class="fxd-row__name"><b>' + r[0] + '</b><span>' + r[1] + '</span></div>' + view(c, r[2]) + '</div>'; }).join('') + '</div>'; }
    function specTable(c, p) {
        var list = p.controls.filter(function (x) { return !/^(soft|logo)\./.test(x.k); });
        if (!list.length) return '';
        return '<div class="fxd-spec" role="table" aria-label="' + esc(p.name) + ' 규격"><div class="fxd-spec__row is-head" role="row"><span role="columnheader">항목</span><span role="columnheader">값</span><span role="columnheader">토큰</span></div>' + list.map(function (x) {
            var val = c.doc.v[x.k], sw = x.type === 'fill' || x.type === 'tone' ? '<i class="fxd-dotc" style="background:' + (x.type === 'tone' ? V(val) : V(F.vn(x.k) + '-bg')) + '"></i>' : '';
            var name = /^sh\./.test(x.k) ? 'sh-' + x.k.split('.')[1] : F.vn(x.k) + (x.type === 'fill' ? '-bg' : '');
            return '<div class="fxd-spec__row" role="row"><span role="cell">' + (x.group && /^sh\./.test(x.k) ? esc(x.group) + ' · ' : '') + esc(x.label) + '</span><span role="cell"><b>' + sw + esc(F.show(x.k, val)) + '</b></span><span role="cell">' + (x.attr || x.vars ? '<em>모양 묶음</em>' : copyVar(name)) + '</span></div>';
        }).join('') + '</div>';
    }
    function rules(c, p) {
        var t = c.doc.t[p.id], a = t.dos, b = t.donts;
        if (!a.length && !b.length) return '';
        function col(ok, list, demo) { return '<div class="fxd-rule ' + (ok ? 'is-ok' : 'is-no') + '">' + (demo ? view(c, demo()) : '') + '<h3>' + ic(ok ? 'check' : 'close') + (ok ? '이렇게 써요' : '이건 피해요') + '</h3><ul>' + list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }
        return sec('rules', '사용 규칙', '', '<div class="fxd-rules">' + (a.length ? col(true, a, p.ok) : '') + (b.length ? col(false, b, p.no) : '') + '</div>');
    }
    function head(c, p) {
        var g = F.GROUPS.filter(function (x) { return x[0] === p.group; })[0];
        return '<header class="fxd-head"><p class="fxd-head__group">' + esc(g[1]) + '</p><h1>' + em(p.emoji) + esc(p.name) + '<small lang="en">' + esc(p.en) + '</small></h1><p class="fxd-head__desc">' + esc(c.doc.t[p.id].desc) + '</p></header>';
    }

    function component(c, p) {
        var h = sec('preview', '한눈에 보기', '', stage(c, p.hero(), { big: true, flush: p.flush }));
        if (p.rows) h += sec('kinds', '종류와 상태', '', rows(c, p.rows()));
        if (p.measure) h += sec('anatomy', '치수', '지금 정해진 값을 실제 부품에서 재서 그렸어요.', '<figure class="fxd-stage is-measure">' + view(c, p.hero(), { cls: 'fxd-measure' }) + '</figure>');
        var spec = specTable(c, p);
        if (spec) h += sec('spec', '규격', '토큰 이름을 누르면 복사돼요.', spec);
        h += rules(c, p);
        if (p.code) h += sec('code', '코드', 'ffixel.css를 불러온 뒤 그대로 붙여 넣어요.', code(pretty(p.code())));
        if (p.a11y.length) h += sec('a11y', '누구나 쓸 수 있게', '', '<ul class="fxd-a11y">' + p.a11y.map(function (x) { return '<li>' + ic('check') + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul>');
        return h;
    }
    function pattern(c, p) {
        return sec('preview', '한눈에 보기', '토큰과 부품을 바꾸면 이 화면도 함께 바뀌어요.', stage(c, p.hero(), { big: true, cls: 'is-pattern' })) +
            sec('uses', '들어간 부품', '', '<div class="fxd-links">' + p.uses.filter(function (id) { return c.doc.hide.indexOf(id) < 0; }).map(function (id) { return link(c, id); }).join('') + '</div>') + rules(c, p);
    }
    function link(c, id) { var p = F.BY[id]; return '<a class="fxd-link" href="' + c.href(id) + '" data-fxd-go="' + id + '">' + em(p.emoji) + '<span><b>' + esc(p.name) + '</b><small>' + esc(p.en) + '</small></span>' + ic('chevron-right') + '</a>'; }

    var K = {};
    K.intro = function (c, p) {
        var d = c.doc, n = F.PARTS.filter(function (x) { return x.hero && x.group !== 'pattern' && d.hide.indexOf(x.id) < 0; }).length, first = (c.versions || [])[0];
        var groups = [['base', '🎨', '기초', '색, 글자, 간격처럼 모든 것의 바탕', 'color'], ['action', '🧰', '부품 ' + n + '개', '눌러 보고 코드까지 가져가는 부품', 'button'], ['pattern', '🏠', '화면 패턴', '부품을 모아 만든 완성된 화면', 'p-dash']];
        return '<section class="fxd-hero"><div class="fxd-hero__txt"><h1 class="fxd-hero__mark">' + F.wordmark(d, 84) + '</h1><p class="fxd-hero__line">어긋난 픽셀 하나까지<br>반듯하게 고쳐요.</p><p class="fxd-hero__desc">' + esc(d.t.intro.desc) + '</p><div class="fxd-hero__act"><a class="ffx-btn ffx-btn--primary ffx-btn--lg" href="' + c.href('color') + '" data-fxd-go="color">둘러보기</a><a class="ffx-btn ffx-btn--line ffx-btn--lg" href="' + c.href('use') + '" data-fxd-go="use">가져다 쓰기</a></div></div><div class="fxd-hero__who">' + F.face(F.pre(2), 200) + '</div></section>' +
            '<div class="fxd-doors">' + groups.filter(function (g) { return d.hide.indexOf(g[4]) < 0; }).map(function (g) { return '<a class="fxd-door" href="' + c.href(g[4]) + '" data-fxd-go="' + g[4] + '">' + em(g[1]) + '<b>' + g[2] + '</b><span>' + g[3] + '</span></a>'; }).join('') + '</div>' +
            sec('sheet', '한 장으로 보기', '지금 버전의 부품이 함께 놓인 모습이에요. 직접 눌러 보세요.', '<figure class="fxd-stage is-pattern">' + view(c, sheet()) + '<figcaption><button type="button" data-fxd-flip aria-pressed="false">' + ic(c.mode === 'dark' ? 'sun' : 'moon') + '<span>' + (c.mode === 'dark' ? '밝게 보기' : '어둡게 보기') + '</span></button></figcaption></figure>') +
            (first && d.hide.indexOf('changelog') < 0 ? sec('latest', '가장 최근 버전', '', logItem(c, first) + '<p class="fxd-more"><a href="' + c.href('changelog') + '" data-fxd-go="changelog">모든 변경 보기</a></p>') : '');
    };
    function sheet() {
        var P = F.BY;
        return '<div class="fxd-sheet"><div>' + P.card.hero() + '<div class="ffx-card" style="padding:' + V('card-pad') + '"><div class="fxd-stack">' + F.line(F.btn('저장하기', 'primary') + F.btn('미리 보기', 'line') + F.btn('취소', 'ghost')) + F.seg(['전체', '진행 중', '완료'], 1) + P.badge.hero() + '</div></div></div><div><div class="ffx-card" style="padding:' + V('card-pad') + '"><div class="fxd-stack" style="gap:16px">' + P.input.hero() + P.check.hero() + P.slider.hero() + F.toggle('다크 모드', true) + '</div></div>' + P.toast.hero() + '</div><div>' + P.list.hero() + P.chip.hero() + P.notice.hero() + '</div></div>';
    }
    K.principles = function (c, p) {
        return '<ol class="fxd-prin">' + c.doc.t[p.id].list.map(function (x) { var a = x.split('|'); return '<li><h2>' + esc(a[0]) + '</h2><p>' + esc(a.slice(1).join('|')) + '</p></li>'; }).join('') + '</ol>';
    };
    K.use = function (c) {
        var url = c.cssUrl || 'https://…/ffixel/ffixel.css';
        return sec('install', '1. 불러오기', 'head 안에 한 줄만 넣어요.', code('<link rel="stylesheet" href="' + url + '">')) +
            sec('wrap', '2. 감싸기', '이 안에 있는 모든 것이 ffixel 모양이 돼요. 어두운 화면은 data-mode만 바꿔요.', code('<div class="ffx" data-mode="light">\n  <button class="ffx-btn ffx-btn--primary">저장하기</button>\n</div>')) +
            sec('token', '3. 값 꺼내 쓰기', '새로 만드는 부품도 토큰으로 칠하면 함께 바뀌어요.', code('.my-card {\n  padding: var(--ffx-sp-group);\n  border: 1px solid var(--ffx-line);\n  border-radius: var(--ffx-r-md);\n  background: var(--ffx-card);\n  color: var(--ffx-base);\n}', 'CSS')) +
            sec('files', '파일로 받기', '디자인 도구나 AI에게 넘길 때 써요.', '<div class="fxd-files">' + [['css', '🎨', 'ffixel.css', '토큰과 부품 전체'], ['json', '🧾', 'tokens.json', '디자인 토큰 표준 형식'], ['md', '🤖', 'ffixel.md', 'AI가 읽기 좋은 설명서']].map(function (f) { return '<button type="button" class="fxd-file" data-fxd-file="' + f[0] + '">' + em(f[1]) + '<span><b>' + f[2] + '</b><small>' + f[3] + '</small></span>' + ic('download') + '</button>'; }).join('') + '</div>');
    };
    function logItem(c, v) {
        var by = {}, list = v.changes || [];
        list.forEach(function (x) { (by[x.part] = by[x.part] || []).push(x); });
        return '<article class="fxd-log"><div class="fxd-log__side"><b>v' + esc(v.version) + '</b><time>' + esc(String(v.created_at || '').slice(0, 10).replace(/-/g, '. ')) + '</time></div><div class="fxd-log__body"><h3>' + esc(v.note || '이름 없는 버전') + '</h3>' + (list.length ? '<ul>' + Object.keys(by).slice(0, 12).map(function (id) { var p = F.BY[id]; return '<li><b>' + (p ? esc(p.name) : esc(id)) + '</b>' + by[id].slice(0, 5).map(function (x) { return '<span>' + esc(x.label) + (x.text ? '을 고쳤어요' : ' <s>' + esc(x.a) + '</s> → ' + (x.color ? '<i class="fxd-dotc" style="background:' + esc(F.hex(x.b) || 'none') + '"></i>' : '') + '<em>' + esc(x.b) + '</em>') + '</span>'; }).join('') + (by[id].length > 5 ? '<span>그 밖에 ' + (by[id].length - 5) + '개</span>' : '') + '</li>'; }).join('') + '</ul>' : '<p>처음 만든 버전이에요.</p>') + '</div></article>';
    }
    K.changelog = function (c) { var v = c.versions || []; return v.length ? '<div class="fxd-logs">' + v.map(function (x) { return logItem(c, x); }).join('') + '</div>' : '<p class="fxd-note">아직 저장한 버전이 없어요.</p>'; };
    K.color = function (c, p) {
        var d = c.doc.v;
        var tiles = F.COLORS.map(function (g) { return '<div class="fxd-cgroup"><h3>' + g[0] + '</h3><div class="fxd-swatches">' + g[1].map(function (x) {
            return '<div class="fxd-sw"><div class="fxd-sw__pair">' + ['l', 'd'].map(function (m) { var h = d['c.' + m + '.' + x[0]]; return '<button type="button" style="background:' + h + ';color:' + (F.contrast(h, '#ffffff') > 3.2 ? '#fff' : '#111') + '" data-fxd-copy="' + h.toUpperCase() + '" aria-label="' + x[1] + ' ' + (m === 'l' ? '밝게' : '어둡게') + ' ' + h + ' 복사"><span>' + h.toUpperCase() + '</span></button>'; }).join('') + '</div><div class="fxd-sw__txt"><b>' + x[1] + '</b><small>' + x[4] + '</small>' + copyVar(x[0]) + '</div></div>';
        }).join('') + '</div></div>'; }).join('');
        var pairs = [['heading', 'card', '제목 / 카드', 4.5], ['base', 'card', '본문 / 카드', 4.5], ['secondary', 'card', '보조 / 카드', 4.5], ['mute', 'card', '흐림 / 카드', 3], ['primary-fg', 'primary', '주 버튼 글자', 4.5], ['point', 'card', '포인트 / 카드', 3], ['good', 'card', '완료 / 카드', 3], ['warn', 'card', '위험 / 카드', 3]];
        var table = '<div class="fxd-contrast">' + pairs.map(function (x) { return '<div><b>' + x[2] + '</b>' + ['l', 'd'].map(function (m) { var a = d['c.' + m + '.' + x[0]], b = d['c.' + m + '.' + x[1]], r = F.contrast(a, b); return '<span class="fxd-cc" style="background:' + b + ';color:' + a + '">가나다</span><span class="fxd-cv ' + (r >= x[3] ? 'is-ok' : 'is-low') + '">' + r.toFixed(1) + (r >= x[3] ? '' : ' 낮아요') + '</span>'; }).join('') + '</div>'; }).join('') + '</div>';
        var softs = F.line(['point', 'good', 'plan', 'caution', 'warn'].map(function (n) { return '<span class="fxd-soft" style="background:' + V(n + '-soft') + ';color:' + V(n + '-text') + '">' + F.FLAT.filter(function (q) { return q[0] === n; })[0][1] + '</span>'; }).join(''));
        return sec('ratio', '쓰는 비율', '화면 대부분은 무채색이에요. 그래서 색이 보이면 바로 눈이 가요.', '<div class="fxd-ratio" role="img" aria-label="무채색 92, 상태 색 5, 포인트 3"><span style="flex:92;background:' + V('card') + ';color:' + V('heading') + '">무채색 92</span><span style="flex:5;background:' + V('plan') + '"></span><span style="flex:3;background:' + V('point') + '"></span></div><p class="fxd-ratio__key"><span><i style="background:' + V('plan') + '"></i>상태 색 5</span><span><i style="background:' + V('point') + '"></i>포인트 3</span></p>') +
            sec('palette', '모든 색', '왼쪽이 밝은 화면, 오른쪽이 어두운 화면이에요. 누르면 값을 복사해요.', tiles) +
            sec('soft', '옅은 바탕', '상태 색을 카드에 옅게 섞어 만들어요. 글자는 자동으로 더 진해져요.', '<div class="fxd-rows">' + [['light', '밝은 화면', d['soft.l']], ['dark', '어두운 화면', d['soft.d']]].map(function (x) { return '<div class="fxd-row"><div class="fxd-row__name"><b>' + x[1] + '</b><span>' + x[2] + '% 섞기</span></div>' + view(c, softs, { mode: x[0] }) + '</div>'; }).join('') + '</div>') +
            sec('contrast', '읽기 쉬운지', '읽는 글자는 4.5, 큰 글자와 아이콘은 3 이상이어야 해요. 앞이 밝게, 뒤가 어둡게예요.', table) + rules(c, p);
    };
    K.type = function (c, p) {
        var d = c.doc.v;
        return sec('family', '글꼴', '', '<div class="fxd-fams"><div><span style="font-family:' + V('font-display') + '">반장</span><b>' + (d['font.display'] === 'hs' ? 'HS굴토끼' : F.FONTS[d['font.body']][0]) + '</b><small>로고 옆, 인사말처럼 브랜드가 말할 때만</small></div><div><span style="font-family:' + V('font-body') + ';font-weight:' + V('w-bold') + '">가나다 Aa 123</span><b>' + F.FONTS[d['font.body']][0] + '</b><small>그 밖의 모든 글자</small></div></div>') +
            sec('scale', '여덟 단계', '', '<div class="fxd-types">' + TYPES.map(function (t) { var x = F.CTL[t[0]]; return '<div><div class="fxd-types__k"><b>' + x.label + '</b><span>' + d[t[0]] + 'px</span>' + copyVar(F.vn(t[0])) + '</div><p style="font-size:' + V(F.vn(t[0])) + ';' + (t[2] === 'display' ? 'font-family:' + V('font-display') + ';font-weight:400' : 'font-weight:' + V('w-' + t[2])) + '">' + t[1] + '</p></div>'; }).join('') + '</div>') +
            sec('weight', '굵기', '', '<div class="fxd-weights">' + [['w.body', '읽는 글'], ['w.strong', '화면 제목, 선택한 메뉴'], ['w.bold', '카드 제목, 목록 이름']].map(function (w) { return '<div><p style="font-weight:' + V(F.vn(w[0])) + '">반듯한 글자</p><b>' + d[w[0]] + '</b><small>' + w[1] + '</small></div>'; }).join('') + '</div>') +
            sec('spec', '규격', '', specTable(c, p)) + rules(c, p);
    };
    K.space = function (c, p) {
        var d = c.doc.v;
        return sec('scale', '다섯 단계', '', '<div class="fxd-spaces">' + p.controls.map(function (x) { return '<div><i style="width:' + Math.max(1, d[x.k]) + 'px"></i><b>' + d[x.k] + 'px</b><span>' + x.label + '</span>' + copyVar(F.vn(x.k)) + '</div>'; }).join('') + '</div>') +
            sec('apply', '이렇게 쌓여요', '같은 묶음은 가깝게, 다른 묶음은 멀게 놓아요.', '<figure class="fxd-stage">' + view(c, '<div class="fxd-nest"><div><b>묶음 사이 ' + d['sp.block'] + '</b><div class="fxd-nest__in"><span>항목</span><em>' + d['sp.item'] + '</em><span>항목</span><em>' + d['sp.item'] + '</em><span>항목</span></div></div><div><b>묶음 안 ' + d['sp.group'] + '</b><div class="fxd-nest__in"><span>항목</span><em>' + d['sp.item'] + '</em><span>항목</span></div></div></div>') + '</figure>') + rules(c, p);
    };
    K.radius = function (c, p) {
        return sec('scale', '단계', '', '<div class="fxd-radii">' + [['없음', '0', '화면 끝에 붙는 것'], ['작게', V('r-sm'), '체크 칸, 작은 조각', 'r-sm', 'r.sm'], ['기본', V('r-md'), '버튼, 입력칸, 카드', 'r-md', 'r.md'], ['크게', V('r-lg'), '떠 있는 창', 'r-lg', 'r.lg'], ['둥글게', '88px', '숫자, 스위치, 아바타']].map(function (r) { return '<div><i style="border-radius:' + r[1] + ' 0 0 0"></i><b>' + r[0] + (r[4] ? ' ' + c.doc.v[r[4]] + 'px' : '') + '</b><small>' + r[2] + '</small>' + (r[3] ? copyVar(r[3]) : '') + '</div>'; }).join('') + '</div>') +
            sec('apply', '함께 놓았을 때', '', stage(c, '<div class="fxd-stack">' + F.card('같은 모서리', '<div class="fxd-stack">' + '<input class="ffx-input" value="홈반장 상점" aria-label="예시 입력칸">' + F.line(F.btn('저장하기', 'primary') + F.btn('취소', 'line') + F.badge('완료', 'good')) + '</div>') + '</div>')) + rules(c, p);
    };
    K.shadow = function (c, p) {
        return sec('scale', '세 단계', '', stage(c, '<div class="fxd-shadows">' + [['raise', '살짝', '선택한 칸'], ['pop', '떠 있음', '메뉴, 토스트'], ['modal', '맨 위', '확인 창']].map(function (s) { return '<div style="box-shadow:' + V('sh-' + s[0]) + '"><b>' + s[1] + '</b><small>' + s[2] + '</small></div>'; }).join('') + '</div>', { big: true })) + sec('spec', '규격', '어두운 화면에서는 같은 그림자를 세 배 진하게 써요.', specTable(c, p)) + rules(c, p);
    };
    K.motion = function (c, p) {
        var d = c.doc.v;
        return sec('play', '직접 보기', '누르면 점이 움직여요.', '<div class="fxd-motions">' + [['d.fast', '누름, 체크'], ['d.base', '색, 선, 흐려짐'], ['d.slide', '나눔 탭, 펼침']].map(function (m) { return '<button type="button" data-fxd-play="' + d[m[0]] + '"><span class="fxd-track"><i></i></span><b>' + F.CTL[m[0]].label + '</b><small>' + d[m[0]] + 'ms · ' + m[1] + '</small></button>'; }).join('') + '</div>') +
            sec('curve', '멈추는 느낌', '', '<div class="fxd-curve">' + curve(F.EASE[d.ease][1]) + '<div><b>' + F.EASE[d.ease][0] + '</b><p>' + esc(F.EASE[d.ease][1] === 'ease-in-out' ? 'cubic-bezier(.42,0,.58,1)' : F.EASE[d.ease][1]) + '</p>' + copyVar('ease') + '</div></div>') + sec('spec', '규격', '', specTable(c, p)) + rules(c, p);
    };
    function curve(e) { var m = /\(([^)]+)\)/.exec(e), a = m ? m[1].split(',').map(Number) : [.42, 0, .58, 1]; return '<svg viewBox="-10 -40 120 160" aria-hidden="true"><path d="M0 100H100M0 100V0" class="g"/><path d="M0 100L' + a[0] * 100 + ' ' + (100 - a[1] * 100) + 'M100 0L' + a[2] * 100 + ' ' + (100 - a[3] * 100) + '" class="h"/><path d="M0 100C' + [a[0] * 100, 100 - a[1] * 100, a[2] * 100, 100 - a[3] * 100, 100, 0].join(' ') + '" class="c"/><circle cx="' + a[0] * 100 + '" cy="' + (100 - a[1] * 100) + '" r="3"/><circle cx="' + a[2] * 100 + '" cy="' + (100 - a[3] * 100) + '" r="3"/></svg>'; }
    K.icon = function (c, p) {
        var names = Object.keys(F.ICONS);
        return sec('line', '선 아이콘 ' + names.length + '개', '버튼과 메뉴 안에 써요. 누르면 SVG를 복사해요.', '<div class="fxd-icons">' + names.map(function (n) { return '<button type="button" data-fxd-copy="' + esc('<svg class="ffx-ic" viewBox="0 0 24 24" aria-hidden="true">' + F.ICONS[n] + '</svg>') + '">' + ic(n) + '<span>' + n + '</span></button>'; }).join('') + '</div>') +
            sec('emoji', '이모지', '제목과 목록 앞에서 성격을 보여 줘요. 글꼴은 토스페이스예요.', rows(c, [['제목 앞', '바탕 없이 하나', '<h3 class="ffx-card__title">' + em('🛠️') + '오늘의 출동</h3>'], ['목록 앞', '회색 칸 안에', '<ul class="ffx-list" style="width:min(320px,100%)">' + F.item('🎨', '배너 시안 확인', '디자인 반장') + '</ul>']])) + sec('spec', '규격', '', specTable(c, p)) + rules(c, p);
    };
    K.layout = function (c, p) {
        var d = c.doc.v, W = d['lay.side'] + d['lay.max'] + d['lay.gutter'] * 2, k = 100 / W;
        return sec('frame', '뼈대', '실제 비율대로 줄여 그렸어요.', '<div class="fxd-frame" style="--s:' + (d['lay.side'] * k).toFixed(2) + '%;--t:' + (d['lay.top'] / 9).toFixed(1) + '%;--g:' + (d['lay.gutter'] * k).toFixed(2) + '%"><div class="s"><b>옆 메뉴</b><span>' + d['lay.side'] + '</span></div><div class="m"><div class="t"><b>위 막대</b><span>' + d['lay.top'] + '</span></div><div class="b"><b>본문</b><span>최대 ' + d['lay.max'] + ' · 여백 ' + d['lay.gutter'] + '</span></div></div></div>') +
            sec('breaks', '화면이 좁아지면', '', '<div class="fxd-spec"><div class="fxd-spec__row is-head is-two"><span>폭</span><span>바뀌는 것</span></div>' + BREAKS.map(function (b) { return '<div class="fxd-spec__row is-two"><span><b>' + b[0] + ' 아래</b></span><span>' + b[1] + '</span></div>'; }).join('') + '</div>') + sec('spec', '규격', '', specTable(c, p)) + rules(c, p);
    };
    K.logo = function (c, p) {
        var d = c.doc;
        function tile(cls, mode, html, name, kind) { return '<figure class="fxd-logo ' + cls + '">' + view(c, html, { mode: mode }) + '<figcaption><span>' + name + '</span><button type="button" data-fxd-svg="' + kind + '" data-mode="' + (mode || 'light') + '">' + ic('download') + 'SVG</button></figcaption></figure>'; }
        return sec('mark', '이름 로고', '점을 누르면 다시 끼워져요.', tile('is-wide', '', F.wordmark(d, 96), '기본', 'word')) + sec('kinds', '쓰임', '', '<div class="fxd-logos">' + tile('', 'light', F.symbol(d, 72), '작은 자리', 'symbol') + tile('', 'dark', F.symbol(d, 72), '어두운 바탕', 'symbol') + tile('', 'dark', F.wordmark(d, 40), '어두운 바탕 이름 로고', 'word') + '</div>') +
            sec('space', '비워 둘 자리', '둘레에 점 두 칸만큼 아무것도 두지 않아요.', '<figure class="fxd-stage">' + view(c, '<div class="fxd-clear">' + F.wordmark(d, 56) + '</div>') + '</figure>') + rules(c, p);
    };
    K.character = function (c, p) {
        var B = window.SFBanjang;
        return sec('main', '홈반장', '가장 앞에 서는 얼굴이에요.', '<div class="fxd-ban"><div class="fxd-ban__main">' + F.face('bj:hong', 220) + '</div><div class="fxd-ban__txt"><blockquote>어디가 불편하세요?<br>제가 고쳐 놓을게요.</blockquote><p>동네에 한 명씩 있던, 뭐든 뚝딱 고쳐 주는 반장님이에요. 말은 짧지만 손이 빠르고, 끝나면 꼭 알려 줘요.</p></div></div>') +
            (B ? sec('team', '반장들', '맡은 일에 따라 옷과 도구가 달라요.', '<div class="fxd-team">' + B.PRESETS.map(function (x, i) { return '<figure>' + F.face(F.pre(i), 96) + '<figcaption>' + esc(x[0]) + '</figcaption></figure>'; }).join('') + '</div>') : '') + rules(c, p);
    };
    K.voice = function (c, p) {
        return sec('pairs', '바꿔 말하기', '', '<div class="fxd-voice">' + c.doc.t[p.id].list.map(function (x) { var a = x.split('|'); return '<div><p><s>' + esc(a[0]) + '</s></p>' + ic('chevron-right') + '<p><b>' + esc(a.slice(1).join('|')) + '</b></p></div>'; }).join('') + '</div>') + rules(c, p);
    };

    function page(id, c) {
        var p = F.BY[id] || F.BY.intro;
        c.href = c.href || function (x) { return '#' + x; };
        return '<article class="fxd" data-part="' + p.id + '">' + (p.kind === 'intro' ? '' : head(c, p)) + (p.kind ? K[p.kind](c, p) : p.group === 'pattern' ? pattern(c, p) : component(c, p)) + '</article>';
    }
    function toc(root) { return [].map.call(root.querySelectorAll('.fxd-sec'), function (s) { return [s.id, s.querySelector('h2').textContent]; }); }

    function thumb(seg, jump) {
        var on = seg.querySelector('.is-on');
        if (!on || !on.offsetWidth) return;
        var t = seg.querySelector('.ffx-seg__thumb');
        if (!t) { t = document.createElement('span'); t.className = 'ffx-seg__thumb'; seg.insertBefore(t, seg.firstChild); jump = true; }
        [].forEach.call(seg.querySelectorAll('button'), function (b) { b.classList.add('has-thumb'); });
        if (jump) t.style.transition = 'none';
        t.style.width = on.offsetWidth + 'px';
        t.style.transform = 'translateX(' + on.offsetLeft + 'px)';
        if (jump) { void t.offsetWidth; t.style.transition = ''; }
    }
    function measure(root, doc) {
        var box = root.querySelector('.fxd-measure'), art = root.querySelector('[data-part]');
        if (!box || !art) return;
        var p = F.BY[art.getAttribute('data-part')], el = box.querySelector(p.measure), old = box.querySelector('.fxd-ink');
        if (old) old.remove();
        if (!el) return;
        var b = box.getBoundingClientRect(), r = el.getBoundingClientRect(), s = getComputedStyle(el), k = r.width / (el.offsetWidth || r.width) || 1, x = r.left - b.left, y = r.top - b.top, w = r.width, h = r.height;
        var f = function (n) { return Math.round(parseFloat(n) * 10) / 10 || 0; }, pd = [f(s.paddingTop), f(s.paddingRight), f(s.paddingBottom), f(s.paddingLeft)], bw = [f(s.borderTopWidth), f(s.borderRightWidth), f(s.borderBottomWidth), f(s.borderLeftWidth)], o = '';
        function z(l, t, ww, hh, cls, txt) { if (ww > 0 && hh > 0) o += '<i class="' + cls + '" style="left:' + l + 'px;top:' + t + 'px;width:' + ww + 'px;height:' + hh + 'px">' + (txt ? '<em>' + txt + '</em>' : '') + '</i>'; }
        var x0 = x + bw[3], y0 = y + bw[0], w0 = w - bw[1] - bw[3], h0 = h - bw[0] - bw[2];
        if (pd[3] >= 2) z(x0, y0, pd[3], h0, 'z is-l', pd[3]);
        if (pd[1] >= 2) z(x0 + w0 - pd[1], y0, pd[1], h0, 'z is-r', pd[1]);
        if (pd[0] >= 2) z(x0 + pd[3], y0, w0 - pd[1] - pd[3], pd[0], 'z is-t', pd[0] >= 12 ? pd[0] : '');
        if (pd[2] >= 2) z(x0 + pd[3], y0 + h0 - pd[2], w0 - pd[1] - pd[3], pd[2], 'z is-b', pd[2] >= 12 ? pd[2] : '');
        var kids = [].filter.call(el.children, function (n) { return n.offsetWidth && getComputedStyle(n).position !== 'absolute'; });
        if (/flex/.test(s.display) && s.flexDirection === 'row') kids.slice(1).forEach(function (n, i) { var a = kids[i].getBoundingClientRect(), c = n.getBoundingClientRect(), g = c.left - a.right; if (g >= 3 && g < 40) z(a.right - b.left, y0 + pd[0], g, h0 - pd[0] - pd[2], 'z is-gap', ''); });
        o += '<i class="ln" style="left:' + (x - 21) + 'px;top:' + y + 'px;height:' + h + 'px"><em>' + Math.round(h * 10) / 10 + '</em></i><i class="ln is-x" style="left:' + x + 'px;top:' + (y - 15) + 'px;width:' + w + 'px"><em>' + Math.round(w * 10) / 10 + '</em></i>';
        var ink = document.createElement('div');
        ink.className = 'fxd-ink'; ink.setAttribute('aria-hidden', 'true'); ink.innerHTML = o;
        box.appendChild(ink);
    }
    function after(root, doc) { [].forEach.call(root.querySelectorAll('.ffx-seg'), function (s) { thumb(s, true); }); measure(root, doc); }
    function setMode(root, mode) {
        [].forEach.call(root.querySelectorAll('.fxd-view:not([data-fxd-pin])'), function (n) { n.setAttribute('data-mode', mode); });
        [].forEach.call(root.querySelectorAll('[data-fxd-flip]'), function (n) { n.setAttribute('aria-pressed', 'false'); n.innerHTML = ic(mode === 'dark' ? 'sun' : 'moon') + '<span>' + (mode === 'dark' ? '밝게 보기' : '어둡게 보기') + '</span>'; });
    }
    function calm() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
    function fix(svg) {
        var d = svg && svg.querySelector('.fxd-dot');
        if (!d || !d.animate || calm()) return;
        d.style.transformBox = 'fill-box'; d.style.transformOrigin = 'center';
        d.animate([{ transform: 'translate(9px,-26px) rotate(38deg)', offset: 0 }, { transform: 'translate(9px,-26px) rotate(30deg)', offset: .3 }, { transform: 'translate(0,2px) rotate(0)', offset: .62, easing: 'ease-out' }, { transform: 'translate(0,-5px)', offset: .78, easing: 'ease-in' }, { transform: 'none', offset: 1 }], { duration: 1100, easing: 'cubic-bezier(.5,0,.7,1)' });
    }
    function copy(t, o) {
        function done() { o.toast('📋', '복사했어요'); }
        function old() { var a = document.createElement('textarea'); a.value = t; a.setAttribute('data-no-autosave', ''); a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); done(); } catch (x) { o.toast('⚠️', '복사하지 못했어요. 직접 선택해서 복사해 주세요'); } a.remove(); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, old); else old();
    }
    function save(name, text, type) { var a = document.createElement('a'), u = URL.createObjectURL(new Blob([text], { type: type })); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }
    function file(kind, o) {
        var d = o.doc(), ver = o.version ? o.version() : '';
        if (kind === 'json') return save('ffixel-tokens.json', F.exportJson(d, ver), 'application/json');
        if (kind === 'md') return save('ffixel.md', markdown(d, ver), 'text/markdown');
        fetch(o.kitUrl).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (k) { save('ffixel.css', F.exportCss(d) + '\n' + k, 'text/css'); }).catch(function () { o.toast('⚠️', '파일을 만들지 못했어요. 잠시 뒤에 다시 해 주세요'); });
    }
    function bind(root, o) {
        root.addEventListener('click', function (e) {
            var t = e.target, b;
            if ((b = t.closest('[data-fxd-noop]'))) { e.preventDefault(); return; }
            if ((b = t.closest('[data-fxd-go]'))) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); o.go(b.getAttribute('data-fxd-go')); return; }
            if ((b = t.closest('[data-fxd-copy]'))) { copy(b.getAttribute('data-fxd-copy'), o); return; }
            if ((b = t.closest('[data-fxd-anchor]'))) { e.preventDefault(); o.anchor(b.getAttribute('data-fxd-anchor')); return; }
            if ((b = t.closest('[data-fxd-file]'))) { file(b.getAttribute('data-fxd-file'), o); return; }
            if ((b = t.closest('[data-fxd-flip]'))) {
                var view = b.closest('figure').querySelector('.fxd-view'), dark = view.getAttribute('data-mode') !== 'dark';
                view.setAttribute('data-mode', dark ? 'dark' : 'light');
                b.setAttribute('aria-pressed', 'true');
                b.innerHTML = ic(dark ? 'sun' : 'moon') + '<span>' + (dark ? '밝게 보기' : '어둡게 보기') + '</span>';
                return;
            }
            if ((b = t.closest('[data-fxd-svg]'))) {
                var d = o.doc(), mode = b.getAttribute('data-mode'), vs = F.vars(d, mode), tone = /--ffx-([a-z-]+)/.exec(vs['logo-tone'])[1], sv = b.getAttribute('data-fxd-svg') === 'word' ? F.wordmark(d, 70) : F.symbol(d, 50);
                save('ffixel-' + b.getAttribute('data-fxd-svg') + '.svg', sv.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/currentColor/g, vs.heading).replace(/var\(--ffx-logo-tone\)/g, vs[tone]).replace(/ class="[^"]*"/g, ''), 'image/svg+xml');
                return;
            }
            if ((b = t.closest('[data-fxd-play]'))) {
                var dot = b.querySelector('i'), w = b.querySelector('.fxd-track').clientWidth - 14, on = b.classList.toggle('is-end');
                dot.animate([{ transform: 'translateX(' + (on ? 0 : w) + 'px)' }, { transform: 'translateX(' + (on ? w : 0) + 'px)' }], { duration: +b.getAttribute('data-fxd-play'), easing: F.EASE[o.doc().v.ease][1], fill: 'forwards' });
                return;
            }
            if ((b = t.closest('.fxd-mark'))) { fix(b); return; }
            if (!t.closest('.fxd-view')) return;
            if ((b = t.closest('.ffx-seg button, .ffx-pages button, .ffx-nav__item'))) {
                var box = b.closest('.ffx-seg, .ffx-pages, .ffx-nav'), tab = box.classList.contains('ffx-seg');
                [].forEach.call(box.querySelectorAll('button'), function (x) { x.classList.toggle('is-on', x === b); if (tab) x.setAttribute('aria-selected', x === b); else if (x === b) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
                if (tab) thumb(box);
                return;
            }
            if ((b = t.closest('.ffx-chip'))) { b.setAttribute('aria-pressed', b.classList.toggle('is-on')); }
        });
        root.addEventListener('keydown', function (e) {
            var b = e.target.closest && e.target.closest('.fxd-view .ffx-seg button');
            if (!b || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
            var all = [].slice.call(b.parentNode.querySelectorAll('button')), n = all[(all.indexOf(b) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
            e.preventDefault(); n.click(); n.focus();
        });
        root.addEventListener('input', function (e) {
            if (!e.target.classList.contains('ffx-slider')) return;
            e.target.style.setProperty('--p', e.target.value + '%');
            if (e.target.hasAttribute('data-fxd-out')) e.target.nextElementSibling.textContent = e.target.value;
        });
    }

    function markdown(doc, version) {
        var o = ['# ffixel 디자인 시스템 ' + (version ? 'v' + version : ''), '', doc.t.intro.desc, '', '모든 값은 `.ffx` 안에서 `--ffx-*` CSS 변수로 쓴다. 어두운 화면은 `data-mode="dark"`.', ''];
        F.PARTS.forEach(function (p) {
            if (p.kind === 'intro' || p.kind === 'use' || p.kind === 'changelog' || doc.hide.indexOf(p.id) >= 0) return;
            var t = doc.t[p.id];
            o.push('## ' + p.name + ' (' + p.en + ')', '', t.desc, '');
            if (p.kind === 'color') { o.push('| 역할 | 토큰 | 밝게 | 어둡게 | 쓰임 |', '|---|---|---|---|---|'); F.FLAT.forEach(function (c) { o.push('| ' + [c[1], '`--ffx-' + c[0] + '`', doc.v['c.l.' + c[0]], doc.v['c.d.' + c[0]], c[4]].join(' | ') + ' |'); }); o.push(''); }
            else if (p.controls.length) { o.push('| 항목 | 값 | 토큰 |', '|---|---|---|'); p.controls.forEach(function (c) { o.push('| ' + [(/^sh\./.test(c.k) ? c.group + ' ' : '') + c.label, F.show(c.k, doc.v[c.k]), '`' + c.k + '`'].join(' | ') + ' |'); }); o.push(''); }
            if (t.list) { t.list.forEach(function (x) { var a = x.split('|'); o.push('- ' + (p.id === 'voice' ? '"' + a[0] + '" 대신 "' + a[1] + '"' : '**' + a[0] + '**: ' + (a[1] || ''))); }); o.push(''); }
            if (t.dos.length) { o.push('이렇게 쓴다:'); t.dos.forEach(function (x) { o.push('- ' + x); }); o.push(''); }
            if (t.donts.length) { o.push('이건 피한다:'); t.donts.forEach(function (x) { o.push('- ' + x); }); o.push(''); }
            if (p.code) o.push('```html', pretty(p.code()), '```', '');
        });
        return o.join('\n');
    }

    window.FFXD = { page: page, toc: toc, after: after, measure: measure, setMode: setMode, bind: bind, fix: fix, copy: copy, markdown: markdown, view: view };
})();
