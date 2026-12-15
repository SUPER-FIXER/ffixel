(function () {
    var B = window.FFX_SITE, F = window.FFX, D = window.FFXD, esc = F.esc, ic = F.ic, em = F.em;
    if (!B) return;
    var doc = F.clean(B.doc), body = document.body, main = document.getElementById('sxMain'), side = document.getElementById('sxSide'), tocEl = document.getElementById('sxToc'), find = document.getElementById('sxFind'), scrim = document.getElementById('sxScrim'), cur = '', hit = 0, hits = [], back = null;
    var parts = F.parts(doc).filter(function (p) { return doc.hide.indexOf(p.id) < 0; });
    function $(s, r) { return (r || document).querySelector(s); }
    function mode() { try { var m = localStorage.getItem('ffixel-mode'); if (m) return m; } catch (x) {} return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    var now = mode();
    function href(id) { return B.root + (id === 'intro' ? '' : id); }
    function ctx() { return { doc: doc, mode: now, versions: B.versions, cssUrl: B.css, href: href }; }
    var toastT;
    function toast(e, t) { var n = $('#sxToast'); n.innerHTML = '<div class="ffx-toast">' + em(e) + '<span>' + esc(t) + '</span></div>'; n.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(function () { n.classList.remove('is-on'); }, 2400); }
    function paintMode() {
        body.setAttribute('data-mode', now);
        var b = $('#sxMode'); b.innerHTML = ic(now === 'dark' ? 'sun' : 'moon'); b.setAttribute('aria-label', now === 'dark' ? '밝은 화면으로' : '어두운 화면으로'); b.setAttribute('data-tip', now === 'dark' ? '밝은 화면으로' : '어두운 화면으로');
        D.setMode(main, now);
    }
    function drawSide() {
        side.innerHTML = F.GROUPS.map(function (g) { var l = parts.filter(function (p) { return p.group === g[0]; }); return l.length ? '<h2>' + g[1] + '</h2>' + l.map(function (p) { return '<a href="' + href(p.id) + '" data-fxd-go="' + p.id + '"' + (p.id === cur ? ' aria-current="page"' : '') + '>' + em(p.emoji) + esc(p.name) + '</a>'; }).join('') : ''; }).join('');
    }
    function reveal() { var a = $('[aria-current]', side); if (a && (a.offsetTop < side.scrollTop + 20 || a.offsetTop + 60 > side.scrollTop + side.clientHeight)) side.scrollTop = a.offsetTop - side.clientHeight / 2; }
    function drawer(on) { side.classList.toggle('is-open', on); scrim.hidden = !on; $('#sxMenu').setAttribute('aria-expanded', on); if (on) { var a = $('[aria-current]', side) || $('a', side); a.focus(); } }
    function show(id, push, hash) {
        var p = parts.filter(function (x) { return x.id === id; })[0] || parts[0];
        cur = p.id;
        if (push) history.pushState(null, '', href(cur) + (hash ? '#' + hash : ''));
        document.title = (cur === 'intro' ? '' : p.name + ' · ') + 'ffixel 디자인 시스템';
        var i = parts.indexOf(p), a = parts[i - 1], b = parts[i + 1];
        main.innerHTML = D.page(cur, ctx()) + '<nav class="sx-next" aria-label="이전과 다음">' + (a ? '<a href="' + href(a.id) + '" data-fxd-go="' + a.id + '"><small>이전</small>' + esc(a.name) + '</a>' : '') + (b ? '<a class="is-next" href="' + href(b.id) + '" data-fxd-go="' + b.id + '"><small>다음</small>' + esc(b.name) + '</a>' : '') + '</nav><footer class="sx-foot"><span>ffixel v' + esc(B.version) + ' · ' + esc(B.date) + '</span><span>홈반장이 만들고 함께 써요</span></footer>';
        var y = side.scrollTop;
        drawSide(); side.scrollTop = y; reveal();
        var t = D.toc(main);
        tocEl.innerHTML = (t.length > 1 ? '<b>이 페이지에서</b>' + t.map(function (x) { return '<a href="#' + x[0] + '" data-toc="' + x[0] + '">' + esc(x[1]) + '</a>'; }).join('') : '') + '<button type="button" data-link>' + ic('link') + '페이지 주소 복사</button>';
        D.after(main, doc);
        drawer(false);
        if (hash) anchor(hash, true); else window.scrollTo(0, 0);
        spy();
        if (cur === 'intro') setTimeout(function () { D.fix($('.fxd-hero .fxd-mark', main)); }, 350);
    }
    function anchor(id, quiet) {
        var n = document.getElementById(id);
        if (!n) return;
        if (!quiet) history.replaceState(null, '', location.pathname + '#' + id);
        window.scrollTo({ top: n.getBoundingClientRect().top + scrollY - 88, behavior: quiet || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    function spy() {
        var l = [].slice.call(main.querySelectorAll('.fxd-sec')), on = l[0];
        l.forEach(function (s) { if (s.getBoundingClientRect().top < 140) on = s; });
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) on = l[l.length - 1];
        [].forEach.call(tocEl.querySelectorAll('[data-toc]'), function (a) { a.classList.toggle('is-on', !!on && a.getAttribute('data-toc') === on.id); });
    }
    function go(id) { closeFind(); show(id, true); main.focus({ preventScroll: true }); }

    function openFind() { back = document.activeElement; find.hidden = false; document.documentElement.style.overflow = 'hidden'; var i = $('input', find); i.value = ''; search(''); i.focus(); }
    function closeFind() { if (find.hidden) return; find.hidden = true; document.documentElement.style.overflow = ''; if (back && back.isConnected) back.focus(); }
    function search(q) {
        q = q.trim().toLowerCase();
        hits = [];
        parts.forEach(function (p) {
            var t = doc.t[p.id], s = (p.name + ' ' + p.en + ' ' + p.id).toLowerCase(), c = p.controls.filter(function (x) { return q && (x.label + ' ' + x.k).toLowerCase().indexOf(q) >= 0; })[0];
            if (!q || s.indexOf(q) >= 0) hits.push([p, t.desc, q && s.indexOf(q) === 0 ? 0 : 1]);
            else if (c) hits.push([p, '규격 · ' + c.label + ' ' + F.show(c.k, doc.v[c.k]), 2]);
            else if ((t.desc + t.dos.join(' ') + t.donts.join(' ')).toLowerCase().indexOf(q) >= 0) hits.push([p, t.desc, 3]);
        });
        hits.sort(function (a, b) { return a[2] - b[2]; });
        hit = 0; drawHits();
    }
    function drawHits() {
        $('#sxHits').innerHTML = hits.map(function (h, i) { var g = F.GROUPS.filter(function (x) { return x[0] === h[0].group; })[0][1]; return '<li role="option" id="sxh' + i + '" aria-selected="' + (i === hit) + '" data-hit="' + i + '">' + em(h[0].emoji) + '<span><b>' + esc(h[0].name) + '</b><small>' + esc(h[1].slice(0, 54)) + (h[1].length > 54 ? '…' : '') + '</small></span><em>' + g + '</em></li>'; }).join('');
        $('#sxNone').hidden = !!hits.length;
        $('input', find).setAttribute('aria-activedescendant', hits.length ? 'sxh' + hit : '');
        var on = $('[aria-selected="true"]', find); if (on) on.scrollIntoView({ block: 'nearest' });
    }

    D.bind(document, { go: go, anchor: anchor, toast: toast, doc: function () { return doc; }, version: function () { return B.version; }, kitUrl: B.kit });
    document.addEventListener('click', function (e) {
        var t = e.target, b;
        if (t.closest('#sxSearch')) return openFind();
        if (t.closest('#sxMenu')) return drawer(!side.classList.contains('is-open'));
        if (t === scrim) return drawer(false);
        if (t === find || t.closest('[data-find-close]')) return closeFind();
        if ((b = t.closest('[data-hit]'))) return go(hits[+b.getAttribute('data-hit')][0].id);
        if ((b = t.closest('[data-toc]'))) { e.preventDefault(); return anchor(b.getAttribute('data-toc')); }
        if (t.closest('[data-link]')) return D.copy(location.origin + href(cur), { toast: toast });
        if (t.closest('#sxMode')) { now = now === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('ffixel-mode', now); } catch (x) {} paintMode(); }
    });
    $('#sxVer').addEventListener('change', function () { location.href = this.value + (cur === 'intro' ? '' : cur); });
    $('input', find).addEventListener('input', function () { search(this.value); });
    document.addEventListener('keydown', function (e) {
        var typing = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' || e.key === '/' && !typing && find.hidden) { e.preventDefault(); if (find.hidden) openFind(); else closeFind(); return; }
        if (e.key === 'Escape') { if (!find.hidden) closeFind(); else if (side.classList.contains('is-open')) { drawer(false); $('#sxMenu').focus(); } return; }
        if (find.hidden) return;
        if (e.key === 'Tab') { e.preventDefault(); return; }
        if (e.isComposing || !hits.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hit = (hit + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length; drawHits(); }
        if (e.key === 'Enter') { e.preventDefault(); go(hits[hit][0].id); }
    });
    var tip = document.createElement('div'); tip.className = 'ffx-tip sx-tip'; tip.hidden = true; body.appendChild(tip);
    function tipOn(e) { var n = e.target.closest && e.target.closest('[data-tip]'); if (!n) { tip.hidden = true; return; } tip.textContent = n.getAttribute('data-tip'); tip.hidden = false; var r = n.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight; tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px'; }
    document.addEventListener('mouseover', tipOn); document.addEventListener('focusin', tipOn); document.addEventListener('focusout', function () { tip.hidden = true; });
    var raf; addEventListener('scroll', function () { tip.hidden = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(spy); }, { passive: true });
    var rz; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { D.after(main, doc); }, 120); });
    addEventListener('popstate', function () { var id = location.pathname.slice(B.root.length).replace(/\/$/, '') || 'intro'; if (id !== cur) show(id, false, location.hash.slice(1)); else if (location.hash) anchor(location.hash.slice(1), true); });
    $('.sx-brand').innerHTML = F.wordmark(doc, 21);
    $('#sxMenu').innerHTML = ic('menu');
    $('#sxSearch').insertAdjacentHTML('afterbegin', ic('search'));
    $('.sx-ver').insertAdjacentHTML('beforeend', ic('down'));
    $('.sx-find__bar').insertAdjacentHTML('afterbegin', ic('search'));
    paintMode();
    show(B.page, false, location.hash.slice(1));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { D.after(main, doc); });
})();
