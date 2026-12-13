    /* ------------------------------------------------------------------ */
    /* Фон                                                                 */
    /* ------------------------------------------------------------------ */

    // Размытый фон рисуем через маленький canvas, а не CSS blur: в iOS размытие
    // обрезается по краю окна и края уходят в тень — сверху это выглядело как
    // тёмный градиент под статус-баром. Уменьшенная картинка, растянутая обратно,
    // даёт то же размытие, но цвет доходит до самого края
    var Bg = {
        el: null,
        src: '',
        image: null,
        init: function () {
            var self = this;
            // Два слоя: новый меш рисуется в скрытом и плавно проявляется поверх старого
            this.el = $('<div class="mobui-bg"><canvas class="mobui-bg__img"></canvas><canvas class="mobui-bg__img"></canvas><div class="mobui-bg__overlay"></div></div>');
            $('body').prepend(this.el);

            // Лёгкое зерно поверх, как «Noise» в генераторе меш-градиентов: убирает полосы
            try {
                var nz = document.createElement('canvas');
                nz.width = nz.height = 96;
                var nc = nz.getContext('2d'), nd = nc.createImageData(96, 96);
                for (var q = 0; q < nd.data.length; q += 4) {
                    var vq = 96 + Math.random() * 64;
                    nd.data[q] = nd.data[q + 1] = nd.data[q + 2] = vq;
                    nd.data[q + 3] = 6;
                }
                nc.putImageData(nd, 0, 0);
                // Зерно в один физический пиксель экрана, а не крупными точками
                var dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
                this.el.find('.mobui-bg__overlay').css({
                    'background-image': 'url(' + nz.toDataURL() + ')',
                    'background-size': Math.round(96 / dpr) + 'px'
                });
            } catch (e) { }

            // Фон принадлежит открытой странице: на главной — текущий слайд,
            // на странице фильма/сериала — его собственный постер
            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                if (e.component === 'main') self.fromHero();
                else if (e.component === 'full') self.fromCard(e.object && e.object.card);
                else if (isOnlineComponent(e.component) || e.component === 'uakino_online') {
                    var ost = e.object && e.object.mobuiOnline;
                    if (ost && ost.solidBg) self.solid(ost.solidBg);
                    else if (coverMode() !== 'full') self.fromCard(e.object && e.object.movie, true);
                }
            });

            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' || !e.data || !e.data.movie) return;
                var act = Lampa.Activity.active();
                if (act && act.component === 'full') self.fromCard(e.data.movie);
            });

            var timer;
            window.addEventListener('resize', function () {
                clearTimeout(timer);
                timer = setTimeout(function () { self.draw(); }, 200);
            });
        },
        fromHero: function () {
            var src = $('.mobui-hero').filter(function () { return $(this).data('bg'); }).last().data('bg');
            if (src) this.set(src);
        },

        fromCard: function (card, wide) {
            if (!card) return;
            var path = wide ? (card.backdrop_path || card.poster_path) : (card.poster_path || card.backdrop_path);
            if (path) this.set(tmdbImg(path, 'w500'));
        },

        // Сплошной фон усреднённого цвета картинки — для «Постера на всю ширину»: постер
        // растворяется ровно в этот цвет (как в макете: заливка + затемнение 24%)
        solid: function (src) {
            if (!src || this.src === 'solid:' + src) return;
            this.src = 'solid:' + src;
            var self = this;
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function () {
                if (self.src !== 'solid:' + src) return;
                var rgb = null;
                try {
                    var cv = document.createElement('canvas');
                    cv.width = 24; cv.height = 36;
                    var cx = cv.getContext('2d');
                    cx.drawImage(img, 0, 0, 24, 36);
                    // усреднённый цвет всего постера (низ часто почти чёрный)
                    var d = cx.getImageData(0, 0, 24, 36).data, r = 0, g = 0, b = 0, n = 0;
                    for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
                    rgb = [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
                } catch (e) { }
                if (!rgb) rgb = [20, 20, 20];
                self.el.addClass('mobui-bg--solid').css('background-color', 'rgb(' + rgb.join(',') + ')');
                // статус-бар — тот же цвет с затемнением 24%
                self.color = 'rgb(' + rgb.map(function (v) { return Math.round(v * 0.76); }).join(',') + ')';
                self.paint();
            };
            img.src = src;
        },

        set: function (src) {
            if (!src || src === this.src) return;
            this.src = src;
            if (this.el) this.el.removeClass('mobui-bg--solid');
            var self = this;
            var load = function (cors) {
                var img = new Image();
                if (cors) img.crossOrigin = 'anonymous';
                img.onload = function () {
                    if (self.src !== src) return;
                    self.image = img;
                    self.draw();
                };
                // Сервер картинок без CORS — грузим как обычно, только без подбора цвета
                img.onerror = function () { if (cors && self.src === src) load(false); };
                img.src = src;
            };
            load(true);
        },
        // Фон как в макете: первый экран — меш-градиент из трёх цветов картинки,
        // ниже — один цвет по картинке. Поверх — тёмный слой 64%.
        // Меш едет вверх вместе с прокруткой страницы
        draw: function () {
            var img = this.image;
            if (!img || !this.el) return;

            // Фон как в макете (кадр 2560): сплошной глубокий цвет по картинке — оттенок главного
            // цвета кадра, яркость как у #270918 из макета, сверху затемнение 24%
            var pal0 = this.palette(img);
            var rgb = pal0 ? this.deep(pal0.raw) : [39, 9, 24];
            this.el.find('.mobui-bg__img').removeClass('ready');
            this.el.css('background-color', 'rgb(' + rgb.join(',') + ')');
            this.color = 'rgb(' + rgb.map(function (v) { return Math.round(v * 0.76); }).join(',') + ')';
            this.paint();
        },

        // Цвет из картинки → тот же оттенок с яркостью и насыщенностью фона из макета
        // (#270918: яркость 15%, насыщенность 77%). Серые кадры остаются серыми
        deep: function (c) {
            var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
            var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0;
            var sv = mx ? d / mx : 0;
            if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
            h = (h * 60 + 360) % 360;
            sv = sv < 0.08 ? sv : Math.max(0.45, Math.min(0.8, sv * 1.2));
            var v = 0.153;
            var C = v * sv, X = C * (1 - Math.abs((h / 60) % 2 - 1)), m = v - C, q;
            q = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
            return q.map(function (t) { return Math.round((t + m) * 255); });
        },

        drawMesh: function () {
            var img = this.image;
            if (!img || !this.el) return;

            var layers = this.el.find('.mobui-bg__img');
            var canvas = layers.filter(':not(.ready)')[0] || layers[0];
            var old = layers.not(canvas);
            var w = window.innerWidth;
            var h = window.innerHeight;
            var pal = this.palette(img);

            canvas.width = Math.round(w / 2);
            canvas.height = Math.round(h / 2);
            var c = canvas.getContext('2d');
            var W = canvas.width, H = canvas.height;

            if (pal) {
                this.mesh(c, W, H, pal);
                this.el.css('background-color', 'rgb(' + pal.base.join(',') + ')');
            }
            else {
                // Картинку не дали прочитать (нет CORS) — размытая картинка, как раньше
                var iw = img.naturalWidth, ih = img.naturalHeight;
                if (!iw || !ih) return;
                var small = document.createElement('canvas');
                small.width = Math.max(4, Math.round(w / 32));
                small.height = Math.max(4, Math.round(h / 32));
                var scale = Math.max(w / iw, h / ih);
                var sw = w / scale, sh = h / scale;
                try {
                    small.getContext('2d').drawImage(img, (iw - sw) / 2, 0, sw, sh, 0, 0, small.width, small.height);
                    c.imageSmoothingEnabled = true;
                    c.drawImage(small, 0, 0, W, H);
                } catch (e) { }
            }

            old.removeClass('ready');
            $(canvas).addClass('ready');
            this.scrollFollow();

            this.tint(pal ? pal.top : null);
        },

        // Палитра как у генераторов меш-градиентов: k-средних по уменьшенной обложке.
        // Самый большой кластер (то, чего в обложке больше всего) — сверху, два других
        // заметных цвета — внизу слева (светлее) и справа. Основа ниже первого экрана —
        // главный цвет, сильно затемнённый
        palette: function (img) {
            try {
                var cw = 32, ch = 48;
                var cv = document.createElement('canvas');
                cv.width = cw; cv.height = ch;
                var cx = cv.getContext('2d');
                cx.drawImage(img, 0, 0, cw, ch);
                var d = cx.getImageData(0, 0, cw, ch).data;

                var px = [];
                for (var i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);

                var dist = function (a, b) { var r = a[0] - b[0], g = a[1] - b[1], bl = a[2] - b[2]; return r * r * 0.3 + g * g * 0.59 + bl * bl * 0.11 + (r * r + g * g + bl * bl) * 0.3; };
                var sat = function (c) { var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]); return mx ? (mx - mn) / mx : 0; };
                var lum = function (c) { return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; };

                // Центры: самые далёкие друг от друга пиксели (детерминированно)
                var K = 6, cent = [px[Math.floor(px.length / 2)].slice()];
                while (cent.length < K) {
                    var far = null, fd = -1;
                    for (var p = 0; p < px.length; p += 3) {
                        var md = Infinity;
                        for (var k = 0; k < cent.length; k++) md = Math.min(md, dist(px[p], cent[k]));
                        if (md > fd) { fd = md; far = px[p]; }
                    }
                    cent.push(far.slice());
                }

                var count = [];
                for (var it = 0; it < 8; it++) {
                    var sum = cent.map(function () { return [0, 0, 0]; });
                    count = cent.map(function () { return 0; });
                    px.forEach(function (c) {
                        var bi = 0, bd = Infinity;
                        for (var k = 0; k < cent.length; k++) { var dd = dist(c, cent[k]); if (dd < bd) { bd = dd; bi = k; } }
                        sum[bi][0] += c[0]; sum[bi][1] += c[1]; sum[bi][2] += c[2]; count[bi]++;
                    });
                    cent = cent.map(function (c, k) { return count[k] ? sum[k].map(function (v) { return v / count[k]; }) : c; });
                }

                var cl = cent.map(function (c, k) { return { c: c.map(Math.round), n: count[k] }; })
                    .filter(function (x) { return x.n > 0; });

                // Почти чёрное и почти белое без цвета — не в приоритете
                cl.forEach(function (x) {
                    var l = lum(x.c), sv = sat(x.c);
                    x.w = x.n * (0.4 + sv) * ((l < 28 || (l > 225 && sv < 0.15)) ? 0.25 : 1);
                });
                cl.sort(function (a, b) { return b.w - a.w; });

                var top = cl[0].c;
                var rest = [];
                for (var j = 1; j < cl.length && rest.length < 2; j++) {
                    if (dist(cl[j].c, top) > 1500 && rest.every(function (r) { return dist(r, cl[j].c) > 1500; })) rest.push(cl[j].c);
                }
                while (rest.length < 2) rest.push(cl[Math.min(rest.length + 1, cl.length - 1)].c);
                rest.sort(function (a, b) { return lum(b) - lum(a); });

                // Как в генераторах — чуть сочнее исходника: больше насыщенности и яркости
                var vivid = function (c) {
                    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
                    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), v = mx, sv = mx ? (mx - mn) / mx : 0;
                    var h = 0, dd = mx - mn;
                    if (dd) h = mx === r ? ((g - b) / dd) % 6 : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4;
                    h = (h * 60 + 360) % 360;
                    sv = Math.min(1, sv * 1.35 + 0.05);
                    v = Math.min(1, Math.max(v * 1.15, 0.42));
                    var C = v * sv, X = C * (1 - Math.abs((h / 60) % 2 - 1)), m = v - C, q;
                    q = h < 60 ? [C, X, 0] : h < 120 ? [X, C, 0] : h < 180 ? [0, C, X] : h < 240 ? [0, X, C] : h < 300 ? [X, 0, C] : [C, 0, X];
                    return q.map(function (t) { return Math.round((t + m) * 255); });
                };

                return {
                    raw: top,
                    top: vivid(top),
                    left: vivid(rest[0]),
                    right: vivid(rest[1]),
                    base: top.map(function (v) { return Math.round(v * 0.32); })
                };
            } catch (e) { return null; }
        },

        // Мягкий меш: цвет в каждой точке — смесь трёх цветов с весами по расстоянию
        // (как «Soft Bézier»). Считаем на маленькой сетке и растягиваем со сглаживанием
        mesh: function (c, W, H, pal) {
            var gw = 24, gh = Math.max(24, Math.round(24 * H / W));
            var grid = document.createElement('canvas');
            grid.width = gw; grid.height = gh;
            var gx = grid.getContext('2d');
            var img = gx.createImageData(gw, gh);
            var asp = H / W;

            // Два ярких цвета — в верхних углах, главный цвет обложки — ниже, и он же
            // плавно темнеет в основу: шва между первым экраном и заливкой нет
            var pts = [
                { x: -0.1, y: 0.02 * asp, c: pal.left, k: 1 },
                { x: 1.1, y: -0.02 * asp, c: pal.right, k: 1 },
                { x: 0.5, y: 0.85 * asp, c: pal.top, k: 1.8 }
            ];

            for (var y = 0; y < gh; y++) {
                for (var x = 0; x < gw; x++) {
                    var u = x / (gw - 1), v = y / (gh - 1) * asp;
                    var r = 0, g = 0, b = 0, ws = 0;
                    for (var i = 0; i < 3; i++) {
                        var dx = u - pts[i].x, dy = v - pts[i].y;
                        var w = pts[i].k / Math.pow(dx * dx + dy * dy + 0.02, 1.25);
                        r += pts[i].c[0] * w; g += pts[i].c[1] * w; b += pts[i].c[2] * w; ws += w;
                    }
                    var o = (y * gw + x) * 4;
                    img.data[o] = r / ws; img.data[o + 1] = g / ws; img.data[o + 2] = b / ws; img.data[o + 3] = 255;
                }
            }
            gx.putImageData(img, 0, 0);

            c.imageSmoothingEnabled = true;
            try { c.imageSmoothingQuality = 'high'; } catch (e) { }
            c.drawImage(grid, 0, 0, W, H);

            // Низ первого экрана плавно уходит в основу, ниже — ровная заливка
            var base = 'rgba(' + pal.base.join(',') + ',';
            var fade = c.createLinearGradient(0, H * 0.45, 0, H);
            fade.addColorStop(0, base + '0)');
            fade.addColorStop(1, base + '1)');
            c.fillStyle = fade;
            c.fillRect(0, 0, W, H);
        },

        // Меш занимает первый экран и уезжает вместе со страницей
        scrollFollow: function () {
            var self = this;
            if (this.following) return;
            this.following = true;

            var canvas = this.el.find('.mobui-bg__img');
            var raf = 0;
            var update = function () {
                raf = 0;
                var act = Lampa.Activity.active();
                var top = 0;
                try {
                    var box = act && act.activity && $(act.activity.render()).find('.scroll--over, .scroll').first()[0];
                    if (box) top = box.scrollTop || 0;
                    if (!top && box) {
                        var content = box.querySelector('.scroll__content, .scroll__body');
                        var m = content && /translate3?d?\(\s*[-\d.]+px\s*,\s*(-?[\d.]+)px/.exec(content.style.transform || '');
                        if (m) top = -parseFloat(m[1]);
                    }
                } catch (e) { }
                canvas.css('transform', 'translate3d(0,' + (-Math.max(0, top)) + 'px,0)');
            };

            document.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(update); }, { capture: true, passive: true });
            Lampa.Listener.follow('activity', function (e) { if (e.type === 'start') setTimeout(update, 50); });
            setInterval(function () { if (!raf) raf = requestAnimationFrame(update); }, 500);
        },

        // iOS рисует под статус-баром градиент цветом фона страницы (html/body), поверх
        // шапки. Красим фон страницы в цвет верха фона (с учётом затемнения 64%)
        tint: function (col) {
            var color = StatusBar.color;
            if (col) color = 'rgb(' + Math.round(col[0] * 0.36) + ',' + Math.round(col[1] * 0.36) + ',' + Math.round(col[2] * 0.36) + ')';
            this.color = color;
            this.paint();
        },

        paint: function () {
            if (!this.color) return;
            // Пока открыт плеер — чёрный: iOS заливает этим цветом поля по бокам видео на повёрнутом экране
            var c = document.documentElement.classList.contains('mobui-player-black') ? '#000' : Bg.color;
            [document.documentElement, document.body].forEach(function (el) {
                if (el) el.style.setProperty('background-color', c, 'important');
            });

            // Непрозрачный статус-бар iOS красит цветом theme-color — ставим тот же цвет,
            // что у фона под шапкой, чтобы статус-бар и шапка были одной полосой
            if (StatusBar.lockTheme) StatusBar.lockTheme();
        }
    };

