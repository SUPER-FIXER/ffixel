(function () {
    var SKINS = [['peach', '살구', '#ffcaa5'], ['fair', '밝은', '#ffd9bd'], ['rose', '분홍빛', '#ffcdb8'], ['sand', '모래', '#f2b27f'], ['tan', '구릿빛', '#dc9560'], ['brown', '갈색', '#b06f42'], ['deep', '짙은 갈색', '#7d4b2e'], ['mint', '외계인', '#a5dfb8']];
    var FACES = [['classic', '홈반장 턱선'], ['round', '동글'], ['slim', '갸름'], ['square', '각진'], ['chubby', '볼살']];
    var HAIRS = [['hong', '홈반장 머리'], ['swoop', '볼륨 가르마'], ['dandy', '가운데 가르마'], ['crop', '스포츠'], ['buzz', '까까머리'], ['pomp', '리젠트'], ['bowl', '바가지'], ['curly', '곱슬'], ['afro', '뽀글이'], ['wolf', '울프컷'], ['short', '숏컷'], ['bob', '앞머리 단발'], ['cbob', '가르마 단발'], ['long', '긴 생머리'], ['wave', '긴 웨이브'], ['pony', '포니테일'], ['bun', '똥머리'], ['twin', '양갈래'], ['braid', '땋은 머리'], ['bald', '민머리']];
    var HAIRC = [['black', '검정', '#1f1e28'], ['brown', '짙은 갈색', '#4a2c22'], ['choco', '초코', '#6e4128'], ['caramel', '캐러멜', '#a9652f'], ['blond', '금발', '#e9b957'], ['ash', '회색', '#8b8f9c'], ['white', '은발', '#e6e4ea'], ['red', '빨강', '#c93d2f'], ['pink', '분홍', '#f08fb0'], ['lav', '보라', '#8f7bd6'], ['blue', '파랑', '#3563d8'], ['green', '초록', '#2f8a68']];
    var BROWS = [['none', '없음'], ['soft', '부드럽게'], ['bold', '진하게'], ['arch', '아치'], ['worry', '걱정'], ['angry', '단호']];
    var EYES = [['dot', '홈반장 눈'], ['big', '왕눈'], ['spark', '초롱'], ['lash', '속눈썹'], ['happy', '웃음'], ['wink', '윙크'], ['sleepy', '졸림'], ['side', '곁눈'], ['star', '별눈'], ['heart', '하트눈'], ['cry', '글썽'], ['dizzy', '어질']];
    var NOSES = [['gem', '홈반장 코'], ['round', '동글'], ['drop', '물방울'], ['line', '콧날'], ['dots', '점'], ['none', '없음']];
    var MOUTHS = [['smile', '홈반장 미소'], ['grin', '활짝'], ['big', '함박웃음'], ['o', '오!'], ['flat', '담담'], ['smirk', '씨익'], ['tongue', '메롱'], ['lip', '립스틱'], ['cat', '냥입'], ['pout', '뾰로통']];
    var BEARDS = [['none', '없음'], ['stubble', '까칠 수염'], ['must', '콧수염'], ['goat', '턱수염'], ['full', '덥수룩']];
    var CHEEKS = [['none', '없음'], ['blush', '볼터치'], ['freckle', '주근깨'], ['mole', '눈물점'], ['band', '반창고'], ['dirt', '작업 얼룩']];
    var GLASSES = [['none', '없음'], ['round', '동글 안경'], ['square', '뿔테'], ['thin', '얇은 테'], ['sun', '선글라스'], ['goggle', '고글'], ['mask', '마스크']];
    var HATS = [['none', '없음'], ['helmet', '안전모'], ['cap', '볼캡'], ['beanie', '비니'], ['bucket', '벙거지'], ['beret', '베레모'], ['band', '머리띠'], ['phones', '헤드폰'], ['pin', '머리핀'], ['bow', '리본'], ['crown', '왕관'], ['hood', '마법사 후드'], ['santa', '산타'], ['grad', '학사모'], ['chef', '요리사'], ['sprout', '새싹']];
    var OUTFITS = [['hoodie', '홈반장 후드'], ['cape', '마법사 망토'], ['tee', '티셔츠'], ['stripe', '줄무늬 티'], ['overall', '멜빵 작업복'], ['vest', '안전 조끼'], ['apron', '앞치마'], ['shirt', '셔츠와 넥타이'], ['suit', '정장'], ['turtle', '터틀넥'], ['varsity', '야구 점퍼'], ['dress', '카라 원피스'], ['hanbok', '한복']];
    var COLORS = [['forest', '홈반장 초록', '#0d5b4b'], ['royal', '마법사 파랑', '#1437c4'], ['orange', '주황', '#ff5a1f'], ['red', '빨강', '#e0362c'], ['butter', '버터', '#f7c948'], ['mint', '민트', '#6fcab2'], ['sky', '하늘', '#7dbdf2'], ['lav', '라벤더', '#a995ef'], ['pink', '분홍', '#f5a3bf'], ['cream', '크림', '#f4e7cf'], ['white', '하양', '#f6f5f3'], ['gray', '회색', '#9a9da8'], ['cocoa', '코코아', '#7a4a32'], ['navy', '남색', '#252f5e'], ['ink', '먹색', '#2b2a35']];
    var BOTTOMS = [['jean', '청바지', '#3d5f9c'], ['ink', '검정 바지', '#2b2a35'], ['beige', '면바지', '#d9bd8e'], ['gray', '트레이닝', '#8d909c'], ['shorts', '반바지', '#c9a26b'], ['skirt', '치마', '#e2574c']];
    var NECKS = [['none', '없음'], ['badge', '사원증'], ['scarf', '목도리'], ['chain', '목걸이'], ['towel', '수건'], ['bowtie', '나비넥타이'], ['gem', '홈반장 보석']];
    var ITEMS = [['none', '없음'], ['wrench', '렌치'], ['hammer', '망치'], ['roller', '페인트 롤러'], ['coffee', '커피'], ['mega', '확성기'], ['pencil', '연필'], ['phone', '휴대폰'], ['wand', '요술봉'], ['heart', '하트'], ['flag', '깃발'], ['mic', '마이크']];
    var BGS = [['red', '홈반장 빨강', '#ff4433'], ['butter', '버터', '#ffd978'], ['mint', '민트', '#a7e3d0'], ['sky', '하늘', '#a9d8fb'], ['blue', '파랑', '#2f62f0'], ['lav', '라벤더', '#cbbdf8'], ['pink', '분홍', '#ffc1d3'], ['cream', '크림', '#f7ecd8'], ['gray', '회색', '#e4e5ea'], ['navy', '밤하늘', '#232a5c'], ['forest', '숲', '#1d7a63'], ['sunset', '노을', '#ff8a5c']];
    var FIELDS = [['skin', 'sk', SKINS], ['face', 'fa', FACES], ['hair', 'ha', HAIRS], ['hairc', 'hc', HAIRC], ['brow', 'br', BROWS], ['eyes', 'ey', EYES], ['nose', 'no', NOSES], ['mouth', 'mo', MOUTHS], ['beard', 'be', BEARDS], ['cheek', 'ch', CHEEKS], ['glasses', 'gl', GLASSES], ['hat', 'hd', HATS], ['hatc', 'hx', COLORS, 'orange'], ['outfit', 'ou', OUTFITS], ['outc', 'oc', COLORS], ['bottom', 'bo', BOTTOMS], ['neck', 'ne', NECKS], ['item', 'it', ITEMS], ['bg', 'bg', BGS]];
    var DEFAULT = {};
    FIELDS.forEach(function (f) { DEFAULT[f[0]] = f[3] || f[2][0][0]; });
    DEFAULT.brow = 'soft';
    var PRESETS = [
        ['홈반장', {}], ['마법사 반장', { hat: 'hood', outfit: 'cape', outc: 'royal', item: 'wand' }],
        ['안전 반장', { hair: 'crop', hat: 'helmet', hatc: 'butter', outfit: 'vest', outc: 'orange', bg: 'sky', item: 'wrench', brow: 'bold' }],
        ['디자인 반장', { hair: 'bob', hairc: 'choco', eyes: 'lash', cheek: 'blush', hat: 'beret', hatc: 'red', outfit: 'stripe', outc: 'navy', bg: 'butter', item: 'pencil', skin: 'fair' }],
        ['기획 반장', { hair: 'cbob', hairc: 'black', glasses: 'round', outfit: 'suit', outc: 'navy', neck: 'badge', bg: 'lav', skin: 'fair', eyes: 'lash', cheek: 'blush' }],
        ['개발 반장', { hair: 'wolf', hairc: 'black', glasses: 'square', hat: 'phones', hatc: 'ink', outfit: 'hoodie', outc: 'ink', bg: 'mint' }],
        ['카페 반장', { hair: 'pony', hairc: 'caramel', eyes: 'happy', cheek: 'blush', outfit: 'apron', outc: 'forest', item: 'coffee', bg: 'cream', skin: 'rose' }],
        ['작업 반장', { hair: 'curly', hairc: 'brown', skin: 'tan', beard: 'stubble', outfit: 'overall', outc: 'sky', item: 'roller', cheek: 'dirt', bg: 'sunset', mouth: 'grin' }],
        ['홍보 반장', { hair: 'twin', hairc: 'pink', eyes: 'spark', mouth: 'grin', cheek: 'blush', outfit: 'varsity', outc: 'lav', item: 'mega', bg: 'pink', skin: 'fair' }],
        ['연륜 반장', { hair: 'pomp', hairc: 'ash', beard: 'must', glasses: 'thin', outfit: 'shirt', outc: 'sky', bg: 'gray', brow: 'bold' }],
        ['고객 반장', { hair: 'long', hairc: 'brown', eyes: 'lash', mouth: 'lip', outfit: 'dress', outc: 'mint', neck: 'chain', bg: 'forest', skin: 'fair', cheek: 'blush', hat: 'bow', hatc: 'red' }],
        ['신입 반장', { hair: 'bowl', hairc: 'choco', eyes: 'big', mouth: 'o', hat: 'sprout', outfit: 'tee', outc: 'butter', neck: 'badge', bg: 'mint', skin: 'fair' }],
        ['요리 반장', { hair: 'short', hairc: 'black', hat: 'chef', hatc: 'white', outfit: 'apron', outc: 'red', skin: 'sand', bg: 'butter', mouth: 'grin' }],
        ['소울 반장', { hair: 'afro', hairc: 'black', skin: 'brown', glasses: 'sun', outfit: 'turtle', outc: 'butter', neck: 'chain', item: 'mic', bg: 'navy', mouth: 'grin' }],
        ['명절 반장', { hair: 'braid', hairc: 'black', eyes: 'lash', cheek: 'blush', outfit: 'hanbok', outc: 'pink', bg: 'sky', hat: 'pin', hatc: 'red', skin: 'fair' }],
        ['느긋 반장', { hair: 'wave', hairc: 'lav', eyes: 'sleepy', cheek: 'blush', outfit: 'turtle', outc: 'cream', hat: 'beanie', hatc: 'mint', item: 'coffee', bg: 'navy', skin: 'fair' }]
    ];
    var uid = 0, TEX = null;

    function row(list, v) { for (var i = 0; i < list.length; i++) if (list[i][0] === v) return list[i]; return null; }
    function is(v) { return typeof v === 'string' && /^bj:[a-z0-9-]+(\.[a-z0-9-]+)*$/.test(v); }
    function clean(v) {
        var o = {}, out = {};
        if (typeof v === 'string') { if (is(v)) v.slice(3).split('.').forEach(function (p) { var i = p.indexOf('-'); if (i > 0) FIELDS.forEach(function (f) { if (f[1] === p.slice(0, i)) o[f[0]] = p.slice(i + 1); }); }); }
        else if (v && typeof v === 'object') o = v;
        FIELDS.forEach(function (f) { out[f[0]] = row(f[2], o[f[0]]) ? o[f[0]] : DEFAULT[f[0]]; });
        return out;
    }
    function code(v) { var c = clean(v), l = []; FIELDS.forEach(function (f) { if (c[f[0]] !== DEFAULT[f[0]]) l.push(f[1] + '-' + c[f[0]]); }); return 'bj:' + (l.length ? l.join('.') : 'hong'); }
    function pick(l) { return l[Math.floor(Math.random() * l.length)][0]; }
    function chance(p, l) { return Math.random() < p ? pick(l.slice(1)) : 'none'; }
    function random() {
        return clean({ skin: pick(SKINS.slice(0, 7)), face: pick(FACES), hair: pick(HAIRS), hairc: pick(Math.random() < .7 ? HAIRC.slice(0, 6) : HAIRC), brow: chance(.4, BROWS), eyes: pick(EYES.slice(0, 8)), nose: pick(NOSES), mouth: pick(MOUTHS), beard: chance(.15, BEARDS), cheek: chance(.35, CHEEKS), glasses: chance(.35, GLASSES), hat: chance(.45, HATS), hatc: pick(COLORS), outfit: pick(OUTFITS), outc: pick(COLORS), bottom: pick(BOTTOMS), neck: chance(.3, NECKS), item: chance(.45, ITEMS), bg: pick(BGS) });
    }

    function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    function mix(a, b, k) { var x = rgb(a), y = rgb(b); return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(x[i] + (y[i] - x[i]) * k).toString(16)).slice(-2); }).join(''); }
    function lt(h, k) { return mix(h, '#ffffff', k); }
    function dk(h, k) { return mix(h, '#120a2c', k); }
    function light(h) { var c = rgb(h); return (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000; }
    function n1(v) { return Math.round(v * 10) / 10; }
    function ball(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + r * 2 + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -r * 2 + ' 0Z'; }
    function balls(l) { return l.map(function (b) { return ball(b[0], b[1], b[2]); }).join(''); }

    function paintTex() {
        var N = 320, seed = 11;
        function r() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
        function make(fn) {
            var c = document.createElement('canvas'), x = c.getContext('2d'), d;
            c.width = c.height = N; d = x.createImageData(N, N);
            for (var i = 0; i < N * N; i++) { var v = fn(i % N / N, Math.floor(i / N) / N, r()); d.data[i * 4] = v[0]; d.data[i * 4 + 1] = v[1]; d.data[i * 4 + 2] = v[2]; d.data[i * 4 + 3] = v[3]; }
            x.putImageData(d, 0, 0);
            return c.toDataURL('image/png');
        }
        function edge(u, v) { return Math.min(1, Math.pow(Math.max(0, (u - .46) / .54), 1.7) * .75 + Math.pow(Math.max(0, (v - .5) / .5), 2) * .6); }
        function glow(u, v) { return Math.max(0, 1 - Math.hypot(u - .16, v - .2) / .62); }
        return {
            skin: make(function (u, v, n) { var e = edge(u, v); return [214, 104, 58, e * (62 + n * 46) + (n > .9 ? 7 : 0)]; }),
            cloth: make(function (u, v, n) { var e = edge(u, v), g = glow(u, v); return n * g > .5 ? [255, 255, 255, 36 * g] : n > .97 ? [255, 255, 255, 22] : [6, 4, 40, e * (44 + n * n * 170) + (n < .14 ? 26 : 0)]; }),
            hair: make(function (u, v, n) { var g = glow(u, v), e = edge(u, v); return n < .18 + g * .5 && g > .05 ? [255, 206, 160, g * 92 * (.35 + n)] : n > .965 ? [255, 255, 255, 30] : [0, 0, 12, e * (50 + n * 90)]; }),
            back: make(function (u, v, n) { var d = Math.min(1, Math.pow(v, 2.2)); return n < .05 ? [255, 255, 255, 12] : [90, 10, 30, d * n * 22]; })
        };
    }
    function defs() {
        TEX = TEX || paintTex();
        return '<defs>' + Object.keys(TEX).map(function (k) { return '<pattern id="bjT' + k + '" width="1" height="1" patternContentUnits="objectBoundingBox"><image href="' + TEX[k] + '" width="1" height="1" preserveAspectRatio="none"/></pattern>'; }).join('') +
            '<radialGradient id="bjBlush"><stop stop-color="#ff5a4e" stop-opacity=".5"/><stop offset="1" stop-color="#ff5a4e" stop-opacity="0"/></radialGradient></defs>';
    }
    function ready() {
        if (document.getElementById('bjDefs') || !document.body) return;
        var s = document.createElement('div');
        s.id = 'bjDefs'; s.setAttribute('aria-hidden', 'true');
        s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
        s.innerHTML = '<svg width="0" height="0">' + defs() + '</svg>';
        document.body.appendChild(s);
    }

    var HAIR = {
        hong: { f: 'M295 562C270 556 235 490 235 440C235 400 245 370 250 325C258 260 300 190 365 170C410 160 455 165 490 160C520 152 540 142 565 142C590 143 610 155 629 162Q637 167 627 172Q618 177 622 180C690 198 733 235 736 318C740 360 765 410 765 450C766 480 750 505 745 525C739 550 738 573 722 571C690 566 650 553 615 535C575 515 545 515 515 529C480 545 450 535 430 490C415 455 412 430 407 395C403 365 387 365 379 380C350 420 362 440 355 475C345 515 318 550 295 562Z' },
        swoop: { f: 'M300 556C288 580 260 582 246 562C206 520 194 440 212 370C236 244 350 158 480 152C520 150 548 138 584 142C606 145 622 152 630 160Q634 168 620 169C722 196 784 290 788 400C796 480 794 570 764 606C746 624 722 620 710 606C700 592 690 574 668 566C600 568 538 542 500 492C474 458 456 420 447 381C390 408 330 470 300 556Z' },
        dandy: { f: 'M276 575C238 525 228 440 246 350C262 220 380 136 515 140C655 144 745 225 760 350C774 440 766 525 730 578C716 560 712 535 706 500C688 440 560 430 482 300C448 420 330 440 302 500C298 535 290 560 276 575Z' },
        crop: { f: 'M278 505C240 440 240 330 282 258C330 180 420 148 510 148C610 148 690 186 730 260C768 330 768 440 728 505C712 488 700 460 696 425C660 392 620 408 590 388C560 404 530 384 502 392C470 380 440 404 410 388C380 406 340 394 308 425C304 460 292 488 278 505Z' },
        buzz: { f: 'M282 470C262 380 285 236 400 188C470 164 540 164 610 188C725 236 745 380 724 470C712 440 705 410 690 385C600 326 405 326 315 385C300 410 292 440 282 470Z' },
        pomp: { f: 'M276 545C236 470 236 380 262 322C236 220 300 124 430 112C550 78 700 104 742 206C772 280 766 330 750 356C772 420 768 480 730 545C714 500 712 440 696 408C640 342 560 388 440 374C370 366 322 376 306 414C296 450 292 500 276 545Z' },
        bowl: { f: 'M250 548C214 300 320 138 502 138C685 138 792 300 755 548C750 564 734 560 722 548C650 518 355 518 283 548C270 560 255 564 250 548Z' },
        curly: { f: balls([[290, 440, 58], [278, 350, 66], [320, 260, 74], [400, 200, 78], [500, 180, 84], [600, 200, 78], [680, 260, 74], [724, 350, 66], [714, 440, 58], [380, 330, 78], [470, 310, 86], [560, 320, 82], [640, 340, 70], [350, 400, 42], [430, 410, 40], [520, 416, 40], [600, 410, 42], [660, 420, 36]]) },
        afro: { b: balls([[230, 470, 100], [200, 340, 110], [260, 210, 120], [390, 120, 120], [520, 100, 130], [640, 140, 120], [750, 220, 115], [804, 350, 108], [776, 470, 100]]), f: balls([[300, 330, 86], [380, 270, 90], [502, 250, 110], [620, 270, 90], [700, 330, 86], [420, 360, 52], [502, 370, 52], [586, 360, 52], [290, 430, 48], [714, 430, 48]]) },
        wolf: { b: 'M240 480C215 640 200 760 250 820C270 800 280 780 290 760C300 800 310 830 340 850H665C695 830 705 800 715 760C725 780 735 800 755 820C805 760 790 640 765 480Z', f: 'M250 640C236 600 206 560 222 500C196 470 226 380 250 320C230 290 290 240 330 196C380 140 440 150 500 132C560 110 600 150 650 158C700 170 740 230 752 290C790 330 786 420 778 490C800 560 770 600 756 640C736 600 722 560 712 492C690 540 660 520 640 440C620 520 580 548 540 440C520 530 470 556 440 446C420 520 370 560 350 470C330 500 310 500 302 490C292 560 280 610 250 640Z' },
        short: { f: 'M256 628C212 500 212 330 275 245C330 165 420 134 510 138C625 140 708 186 744 272C788 366 786 510 748 624C726 600 720 560 710 506C690 470 640 440 590 340C560 440 420 500 306 494C298 545 280 600 256 628Z' },
        bob: { b: 'M214 640C186 400 270 150 502 150C735 150 818 400 790 640C800 760 760 826 690 822H314C244 826 204 760 214 640Z', f: 'M232 742C190 620 188 420 232 320C282 205 390 146 502 146C614 146 722 205 772 320C816 420 814 620 772 742C758 790 706 800 682 770C706 730 722 680 722 610C722 580 718 552 708 528C690 545 668 552 640 552C628 552 622 546 618 534C606 552 570 560 534 556C522 554 516 546 512 534C500 552 462 562 424 556C412 554 406 546 402 534C386 550 340 552 298 526C286 552 282 580 282 610C282 680 298 730 322 770C298 800 246 790 232 742Z' },
        cbob: { b: 'M214 640C186 400 270 150 502 150C735 150 818 400 790 640C800 760 760 826 690 822H314C244 826 204 760 214 640Z', f: 'M232 742C190 620 188 420 232 320C282 205 390 146 502 146C614 146 722 205 772 320C816 420 814 620 772 742C758 792 704 800 684 766C710 712 718 620 704 538C606 500 544 450 512 360C482 450 404 500 300 538C286 620 294 712 320 766C300 800 246 792 232 742Z' },
        long: { b: 'M236 420C196 580 176 760 200 920C212 984 300 1000 380 984H624C704 1000 792 984 804 920C828 760 808 580 768 420C740 240 640 148 502 148C364 148 264 240 236 420Z', f: 'M240 700C200 580 200 400 244 310C300 200 396 146 502 146C608 146 704 200 760 310C804 400 804 580 764 700C756 760 752 800 760 850C724 830 700 770 702 690C710 630 714 570 706 520C620 482 500 440 440 336C420 430 370 490 298 530C290 580 294 640 302 690C304 770 280 830 244 850C252 800 248 760 240 700Z' },
        wave: { b: 'M190 620C160 420 230 140 502 140C775 140 845 420 814 620C860 680 800 730 836 800C870 880 800 920 820 1000C800 1080 700 1070 640 1060H365C300 1070 205 1080 185 1000C205 920 135 880 168 800C205 730 145 680 190 620Z', f: 'M240 700C200 580 200 400 244 310C300 200 396 146 502 146C608 146 704 200 760 310C804 400 804 580 764 700C790 740 776 790 748 812C700 790 694 740 706 690C718 640 718 590 704 538C606 500 544 450 512 360C482 450 404 500 300 538C286 590 286 640 298 690C310 740 304 790 256 812C228 790 214 740 240 700Z' },
        pony: { b: 'M640 190C760 96 930 170 926 360C924 520 880 600 890 760C800 740 752 640 764 500C770 400 720 330 660 300Z', f: 'M280 560C236 400 296 150 502 148C708 150 768 400 724 560C722 610 712 650 696 676C694 620 700 570 690 524C640 544 560 522 500 462C470 520 380 548 314 524C304 570 310 620 308 676C290 650 282 610 280 560Z' },
        bun: { b: ball(502, 84, 96), f: 'M280 560C236 400 296 150 502 148C708 150 768 400 724 560C722 610 712 650 696 676C694 620 700 570 690 524C624 548 544 522 504 452C464 522 380 548 314 524C304 570 310 620 308 676C290 650 282 610 280 560Z' },
        twin: { b: 'M262 420C170 400 90 500 96 640C100 760 160 820 206 812C250 800 276 700 284 600ZM742 420C834 400 914 500 908 640C904 760 844 820 798 812C754 800 728 700 720 600Z', f: 'M280 560C236 400 296 150 502 148C708 150 768 400 724 560C722 610 712 650 696 676C694 620 700 570 692 530C670 550 620 556 590 546C580 542 576 534 574 522C556 552 500 562 440 552C430 549 424 540 422 528C400 550 350 550 314 526C304 570 310 620 308 676C290 650 282 610 280 560Z' },
        braid: { b: balls([[232, 640, 58], [222, 730, 56], [226, 820, 54], [236, 905, 48], [772, 640, 58], [782, 730, 56], [778, 820, 54], [768, 905, 48]]), f: 'M262 620C216 520 222 330 284 240C345 163 430 146 502 146C575 146 660 163 720 240C784 330 788 520 742 620C728 600 716 575 706 538C606 500 544 450 512 360C482 450 404 500 300 538C290 575 278 600 262 620Z' },
        bald: {}
    };
    var JAW = {
        classic: 'M295 480C278 550 276 618 290 664C320 752 404 800 502 800C601 800 685 752 715 664C729 618 727 550 710 480',
        round: 'M293 480C268 570 268 640 296 694C334 766 412 802 502 802C593 802 671 766 709 694C737 640 737 570 712 480',
        slim: 'M297 480V596C296 690 366 806 502 806C639 806 709 690 708 596V480',
        square: 'M294 480V620C290 730 346 798 440 798H565C660 798 715 730 711 620V480',
        chubby: 'M295 480V590C252 690 320 800 502 800C685 800 753 690 710 590V480'
    };
    var TOR = 'M30 960L62 800C85 745 140 710 200 694L315 655H492L605 694C665 712 720 750 738 800L772 960Z';
    var TALL = { hood: 1, santa: 1, chef: 1, crown: 1, grad: 1, sprout: 1 };

    function Pen(tex) {
        function s(d, col, k, extra) { return '<path d="' + d + '" fill="' + col + '"' + (extra ? ' ' + extra : '') + '/>' + (tex && k ? '<path d="' + d + '" fill="url(#bjT' + k + ')"/>' : ''); }
        function l(d, col, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra ? ' ' + extra : '') + '/>'; }
        return { s: s, l: l, c: function (x, y, r, col, k) { return s(ball(x, y, r), col, k); } };
    }
    function flip(svg) { return svg + '<g transform="matrix(-1 0 0 1 1005 0)">' + svg + '</g>'; }
    function flipB(svg) { return svg + '<g transform="matrix(-1 0 0 1 806 0)">' + svg + '</g>'; }
    function star(x, y, R, r, n) { var d = ''; for (var i = 0; i < n * 2; i++) { var a = (-90 + i * 180 / n) * Math.PI / 180, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + n1(x + Math.cos(a) * q) + ' ' + n1(y + Math.sin(a) * q); } return d + 'Z'; }
    function heart(x, y, s) { return 'M' + x + ' ' + n1(y + s * .9) + 'C' + n1(x - s * 1.5) + ' ' + n1(y - s * .1) + ' ' + n1(x - s * .7) + ' ' + n1(y - s * 1.2) + ' ' + x + ' ' + n1(y - s * .35) + 'C' + n1(x + s * .7) + ' ' + n1(y - s * 1.2) + ' ' + n1(x + s * 1.5) + ' ' + n1(y - s * .1) + ' ' + x + ' ' + n1(y + s * .9) + 'Z'; }

    function eyes(p, k) {
        var I = '#1a161c', L = 410, R = 594, Y = 612;
        function both(f) { return '<g>' + f(L, 0) + '</g><g>' + f(R, 1) + '</g>'; }
        function orb(x, rx, ry) { return '<ellipse cx="' + x + '" cy="' + Y + '" rx="' + rx + '" ry="' + ry + '" fill="' + I + '"/><ellipse cx="' + n1(x - rx * .22) + '" cy="' + n1(Y - ry * .42) + '" rx="' + n1(rx * .27) + '" ry="' + n1(ry * .2) + '" fill="#fff" opacity=".92"/>'; }
        function dot(x) { return orb(x, 26, 40); }
        function arc(x) { return p.l('M' + (x - 25) + ' ' + (Y + 9) + 'Q' + x + ' ' + (Y - 27) + ' ' + (x + 25) + ' ' + (Y + 9), I, 11); }
        if (k === 'big') return both(function (x) { return orb(x, 31, 46); });
        if (k === 'spark') return both(function (x) { return '<ellipse cx="' + x + '" cy="' + Y + '" rx="30" ry="41" fill="' + I + '"/><path d="' + star(x - 4, Y - 11, 17, 6, 4) + '" fill="#fff"/>'; });
        if (k === 'lash') return both(function (x, r) { var m = r ? 1 : -1; return orb(x, 28, 42) + p.l('M' + (x - m * 20) + ' ' + (Y - 34) + 'Q' + (x + m * 10) + ' ' + (Y - 54) + ' ' + (x + m * 28) + ' ' + (Y - 20) + 'Q' + (x + m * 36) + ' ' + (Y - 22) + ' ' + (x + m * 43) + ' ' + (Y - 31), I, 7.5); });
        if (k === 'happy') return both(arc);
        if (k === 'wink') return '<g>' + dot(L) + '</g>' + arc(R);
        if (k === 'sleepy') return both(function (x) { return p.l('M' + (x - 25) + ' ' + Y + 'Q' + x + ' ' + (Y + 22) + ' ' + (x + 25) + ' ' + Y, I, 11); });
        if (k === 'side') return both(function (x) { return '<ellipse cx="' + x + '" cy="' + Y + '" rx="29" ry="33" fill="#fff"/><ellipse cx="' + (x + 10) + '" cy="' + (Y + 1) + '" rx="17" ry="22" fill="' + I + '"/><circle cx="' + (x + 6) + '" cy="' + (Y - 8) + '" r="5" fill="#fff"/>'; });
        if (k === 'star') return both(function (x) { return '<path d="' + star(x, Y, 34, 16, 5) + '" fill="#ffc13d" stroke="#ffc13d" stroke-width="9" stroke-linejoin="round"/>'; });
        if (k === 'heart') return both(function (x) { return '<path d="' + heart(x, Y, 27) + '" fill="#ef4b4b"/>'; });
        if (k === 'cry') return both(function (x) { return dot(x) + '<path d="M' + (x + 8) + ' ' + (Y + 30) + 'q19 27 0 36q-19 -9 0 -36Z" fill="#7fcbf7"/>'; });
        if (k === 'dizzy') return both(function (x) { return p.l('M' + (x - 18) + ' ' + (Y - 18) + 'L' + (x + 18) + ' ' + (Y + 18) + 'M' + (x + 18) + ' ' + (Y - 18) + 'L' + (x - 18) + ' ' + (Y + 18), I, 11); });
        return both(dot);
    }
    function mouth(p, k, sk, pale) {
        var M = pale ? '#f3b9a0' : mix('#b04a2e', sk, .06), T = '#8c3434', O = '#f58a7c';
        if (k === 'grin') return '<path d="M458 720Q502 732 547 720Q543 776 502 776Q462 776 458 720Z" fill="' + T + '" stroke="' + T + '" stroke-width="7" stroke-linejoin="round"/><path d="M475 764Q502 740 530 764Q519 776 502 776Q486 776 475 764Z" fill="' + O + '"/>';
        if (k === 'big') return '<path d="M446 716Q502 730 559 716Q555 790 502 790Q450 790 446 716Z" fill="' + T + '" stroke="' + T + '" stroke-width="8" stroke-linejoin="round"/><path d="M468 774Q502 744 537 774Q522 790 502 790Q483 790 468 774Z" fill="' + O + '"/><path d="M454 719Q502 731 551 719L548 732Q502 743 457 732Z" fill="#fff"/>';
        if (k === 'o') return '<ellipse cx="502" cy="740" rx="14" ry="17" fill="' + T + '"/>';
        if (k === 'flat') return p.l('M478 736H527', M, 10);
        if (k === 'smirk') return p.l('M470 732Q512 752 542 720', M, 10);
        if (k === 'tongue') return '<path d="M487 740H529V756Q529 779 508 779Q487 779 487 756Z" fill="' + O + '"/>' + p.l('M458 722Q502 762 547 722', M, 10);
        if (k === 'lip') return '<path d="M471 724Q502 746 534 724Q526 759 502 759Q479 759 471 724Z" fill="#f08a86"/>' + p.l('M463 719Q502 752 542 719', '#b9524c', 7.5);
        if (k === 'cat') return p.l('M460 724Q464 748 482 748Q502 748 502 726Q502 748 523 748Q541 748 545 724', M, 10);
        if (k === 'pout') return p.l('M478 746Q502 726 527 746', M, 10);
        return p.l('M456 719Q502 765 549 719', M, 10);
    }
    function brows(p, k, col, hk) {
        if (k === 'none' || k === 'soft' && ['bob', 'bowl', 'pony', 'bun', 'twin'].indexOf(hk) >= 0) return '';
        var d = { soft: 'M374 537Q392 516 421 523', bold: 'M368 540Q390 513 426 524', arch: 'M372 534Q398 498 424 526', worry: 'M372 538Q398 534 420 512', angry: 'M374 514Q402 518 424 536' }[k];
        d = '<g transform="translate(0 -10)">' + p.l(d, col, k === 'bold' ? 19 : 13) + '</g>';
        return hk === 'hong' || hk === 'swoop' ? d : flip(d);
    }
    function nose(p, k, sk) {
        var c = mix(sk, '#b8532c', .34);
        if (k === 'round') return '<ellipse cx="502" cy="672" rx="27" ry="21" fill="' + c + '"/><ellipse cx="494" cy="665" rx="8" ry="5" fill="#fff" opacity=".3"/>';
        if (k === 'drop') return '<path d="M502 624C512 656 530 668 530 684C530 700 518 708 502 708C487 708 475 700 475 684C475 668 493 656 502 624Z" fill="' + c + '"/>';
        if (k === 'line') return p.l('M506 630Q528 676 518 690Q508 700 494 694', c, 11);
        if (k === 'dots') return '<circle cx="491" cy="684" r="6" fill="' + c + '"/><circle cx="514" cy="684" r="6" fill="' + c + '"/>';
        if (k === 'none') return '';
        return '<ellipse cx="502" cy="667" rx="32" ry="25" fill="' + mix(sk, '#d9713f', .3) + '"/><ellipse cx="496" cy="657" rx="20" ry="12" fill="#fff" opacity=".2"/>';
    }
    function glasses(p, k) {
        var F = '#23222c';
        if (k === 'round' || k === 'thin') { var w = k === 'thin' ? 6 : 13, c = k === 'thin' ? '#b98a3a' : F; return flip('<circle cx="394" cy="594" r="60" fill="#fff" opacity=".14"/><circle cx="394" cy="594" r="60" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>' + p.l('M334 588L268 570', c, w) + p.l('M362 566L384 546', '#fff', 7, 'opacity=".5"')) + p.l('M454 588Q502 566 550 588', c, w); }
        if (k === 'square') return flip('<rect x="326" y="546" width="134" height="96" rx="22" fill="#fff" opacity=".14"/><rect x="326" y="546" width="134" height="96" rx="22" fill="none" stroke="' + F + '" stroke-width="16"/>' + p.l('M326 576L268 566', F, 16)) + p.l('M460 580Q502 568 546 580', F, 15);
        if (k === 'sun') return flip(p.s('M322 554Q394 534 464 556Q470 640 400 648Q326 648 322 554Z', '#20202c', 'hair') + p.l('M346 574L388 566', '#fff', 9, 'opacity=".4"') + p.l('M324 566L268 556', F, 14)) + p.l('M462 562Q502 548 544 562', F, 14);
        if (k === 'goggle') return p.s('M286 520H720V572H286Z', '#3a3944', 'cloth') + p.s('M330 520H676Q712 520 712 560V610Q712 654 664 654H580Q540 654 502 624Q466 654 426 654H342Q294 654 294 610V560Q294 520 330 520Z', '#f08a24', 'cloth') + '<path d="M346 544H660Q686 544 686 570V602Q686 630 656 630H584Q548 630 502 594Q458 630 422 630H350Q320 630 320 602V570Q320 544 346 544Z" fill="#a9e0f5" opacity=".8"/>' + p.l('M352 606L398 560M382 610L424 568', '#fff', 11, 'opacity=".65"');
        if (k === 'mask') return p.l('M272 632L360 676M732 632L646 676', '#dfe4ea', 9) + p.s('M346 672Q424 646 502 646Q582 646 660 672Q676 770 600 806Q552 826 502 826Q454 826 406 806Q330 770 346 672Z', '#f3f6f8', 'cloth') + p.l('M384 706Q502 690 622 706M384 742Q502 728 622 742', '#cdd5dc', 5);
        return '';
    }
    var HOOD = 'M450 968C290 900 168 760 168 590C168 380 330 170 520 80C640 20 770 0 860 50C970 110 1060 220 1085 335C1040 300 990 288 940 292C1040 390 1085 510 1083 650C1080 790 950 910 786 968Z', HM2 = 'matrix(.763 0 0 .763 -65 -65)';
    function hatBack(p, c) {
        return c.hat === 'hood' ? '<g transform="' + HM2 + '">' + p.s(HOOD, mix(row(COLORS, c.outc)[2], '#02041c', .55)) + '</g>' : '';
    }
    function hat(p, c) {
        var k = c.hat, h = row(COLORS, c.hatc)[2], D = dk(h, .2), U = lt(h, .18);
        var dome = 'M226 366C214 186 336 92 502 92C670 92 792 186 780 366Q502 318 226 366Z';
        if (k === 'helmet') return p.s(dome, h, 'cloth') + p.s('M446 84Q502 70 560 84V336Q502 328 446 336Z', U, 'cloth') + p.s('M196 352C330 298 676 298 810 352Q836 372 822 396Q806 408 786 402C650 358 356 358 220 402Q200 408 184 396Q170 372 196 352Z', D, 'cloth') + '<path d="M478 232L492 212H514L528 232L503 264Z" fill="#ff3a22"/>';
        if (k === 'cap') return p.s(dome, h, 'cloth') + p.l('M502 96V320M360 130Q326 220 330 338M646 130Q680 220 676 338', D, 6, 'opacity=".55"') + p.s('M202 366C330 306 676 306 804 366Q836 420 790 420C660 372 346 372 216 420Q170 420 202 366Z', D, 'cloth') + '<path d="M464 226L482 200H524L542 226L503 270Z" fill="' + (light(h) > 150 ? '#ff3a22' : '#fff') + '"/><circle cx="502" cy="92" r="15" fill="' + D + '"/>';
        if (k === 'beanie') return p.s('M224 372C206 178 340 70 502 70C666 70 800 178 782 372Z', h, 'cloth') + p.s('M222 300Q502 250 784 300Q804 306 802 336L796 392Q794 416 768 410Q502 356 238 410Q212 416 210 392L204 336Q202 306 222 300Z', D, 'cloth') + p.l([0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var x = 262 + i * 60, y = Math.abs(i - 4) * 6; return 'M' + x + ' ' + (290 + y) + 'V' + (372 + y); }).join(''), U, 6, 'opacity=".45"');
        if (k === 'bucket') return p.s('M290 300C290 150 360 96 502 96C646 96 716 150 716 300Z', h, 'cloth') + p.s('M290 250Q502 214 716 250L724 300Q502 262 282 300Z', D, 'cloth') + p.s('M282 296Q502 258 724 296C780 340 820 390 836 436Q838 456 812 450Q502 366 194 450Q168 456 170 436C186 390 226 340 282 296Z', U, 'cloth');
        if (k === 'beret') return p.s('M230 340C150 250 260 80 500 78C760 70 880 190 800 290C740 350 420 330 260 376Q240 372 230 340Z', h, 'cloth') + p.s('M240 336Q440 286 700 300L690 334Q440 324 256 378Q238 362 240 336Z', D, 'cloth') + p.l('M520 82Q526 56 544 46', D, 16);
        if (k === 'band') return p.s('M246 330C300 190 400 150 502 150C606 150 706 190 760 330L728 372C680 250 600 208 502 208C406 208 326 250 278 372Z', h, 'cloth');
        if (k === 'phones') return p.l('M262 560C190 250 330 96 502 96C676 96 816 250 744 560', h, 34) + p.l('M272 420C260 240 370 112 502 112', U, 8, 'opacity=".6"') + flip(p.s('M226 520Q226 496 250 496H284Q304 496 304 520V668Q304 692 284 692H250Q226 692 226 668Z', D, 'cloth') + p.s('M206 536Q206 520 222 520H240V668H222Q206 668 206 652Z', h, 'cloth'));
        if (k === 'pin') return p.l('M286 400L372 366', h, 22) + p.l('M290 396L366 366', '#fff', 5, 'opacity=".5"') + p.s(star(382, 356, 40, 20, 5), lt(h, .25), 'cloth');
        if (k === 'bow') return p.s('M640 200C560 120 520 150 528 214C534 280 590 290 646 232C700 290 770 280 776 214C780 150 730 120 640 200Z', h, 'cloth', 'transform="rotate(14 650 210)"') + p.c(652, 214, 27, D, 'cloth');
        if (k === 'crown') return p.s('M316 236L290 74L396 144L502 28L610 144L716 74L690 236Q502 190 316 236Z', '#ffc53a', 'cloth', 'stroke="#ffc53a" stroke-width="18" stroke-linejoin="round"') + '<path d="M478 150L492 132H514L528 150L503 182Z" fill="#ff3a22"/><circle cx="380" cy="184" r="13" fill="#2f62f0"/><circle cx="626" cy="184" r="13" fill="#2f62f0"/>';
        if (k === 'santa') return p.s('M240 330C250 130 400 0 600 0C760 0 870 110 880 260C800 200 760 190 770 330Z', '#e0362c', 'cloth') + p.c(884, 280, 46, '#fff', 'cloth') + p.s('M228 290Q502 236 780 290Q810 300 806 340T772 384Q502 330 236 384Q204 382 202 340T228 290Z', '#fbfaf8', 'cloth');
        if (k === 'grad') return p.s('M292 230H714V352Q502 302 292 352Z', '#2b2a35', 'hair') + p.s('M502 50L846 180L502 300L160 180Z', '#35343f', 'hair') + p.l('M502 176L790 210V340', '#ffc53a', 9) + p.s('M770 336H812L820 408H762Z', '#ffc53a', 'cloth');
        if (k === 'chef') return p.s('M290 260C170 240 176 70 320 78C350 -40 520 -60 560 20C660 -50 830 20 780 140C850 200 790 270 716 264L706 352Q502 310 300 352Z', '#fbfaf8', 'cloth') + p.l('M400 150Q420 210 412 290M502 120V286M606 150Q590 210 596 290', '#d9d6dd', 8);
        if (k === 'sprout') return p.l('M502 160C502 110 500 80 502 40', '#3d8b4d', 16) + p.s('M500 60C420 70 370 20 360 -40C440 -50 500 -10 500 60Z', '#63b46e', 'cloth') + p.s('M504 50C580 50 630 0 636 -50C560 -60 504 -30 504 50Z', '#7cc585', 'cloth');
        if (k === 'hood') return '';
        return '';
    }
    function hoodFront(p, c) {
        if (c.hat !== 'hood') return '';
        var o = row(COLORS, c.outc)[2];
        return '<g transform="' + HM2 + '">' + p.s('M450 968C290 900 168 760 168 590C168 380 330 170 520 80C640 20 770 0 860 50C970 110 1060 220 1085 335C1040 300 990 288 940 292C1040 390 1085 510 1083 650C1080 790 950 910 786 968C762 955 742 940 728 918C880 866 992 770 1000 650C1005 470 870 262 636 240C416 228 240 430 243 640C250 764 356 862 508 918C494 940 474 955 450 968Z', o, 'cloth') + p.l('M728 914C876 862 986 768 995 650C1000 474 866 268 636 246C420 234 245 432 248 640C255 760 358 856 508 914', lt(o, .2), 8, 'opacity=".7"') + p.l('M318 262C440 130 620 96 800 150C860 168 905 205 940 250', dk(o, .42), 9, 'opacity=".5"') + p.s('M900 78C970 130 1060 220 1085 335C1040 300 990 288 940 292C950 220 935 140 900 78Z', dk(o, .3), 'cloth') + p.s(star(1088, 392, 62, 32, 5), '#ffcf63', '', 'stroke="#ffcf63" stroke-width="20" stroke-linejoin="round"') + '</g>';
    }
    function neckArt(p, sk, v) {
        var n = v ? 'M315 570H492V655C460 680 430 700 403 728C375 700 350 680 315 655Z' : 'M315 570H492V660C490 702 450 722 403 722C356 722 317 702 315 660Z';
        return p.s(n, mix(sk, '#d9692f', .16), 'skin') + '<path d="M315 585H492V648Q403 706 315 648Z" fill="#a8481f" opacity=".42"/>';
    }
    function outfit(p, c, sk, id) {
        var k = c.outfit, o = row(COLORS, c.outc)[2], D = dk(o, .22), DD = mix(o, '#02040c', .58), U = lt(o, .045), W = '#f7f5f0', s = '';
        function crew(col, rib) { return p.s(TOR, col, 'cloth') + neckArt(p, sk) + p.l('M309 655C313 712 360 734 403 734C446 734 495 712 499 655', rib, 18); }
        function clip(svg) { return '<clipPath id="' + id + 't"><path d="' + TOR + '"/></clipPath><g clip-path="url(#' + id + 't)">' + svg + '</g>'; }
        function tie(col) { return p.s('M384 716L403 704L422 716L414 744H392Z', dk(col, .15), 'cloth') + p.s('M392 742H414L434 900L403 940L372 900Z', col, 'cloth'); }
        function hoodie() {
            return p.s(TOR, o, 'cloth') + '<path d="M176 694C260 730 340 712 403 770C466 712 550 730 630 694L640 720C560 748 470 734 403 792C336 734 250 748 168 720Z" fill="' + DD + '" opacity=".32"/>' +
                p.s('M178 685C170 655 198 640 204 605C206 570 240 556 290 560H520C565 556 600 572 602 608C606 640 634 655 627 688C600 712 470 690 403 747C340 692 215 712 178 685Z', U, 'cloth') + '<path d="M226 592C226 575 250 564 290 564H520C555 564 580 578 578 598C570 640 490 660 403 728C320 665 235 640 226 592Z" fill="' + DD + '"/>' + neckArt(p, sk, 1) +
                flipB(p.s('M338 728Q338 718 348 718T358 728V960H338Z', U, 'cloth'));
        }
        if (k === 'hoodie') return hoodie();
        if (k === 'cape') {
            var flap = 'M355 945C290 970 245 1020 243 1060C243 1078 252 1087 268 1087C372 1097 505 1092 592 1040L616 1026C560 985 470 950 400 905C380 915 370 930 355 945Z';
            return hoodie() + '<g transform="matrix(.763 0 0 .763 -65 -65)">' + p.s('M130 1340C170 1210 230 1130 262 1076L600 1050L470 1340Z', D, 'cloth') + '<g transform="matrix(-1 0 0 1 1236 0)">' + p.s('M130 1340C170 1210 230 1130 262 1076L600 1050L470 1340Z', D, 'cloth') + '</g>' + p.l('M330 1180L250 1330M900 1180L980 1330', DD, 8, 'opacity=".35"') +
                '<path d="M250 1080C372 1110 520 1104 618 1040C716 1104 864 1110 986 1080L990 1104C860 1134 716 1128 618 1066C520 1128 372 1134 246 1104Z" fill="#05052a" opacity=".24"/>' + p.s(flap, o, 'cloth') + '<g transform="matrix(-1 0 0 1 1236 0)">' + p.s(flap, o, 'cloth') + '</g>' + gem(p, 618, 1078, 1) + '</g>';
        }
        if (k === 'tee') return crew(o, D) + '<path d="M520 800L532 784H556L568 800L544 828Z" fill="' + (light(o) > 120 && c.outc !== 'orange' && c.outc !== 'red' ? '#ff3a22' : '#fff') + '"/>';
        if (k === 'stripe') return p.s(TOR, W, 'cloth') + clip(p.l([730, 786, 842, 898].map(function (y) { return 'M20 ' + (y + 46) + 'Q403 ' + (y - 20) + ' 790 ' + (y + 46); }).join(''), o, 22)) + neckArt(p, sk) + p.l('M309 655C313 712 360 734 403 734C446 734 495 712 499 655', o, 18);
        if (k === 'overall') return crew(W, '#dcd8cf') + flipB(p.s('M196 692L262 676L300 790H250Z', o, 'cloth')) + p.s('M246 782Q403 800 560 782L590 960H216Z', o, 'cloth') + p.l('M258 798Q403 814 548 798', lt(o, .4), 5, 'stroke-dasharray="12 9"') + flipB(p.c(276, 794, 15, '#ffc53a', 'cloth')) + p.s('M350 846H456V920Q456 932 444 932H362Q350 932 350 920Z', D, 'cloth') + p.l('M428 850V816', '#ff5a1f', 13);
        if (k === 'vest') return crew('#34333f', '#23222c') + flipB(p.s('M196 694L300 664L372 960H120C140 860 160 760 196 694Z', o, 'cloth') + p.s('M140 838L344 838L354 880H130Z', '#f3f1ea', 'cloth') + p.s('M236 682L278 670L318 838H262Z', '#f3f1ea', 'cloth')) + p.l('M403 760V960', '#1c1b24', 8);
        if (k === 'apron') return crew(W, '#dcd8cf') + p.l('M300 668L286 780M506 668L520 780', o, 22) + p.s('M270 770Q403 792 536 770L566 960H240Z', o, 'cloth') + p.s('M336 860H470V940H336Z', U, 'cloth') + '<path d="M382 812L394 796H414L426 812L404 838Z" fill="' + (c.outc === 'red' || c.outc === 'orange' ? '#fff' : '#ff3a22') + '"/>';
        if (k === 'shirt') return p.s(TOR, lt(o, .62), 'cloth') + neckArt(p, sk, 1) + p.l('M403 740V960', D, 4, 'opacity=".3"') + tie(dk(o, .12)) + flipB(p.s('M312 640L403 722L352 790L286 690Z', lt(o, .78), 'cloth', 'stroke="' + lt(o, .4) + '" stroke-width="3"'));
        if (k === 'suit') return p.s(TOR, o, 'cloth') + p.s('M300 668L403 900L506 668Z', W, 'cloth') + neckArt(p, sk, 1) + tie(c.outc === 'red' ? '#252f5e' : '#e0362c') + flipB(p.s('M316 646L403 722L362 780L296 684Z', '#fff', 'cloth') + p.s('M292 662L403 940L300 820L330 800L244 742Z', U, 'cloth', 'stroke="' + D + '" stroke-width="4" stroke-linejoin="round"')) + '<path d="M552 806H616L610 838H558Z" fill="#fff" opacity=".85"/>';
        if (k === 'turtle') return p.s(TOR, o, 'cloth') + p.s('M302 604Q403 660 504 604L516 690Q403 752 290 690Z', U, 'cloth') + p.l('M330 640L328 704M366 654V720M403 660V726M440 654V720M476 640L478 704', D, 6, 'opacity=".4"');
        if (k === 'varsity') return p.s(TOR, W, 'cloth') + p.s('M208 692L315 655H492L598 692L640 960H166Z', o, 'cloth') + neckArt(p, sk, 1) + flipB(p.s('M292 640Q300 704 403 776L403 734Q330 690 322 634Z', D, 'cloth')) + p.l('M403 770V960', D, 5) + [800, 856, 912].map(function (y) { return p.c(403, y, 12, W, 'cloth'); }).join('') + '<text x="510" y="796" font-size="72" font-weight="900" text-anchor="middle" fill="' + W + '" font-family="Arial Black,Arial,sans-serif">B</text>';
        if (k === 'dress') return p.s(TOR, o, 'cloth') + flipB(p.s('M66 960C60 790 110 712 214 690C250 760 236 860 204 900Q130 900 66 960Z', U, 'cloth')) + neckArt(p, sk) + flipB(p.s('M403 742C350 742 312 712 304 650L270 674C262 750 310 806 380 806C400 800 403 770 403 742Z', '#fffaf2', 'cloth')) + [836, 884].map(function (y) { return p.c(403, y, 11, '#fffaf2'); }).join('');
        if (k === 'hanbok') return p.s(TOR, o, 'cloth') + p.s('M306 652L403 742L336 960H420L470 780L500 652L403 742Z', o) + neckArt(p, sk, 1) + p.s('M494 636L516 670Q470 800 352 900L330 866Q440 770 494 636Z', '#fffaf2', 'cloth') + p.s('M314 636L292 670Q330 730 396 780L416 742Q350 700 314 636Z', '#fffaf2', 'cloth') + p.s('M420 812C470 790 520 800 560 830C520 852 470 850 432 834L470 960H430L404 838Z', c.outc === 'red' ? '#252f5e' : '#d6324a', 'cloth') + p.c(418, 822, 20, dk(c.outc === 'red' ? '#252f5e' : '#d6324a', .2), 'cloth');
        return hoodie();
    }
    function gem(p, x, y, s) { var d = 'M' + (x - 50 * s) + ' ' + (y - 14 * s) + 'L' + (x - 28 * s) + ' ' + (y - 38 * s) + 'H' + (x + 28 * s) + 'L' + (x + 50 * s) + ' ' + (y - 14 * s) + 'L' + x + ' ' + (y + 40 * s) + 'Z'; return '<path d="' + d + '" fill="#ff3d14" stroke="#ff3d14" stroke-width="' + 12 * s + '" stroke-linejoin="round"/><path d="' + d + '" fill="url(#bjTcloth)" opacity=".6"/>' + p.l('M' + (x - 42 * s) + ' ' + (y - 14 * s) + 'L' + (x - 24 * s) + ' ' + (y - 34 * s) + 'H' + (x + 20 * s), '#ffb59b', 5 * s, 'opacity=".8"'); }
    function neckWear(p, k) {
        if (k === 'badge') return p.l('M318 670L400 850L488 670', '#ff5a1f', 12) + p.s('M346 846H460Q470 846 470 856V960H336V856Q336 846 346 846Z', '#ffffff', 'cloth') + '<path d="M384 884L394 872H412L422 884L403 906Z" fill="#ff3a22"/><rect x="378" y="850" width="50" height="8" rx="4" fill="#c9ccd6"/>';
        if (k === 'scarf') return p.s('M470 690L560 700L580 920Q540 940 500 920Z', '#c92f2a', 'cloth') + p.s('M262 640Q403 744 544 640Q578 668 566 716Q403 808 240 716Q230 668 262 640Z', '#e0362c', 'cloth') + p.l('M300 690L286 734M356 716L348 762M450 716L458 762M508 690L520 734', '#fff', 10, 'opacity=".75"');
        if (k === 'chain') return p.l('M316 676C330 760 370 786 403 788C436 786 476 760 490 676', '#f1b93a', 9) + p.s(star(403, 806, 30, 14, 5), '#ffcf4f', 'cloth');
        if (k === 'towel') return flipB(p.s('M286 640Q240 660 232 720L222 930H300L316 720Q330 690 352 704Z', '#fbfaf6', 'cloth') + p.l('M226 884H300M228 862H302', '#4f8fe8', 9));
        if (k === 'bowtie') return flipB(p.s('M403 734L316 690Q296 734 316 784L403 744Z', '#e0362c', 'cloth', 'stroke="#e0362c" stroke-width="8" stroke-linejoin="round"')) + p.c(403, 738, 19, '#b32520', 'cloth');
        if (k === 'gem') return p.l('M318 676C334 740 370 766 403 770C436 766 474 740 488 676', '#2b2a35', 8) + gem(p, 403, 800, .62);
        return '';
    }
    function item(p, k, sk) {
        if (k === 'none') return '';
        var m = '#c9ced8', g = {
            wrench: p.l('M0 96V-60', m, 34) + p.s('M-50 -96C-50 -134 -30 -152 -18 -158V-112H18V-158C32 -150 50 -134 50 -96C50 -56 22 -44 0 -44C-22 -44 -50 -56 -50 -96Z', m, 'cloth'),
            hammer: p.l('M0 100V-70', '#b5743e', 30) + p.s('M-64 -134H44Q70 -128 78 -96Q50 -84 30 -74H-64Z', '#8d929f', 'cloth'),
            roller: p.l('M0 100V10H62V-60H50', '#8d929f', 15) + p.l('M0 110V30', '#ff5a1f', 30) + p.s('M-78 -110H50Q62 -110 62 -98V-38Q62 -26 50 -26H-78Q-90 -26 -90 -38V-98Q-90 -110 -78 -110Z', '#f7c948', 'cloth'),
            coffee: p.s('M-46 -70H46L34 74H-34Z', '#fffaf2', 'cloth') + p.s('M-42 -30H42L37 30H-37Z', '#b5743e', 'cloth') + p.s('M-54 -92H54V-66H-54Z', '#2b2a35', 'cloth'),
            mega: p.s('M-30 -50L80 -126V66L-30 -10Z', '#ff5a1f', 'cloth') + p.s('M-72 -52H-28V-8H-72Q-86 -30 -72 -52Z', '#f7f5f0', 'cloth') + p.l('M80 -128V66', '#f7f5f0', 18) + p.l('M-30 10L-18 84', '#2b2a35', 22),
            pencil: p.l('M0 100V-70', '#f7c948', 36) + p.s('M-18 -78H18L0 -136Z', '#f3d2a6') + '<path d="M-7 -112L0 -136L7 -112Z" fill="#2b2a35"/>' + p.l('M0 100V90', '#f08fb0', 36),
            phone: p.s('M-42 -110H42Q56 -110 56 -96V66Q56 80 42 80H-42Q-56 80 -56 66V-96Q-56 -110 -42 -110Z', '#2b2a35', 'cloth') + '<rect x="-44" y="-94" width="88" height="148" rx="8" fill="#8fd2ff"/><path d="M-20 -30L-8 -46H10L22 -30L1 -4Z" fill="#ff3a22"/>',
            wand: p.l('M0 100V-50', '#6b4632', 18) + p.s(star(0, -96, 56, 26, 5), '#ffcf4f', 'cloth', 'stroke="#ffcf4f" stroke-width="10" stroke-linejoin="round"'),
            heart: p.s(heart(0, -50, 64), '#ef3b3b', 'cloth'),
            flag: p.l('M0 104V-130', '#8d929f', 13) + p.s('M4 -130Q60 -150 110 -124V-50Q60 -72 4 -54Z', '#ff5a1f', 'cloth') + '<path d="M40 -100L50 -112H68L78 -100L59 -78Z" fill="#fff"/>',
            mic: p.l('M0 100V-30', '#2b2a35', 30) + p.c(0, -76, 46, '#8d929f', 'cloth') + p.l('M-36 -76H36M-30 -96H30M-30 -56H30', '#5c606c', 5)
        }[k];
        return g + p.s('M-46 40Q-46 16 -20 16H22Q46 16 46 42V66Q46 96 0 96Q-46 96 -46 66Z', sk, 'skin') + p.l('M-20 40H24M-20 60H24', mix(sk, '#b8532c', .4), 6, 'opacity=".6"');
    }
    function fx(p, k) {
        if (!k) return '';
        var t = { zzz: '<text x="700" y="170" font-size="150" font-weight="900" fill="#7f8cff">Z</text><text x="800" y="60" font-size="100" font-weight="900" fill="#7f8cff">z</text>', idea: p.c(800, 40, 74, '#ffd34d', 'cloth') + '<rect x="774" y="108" width="52" height="36" rx="10" fill="#8d929f"/>', hearts: '<path d="' + heart(760, 110, 56) + '" fill="#ef3b3b"/><path d="' + heart(860, 10, 38) + '" fill="#ff8aa5"/>', notes: p.l('M720 130V20L820 0V110', '#ff5a1f', 16) + '<circle cx="704" cy="134" r="26" fill="#ff5a1f"/><circle cx="804" cy="114" r="26" fill="#ff5a1f"/>', party: [[160, 60, '#ff5a1f'], [260, -20, '#f7c948'], [760, 0, '#6fcab2'], [850, 90, '#7dbdf2'], [680, -50, '#f5a3bf'], [100, 170, '#a995ef']].map(function (c, i) { return '<rect x="' + c[0] + '" y="' + c[1] + '" width="44" height="26" rx="8" fill="' + c[2] + '" transform="rotate(' + (i * 37) + ' ' + c[0] + ' ' + c[1] + ')"/>'; }).join('') }[k];
        return '<g class="bj-fx">' + (t || '') + '</g>';
    }
    function head(p, c, o, id) {
        var sk = row(SKINS, c.skin)[2], hc = row(HAIRC, c.hairc)[2], hk = c.hair, H, F = JAW[c.face] + (hk === 'bald' || hk === 'buzz' ? 'C722 310 640 214 502 214C364 214 282 310 295 480Z' : 'C710 320 640 226 502 226C364 226 295 320 295 480Z');
        if (c.hat !== 'none' && ['band', 'pin', 'bow', 'phones'].indexOf(c.hat) < 0) { if (hk === 'afro') hk = 'curly'; if (hk === 'bun') hk = 'pony'; if (hk === 'pomp') hk = 'crop'; }
        H = HAIR[hk] || {};
        var sh = mix(sk, '#c9602f', .26), cover = ['bob', 'cbob', 'long', 'wave'].indexOf(hk) >= 0;
        var back = (H.b ? p.s(H.b, dk(hc, light(hc) > 90 ? .2 : .06), 'hair') : '') + (hk === 'pony' ? p.l('M676 208L700 300', '#ff5a1f', 26) : hk === 'twin' ? flip(p.l('M238 420L276 520', '#ff5a1f', 26)) : hk === 'bun' ? p.l('M430 156Q502 176 574 156', '#ff5a1f', 22) : hk === 'braid' ? flip(p.l('M196 942H272', '#ff5a1f', 24)) : '');
        var ears = cover ? '' : flip(p.s('M380 584H300C268 576 242 604 244 640C246 676 272 702 304 696H380Z', sh, 'skin'));
        var face = p.s(F, sk, 'skin'), shade = '';
        if (H.f) shade = '<clipPath id="' + id + 'f"><path d="' + F + '"/></clipPath><g clip-path="url(#' + id + 'f)"><path d="' + H.f + '" fill="#b5501f" opacity=".2" transform="translate(5 15)"/></g>';
        else shade = '<ellipse cx="408" cy="330" rx="62" ry="28" fill="#fff" opacity=".35" transform="rotate(-28 408 330)"/>';
        var area = { stubble: 'M180 640C300 690 390 674 502 674C614 674 704 690 824 640V900H180Z', full: c.hair === 'bald' || c.hair === 'buzz' ? 'M180 600L288 520C302 640 336 688 400 686Q502 668 604 686C668 688 702 640 716 520L824 600V900H180Z' : 'M180 400H284C300 620 336 688 400 686Q502 668 604 686C668 688 704 620 720 400H824V900H180Z' }[c.beard];
        var beard = area ? '<clipPath id="' + id + 'w"><path d="' + area + '"/></clipPath><g clip-path="url(#' + id + 'w)">' + (c.beard === 'full' ? p.s(F, hc, 'hair', 'stroke="' + hc + '" stroke-width="18" stroke-linejoin="round"') : '<path d="' + F + '" fill="' + dk(hc, 0) + '" opacity=".17"/>') + '</g>' : c.beard === 'none' ? '' : '<g transform="matrix(1 0 0 .737 0 ' + (c.beard === 'must' ? 152 : 168) + ')">' + (c.beard === 'must' ? p.s('M502 716C470 694 430 706 404 742C440 752 480 748 502 732C526 748 566 752 602 742C576 706 536 694 502 716Z', hc, 'hair') : p.s('M452 800Q502 780 553 800Q556 880 502 896Q450 880 452 800Z', hc, 'hair')) + '</g>';
        var cheek = { none: flip('<ellipse cx="352" cy="698" rx="50" ry="36" fill="url(#bjBlush)" opacity=".5"/>'), blush: flip('<ellipse cx="352" cy="698" rx="58" ry="42" fill="url(#bjBlush)"/>'), freckle: flip([[330, 708], [358, 700], [386, 712], [346, 728], [374, 734]].map(function (x) { return '<circle cx="' + x[0] + '" cy="' + x[1] + '" r="5" fill="#b8532c" opacity=".55"/>'; }).join('')), mole: '<circle cx="668" cy="694" r="7" fill="#4a2c22"/>', band: '<g transform="translate(8 42) rotate(-22 640 690)"><rect x="592" y="672" width="96" height="36" rx="18" fill="#f0c493"/><rect x="622" y="672" width="36" height="36" fill="#e0a76c"/></g>', dirt: p.l('M328 716L368 702M336 740L382 724', '#5c4a42', 11, 'opacity=".45"') }[c.cheek];
        var lip = c.glasses === 'mask' ? '' : mouth(p, c.mouth, sk, c.beard === 'full' && light(hc) < 120);
        return { back: back, front: ears + face + shade + beard + '<clipPath id="' + id + 'g"><path d="' + F + '"/></clipPath><g clip-path="url(#' + id + 'g)">' + '<g transform="translate(0 -30)">' + cheek + '</g></g>' + (c.glasses === 'mask' ? '' : '<g transform="translate(201 257) scale(.6)">' + nose(p, c.nose, sk) + '</g>') + '<g transform="translate(0 -27)">' + lip + '</g>' + brows(p, c.brow, mix(hc, '#1f1e28', .2), hk) + '<g class="bj-eyes">' + eyes(p, c.eyes) + '</g>' + (c.glasses !== 'goggle' ? c.glasses === 'mask' ? '<g transform="translate(0 -24)">' + glasses(p, 'mask') + '</g>' : '<g transform="translate(0 16)">' + glasses(p, c.glasses) + '</g>' : '') + (H.f ? (hk === 'buzz' ? '<g opacity=".86">' + p.s(H.f, hc, 'hair') + '</g>' : p.s(H.f, hc, 'hair')) : '') + (['bob', 'cbob', 'long', 'wave', 'pony', 'bun', 'twin', 'braid'].indexOf(hk) >= 0 && ['none', 'pin', 'bow', 'phones'].indexOf(c.hat) >= 0 ? p.l('M306 348Q350 262 440 234M478 226L490 224', lt(hc, .5), 17, 'opacity=".26"') : '') + (c.glasses === 'goggle' ? '<g transform="translate(0 -128)">' + glasses(p, 'goggle') + '</g>' : '') + hat(p, c) };
    }
    var HM = 'matrix(.872 0 0 .81 -35 -55)', DROP = '<g transform="translate(0 42)">';
    function svg(v, o) {
        o = o || {};
        ready();
        var c = clean(v), size = o.size || 48, mode = o.mode || (size < 44 ? 'head' : 'bust'), id = 'bj' + (++uid), tex = o.tex == null ? size >= 26 : o.tex, p = Pen(tex), sk = row(SKINS, c.skin)[2];
        if (o.eyes) c.eyes = o.eyes;
        if (o.mouth) c.mouth = o.mouth;
        if (o.item) c.item = o.item;
        var H = head(p, c, o, id), headSvg = '<g class="bj-head">', vb, body, bg = row(BGS, c.bg)[2], out = '';
        headSvg = '<g class="bj-head">' + (c.hat === 'hood' ? '<clipPath id="' + id + 'h"><path transform="' + HM2 + '" d="' + HOOD + '"/></clipPath><g clip-path="url(#' + id + 'h)">' : '<g>') + '<g transform="' + HM + '">' + H.front + '</g></g>' + hoodFront(p, c) + '</g>';
        var backSvg = hatBack(p, c) + '<g transform="' + HM + '">' + (c.hat === 'hood' && ['pony', 'twin', 'braid'].indexOf(c.hair) >= 0 ? '' : H.back) + '</g>';
        headSvg = DROP + headSvg + '</g>';
        backSvg = DROP + backSvg + '</g>';
        var long = ['long', 'wave', 'wolf', 'bob', 'cbob'].indexOf(c.hair) >= 0;
        if (mode === 'full' || mode === 'sit') {
            var col = row(COLORS, c.outc)[2], bt = row(BOTTOMS, c.bottom)[2], slv = { overall: '#f7f5f0', apron: '#f7f5f0', stripe: '#f7f5f0', varsity: '#f7f5f0', vest: '#34333f', shirt: lt(col, .62) }[c.outfit] || col, sit = mode === 'sit', trunk = { overall: '#f7f5f0', varsity: '#f7f5f0', vest: col, apron: '#f7f5f0', stripe: '#f7f5f0', shirt: lt(col, .62) }[c.outfit] || col, dress = c.outfit === 'dress' || c.outfit === 'hanbok', bare = dress || c.bottom === 'skirt' || c.bottom === 'shorts', lc = bare ? sk : c.outfit === 'overall' ? col : bt;
            var sil = dress ? 'M360 642C332 660 286 664 271 700C270 744 252 802 238 846Q403 880 568 846C554 802 536 744 535 700C520 664 474 660 446 642Z' : 'M360 642C332 660 286 664 271 700C262 744 268 800 280 836Q403 864 526 836C538 800 544 744 535 700C520 664 474 660 446 642Z', q0 = Pen(false);
            var legs = sit ? '' : flipB(p.s('M318 810H394V896H322Z', lc, 'cloth') + p.s('M300 914C300 884 322 874 344 874H395V926H312Q300 926 300 914Z', '#fbfaf8', 'cloth') + p.l('M308 922H391', '#ff5a1f', 9)) + (c.bottom === 'shorts' && !dress ? flipB(p.s('M300 800H397V858H302Z', bt, 'cloth')) : c.bottom === 'skirt' && !dress ? p.s('M304 800H502L532 872Q403 898 274 872Z', bt, 'cloth') : '');
            var arm = flipB(p.l('M291 706C262 742 248 774 246 800', slv, 62) + p.c(246, 820, 30, sk, 'skin'));
            var torso = '<path d="' + sil + '" fill="' + (c.outfit === 'hanbok' ? (c.outc === 'sky' ? '#e0362c' : '#4f8fe8') : trunk) + '"/>';
            var mini = '<clipPath id="' + id + 'b"><path d="' + sil + '"/><path d="' + (c.outfit === 'hoodie' || c.outfit === 'cape' ? 'M284 540H522V662H284Z' : 'M340 540H466V662H340Z') + '"/></clipPath><g clip-path="url(#' + id + 'b)">' + (c.outfit === 'hanbok' ? '<clipPath id="' + id + 'k"><path d="M200 540H606V736Q403 752 200 736Z"/></clipPath><g clip-path="url(#' + id + 'k)">' : '<g>') + '<g transform="matrix(.5 0 0 .5 201.5 316)">' + outfit(q0, c, sk, id) + ({ overall: q0.s('M216 955H590V1120H216Z', col), apron: q0.s('M240 955H566V1120H240Z', col), varsity: q0.s('M166 955H640V1120H166Z', col), cape: flipB(q0.s('M0 955H295L230 1120H0Z', dk(col, .22))) }[c.outfit] || '') + neckWear(q0, c.neck) + '</g></g></g>' + (c.outfit === 'stripe' ? q0.l('M276 808Q403 828 530 808', col, 12) : c.outfit === 'vest' ? q0.l('M274 786Q403 800 532 786', '#f3f1ea', 18) : '') + (tex ? '<path d="' + sil + '" fill="url(#bjTcloth)"/>' : '') + '<clipPath id="' + id + 'n"><path d="' + sil + '"/><path d="M358 600H448V660H358Z"/></clipPath><path clip-path="url(#' + id + 'n)" d="M300 620H506Q490 676 403 686Q316 676 300 620Z" fill="#2a1238" opacity=".2"/>';
            var sway = legs + arm + torso + mini + (c.item !== 'none' ? '<g transform="translate(572 796) scale(.66)">' + item(p, c.item, sk) + '</g>' : '');
            body = (sit || o.noShadow ? '' : '<ellipse cx="403" cy="924" rx="190" ry="26" fill="#111" opacity=".12"/>') + backSvg + sway + headSvg + (o.fx ? '<g transform="' + HM + '">' + fx(p, o.fx) + '</g>' : '');
            vb = sit ? '3 -110 800 970' : '3 -110 800 1060';
            return '<svg class="bj is-' + mode + (o.live ? ' is-live' : '') + '" viewBox="' + vb + '" width="' + n1(size * 800 / (sit ? 970 : 1060)) + '" height="' + size + '" aria-hidden="true" focusable="false">' + body + '</svg>';
        }
        var k = c.hat === 'hood' ? .836 : TALL[c.hat] || c.hair === 'bun' || c.hair === 'afro' ? .86 : 1, tr = k === 1 ? '' : ' transform="matrix(' + k + ' 0 0 ' + k + ' ' + n1(403 - 403 * k - (c.hat === 'hood' ? 12 : 0)) + ' ' + n1(c.hat === 'hood' ? 54 : 800 - 800 * k - 20) + ')"';
        body = '<g' + tr + '>' + (long ? backSvg + outfit(p, c, sk, id) : backSvg + outfit(p, c, sk, id)) + neckWear(p, c.neck) + headSvg + (mode === 'bust' && c.item !== 'none' ? '<g transform="translate(668 668) rotate(8)">' + item(p, c.item, sk) + '</g>' : '') + (o.fx ? '<g transform="' + HM + '">' + fx(p, o.fx) + '</g>' : '') + '</g>';
        if (o.bg !== false) out = '<rect x="-20" y="-20" width="840" height="840" fill="' + bg + '"/>' + (tex && size > 60 ? '<rect x="0" y="0" width="800" height="800" fill="url(#bjTback)"/>' : '');
        vb = o.vb || (mode === 'head' ? (k === 1 ? '73 56 660 660' : '63 60 680 680') : '0 0 800 800');
        return '<svg class="bj is-' + mode + (o.live ? ' is-live' : '') + '" viewBox="' + vb + '" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false"' + (o.ns ? ' xmlns="http://www.w3.org/2000/svg"' : '') + '>' + (o.ns ? defs() : '') + out + body + '</svg>';
    }
    function png(v, o) {
        o = Object.assign({ size: 1024 }, o || {});
        return new Promise(function (ok, no) {
            var s = svg(v, { size: o.size, mode: 'bust', bg: o.bg, ns: true }), url = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml;charset=utf-8' })), img = new Image();
            img.onload = function () { var c = document.createElement('canvas'); c.width = c.height = o.size; c.getContext('2d').drawImage(img, 0, 0, o.size, o.size); URL.revokeObjectURL(url); c.toBlob(function (b) { if (b) ok(b); else no(new Error('png')); }, 'image/png'); };
            img.onerror = function () { URL.revokeObjectURL(url); no(new Error('png')); };
            img.src = url;
        });
    }
    function mood(m) {
        return { sleep: { eyes: 'sleepy', fx: 'zzz' }, nap: { eyes: 'sleepy', fx: 'zzz' }, coffee: { eyes: 'happy', item: 'coffee' }, cafe: { item: 'coffee' }, game: { eyes: 'spark' }, dj: { eyes: 'happy', fx: 'notes' }, party: { eyes: 'happy', mouth: 'big', fx: 'party' }, proud: { eyes: 'happy', mouth: 'grin', fx: 'party' }, spark: { eyes: 'star', fx: 'idea' }, idea: { eyes: 'star', mouth: 'grin', fx: 'idea' }, present: { item: 'mic', mouth: 'grin' }, love: { eyes: 'heart', fx: 'hearts' } }[m] || {};
    }
    window.SFBanjang = { FIELDS: FIELDS, PRESETS: PRESETS, DEFAULT: DEFAULT, is: is, clean: clean, code: code, random: random, svg: svg, png: png, mood: mood, defs: defs, ready: ready };
})();
