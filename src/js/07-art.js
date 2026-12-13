    /* ------------------------------------------------------------------ */
    /* Кадры и логотипы с TMDB                                             */
    /* ------------------------------------------------------------------ */

    var Art = {
        CACHE_KEY: 'mobui_art_v2',
        TTL: 7 * 24 * 3600 * 1000,
        cache: null,
        waiting: {},

        load: function () {
            if (this.cache) return;
            // кэш 0.3.75–0.3.78 больше не нужен
            try { localStorage.removeItem('mobui_art_v3'); } catch (e) { }
            try { this.cache = JSON.parse(localStorage.getItem(this.CACHE_KEY) || '{}') || {}; }
            catch (e) { this.cache = {}; }
        },

        save: function () {
            var self = this;
            clearTimeout(this.timer);
            this.timer = setTimeout(function () {
                var keys = Object.keys(self.cache);
                if (keys.length > 400) {
                    keys.sort(function (a, b) { return self.cache[a].t - self.cache[b].t; });
                    keys.slice(0, keys.length - 300).forEach(function (k) { delete self.cache[k]; });
                }
                try { localStorage.setItem(self.CACHE_KEY, JSON.stringify(self.cache)); } catch (e) { }
            }, 1000);
        },

        // Тёмный логотип (как синяя надпись The Odyssey) на кадре не читается —
        // такие перекрашиваем в белый
        isDark: function (img) {
            try {
                var w = 48, h = Math.max(8, Math.round(48 * img.naturalHeight / Math.max(1, img.naturalWidth)));
                var canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);

                var px = ctx.getImageData(0, 0, w, h).data;
                var sum = 0, n = 0, soft = 0;

                for (var i = 0; i < px.length; i += 4) {
                    var a = px[i + 3];
                    if (a > 10 && a < 200) soft++;
                    if (a < 128) continue;
                    sum += (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
                    n++;
                }

                if (!(n > 0 && sum / n < 0.55)) return false;
                // Белый силуэт годится только для «чистых» логотипов-надписей. Если у логотипа есть
                // подложка (закрашена большая часть кадра) или мягкие тени и свечение
                // (много полупрозрачных пикселей), силуэт превращается в белое пятно — такой не трогаем
                var cover = n / (w * h);
                if (cover > 0.5 || soft > n * 0.35) return false;
                return true;
            } catch (e) { return false; }
        },

        // Логотип: на языке интерфейса, затем английский, затем на языке оригинала (у русского
        // сериала при украинском интерфейсе часто есть только русский логотип), затем любой
        // Возвращает логотип (объект TMDB) или null — нужен и язык логотипа
        pickLogo: function (logos, orig) {
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            var order = [lang, 'en', orig || 'en', null];

            for (var i = 0; i < order.length; i++) {
                var found = logos.filter(function (l) { return (l.iso_639_1 || null) === order[i] && !/\.svg$/i.test(l.file_path); });
                if (found.length) return found[0];
            }

            return logos.length ? logos[0] : null;
        },

        // Постер без текста для «Постера на всю ширину». В старых записях кэша его нет —
        // дозапрашиваем только его, а не сбрасываем весь кэш (иначе все карточки грузились заново)
        poster: function (card, cb) {
            var self = this;
            this.get(card, function (art) {
                if (art.poster !== undefined) return cb(art.poster);
                var method = (isSeries(card) ? 'tv' : 'movie') + '/' + card.id + '/images?include_image_language=null';
                var done = function (p) {
                    art.poster = p || '';
                    var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
                    if (self.cache[key]) { self.cache[key].poster = art.poster; self.save(); }
                    cb(art.poster);
                };
                try {
                    Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                        var list = (json.posters || []).filter(function (b) { return !b.iso_639_1; });
                        done(list.length ? list[0].file_path : '');
                    }, function () { done(''); });
                } catch (e) { done(''); }
            });
        },

        // Пара «кадр + логотип» для карточки «Продолжить просмотр»: выбирается один раз и дальше
        // не меняется. Сначала главный кадр и главный логотип; если логотип на кадре не читается
        // (мало контраста под ним) — следующий логотип, потом следующий кадр
        PAIR_KEY: 'fldesk_pair_v1',
        pairs: null,

        pair: function (card, cb) {
            var self = this;
            var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
            if (!this.pairs) {
                try { this.pairs = JSON.parse(localStorage.getItem(this.PAIR_KEY) || '{}') || {}; } catch (e) { this.pairs = {}; }
            }
            if (this.pairs[key]) return cb(this.pairs[key]);

            this.get(card, function (art) {
                // Местное название уже нарисовано на кадре — логотип не нужен
                if (art.titled && art.backdrops.length) return cb(self.keep(key, { bd: art.backdrops[0], logo: '' }));
                var bds = (art.bds && art.bds.length) ? art.bds : (card.backdrop_path ? [card.backdrop_path] : []);
                var lgs = (art.lgs && art.lgs.length) ? art.lgs : (art.logo ? [art.logo] : []);
                if (!bds.length) return cb({ bd: '', logo: lgs[0] || '' });
                if (!lgs.length) return cb(self.keep(key, { bd: bds[0], logo: '' }));

                var pairs = [];
                lgs.slice(0, 3).forEach(function (l) { bds.slice(0, 5).forEach(function (b) { pairs.push([b, l]); }); });
                var best = null, i = 0;
                var next = function () {
                    if (i >= pairs.length) return cb(self.keep(key, best ? best.p : { bd: bds[0], logo: lgs[0] }));
                    var pr = pairs[i++];
                    self.contrast(pr[0], pr[1], function (ratio) {
                        var p = { bd: pr[0], logo: pr[1] };
                        if (ratio === null) return cb(self.keep(key, p, true));
                        if (!best || ratio > best.r) best = { p: p, r: ratio };
                        if (ratio >= 2.5) return cb(self.keep(key, p));
                        next();
                    });
                };
                next();
            });
        },

        keep: function (key, p, temp) {
            if (!temp) {
                this.pairs[key] = p;
                try { localStorage.setItem(this.PAIR_KEY, JSON.stringify(this.pairs)); } catch (e) { }
            }
            return p;
        },

        // Картинки для проверки — маленькие (w300) и с CORS, чтобы прочитать их пиксели
        pix: {},
        image: function (path, cb) {
            var self = this;
            if (this.pix[path]) return cb(this.pix[path]);
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function () { self.pix[path] = img; cb(img); };
            img.onerror = function () { cb(null); };
            img.src = tmdbImg(path, 'w300');
        },

        // Контраст (как WCAG) между логотипом и кадром в середине, где логотип лежит.
        // null — пиксели прочитать нельзя (нет CORS)
        contrast: function (bd, logo, cb) {
            var self = this;
            var lum = function (r, g, b) {
                var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
                return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
            };
            this.image(bd, function (bi) {
                self.image(logo, function (li) {
                    if (!bi || !li) return cb(null);
                    try {
                        // кадр: средняя яркость середины (76% ширины, 32% высоты — место логотипа)
                        var cv = document.createElement('canvas'); cv.width = 64; cv.height = 36;
                        var cx = cv.getContext('2d'); cx.drawImage(bi, 0, 0, 64, 36);
                        var d = cx.getImageData(8, 12, 48, 12).data, sb = 0, nb = 0;
                        for (var k = 0; k < d.length; k += 4) { sb += lum(d[k], d[k + 1], d[k + 2]); nb++; }
                        // логотип: средняя яркость непрозрачных пикселей
                        var lw = 64, lh = Math.max(8, Math.round(64 * li.naturalHeight / Math.max(1, li.naturalWidth)));
                        var cl = document.createElement('canvas'); cl.width = lw; cl.height = lh;
                        var lx = cl.getContext('2d'); lx.drawImage(li, 0, 0, lw, lh);
                        var e = lx.getImageData(0, 0, lw, lh).data, sl = 0, nl = 0;
                        for (var j = 0; j < e.length; j += 4) { if (e[j + 3] < 160) continue; sl += lum(e[j], e[j + 1], e[j + 2]); nl++; }
                        if (!nb || !nl) return cb(0);
                        var a = sb / nb, b = sl / nl;
                        cb((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05));
                    } catch (x) { cb(null); }
                });
            });
        },

        get: function (card, cb) {
            this.load();

            var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
            var c = this.cache[key];

            // в старых записях без логотипа не спрашивали логотип на языке оригинала — дозапрашиваем один раз
            var orig = String(card.original_language || '').toLowerCase();
            // старые записи без логотипа: тогда не искали логотип на языке оригинала и кадры с названием — один раз дозапрашиваем
            if (c && c.bds && Date.now() - c.t < this.TTL && (c.ti === 2 || (c.logo && (!orig || orig === 'en')))) return cb(c);

            if (this.waiting[key]) return this.waiting[key].push(cb);
            this.waiting[key] = [cb];

            var self = this;
            var lang = (Lampa.Storage.field('tmdb_lang') || Lampa.Storage.get('language', 'ru') || 'ru').split(/[-_]/)[0];
            // Одним запросом: карточка (жанры — в истории Lampa их не хранит) + кадры и логотипы
            var langs = [lang, 'en'];
            if (orig && langs.indexOf(orig) < 0) langs.push(orig);
            var method = (isSeries(card) ? 'tv' : 'movie') + '/' + card.id + '?append_to_response=images&include_image_language=' + langs.join(',') + ',null';

            var finish = function (art) {
                var cbs = self.waiting[key] || [];
                delete self.waiting[key];
                cbs.forEach(function (f) { try { f(art); } catch (e) { } });
            };

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    var images = json.images || json;

                    // Кадры без текста — в том порядке, как на сайте TMDB, первые три
                    var backs = (images.backdrops || []).filter(function (b) { return !b.iso_639_1; });
                    if (!backs.length) backs = images.backdrops || [];

                    // Постер без текста — для обложки «Полный кавер» на странице онлайна
                    var posters = (images.posters || []).filter(function (b) { return !b.iso_639_1; });

                    // Местный фильм или сериал (логотипа нет или он только на языке оригинала) — берём
                    // кадры TMDB, где название уже нарисовано, на языке интерфейса или оригинала
                    // (у русского сериала — «Backdrops: Russian»): это официальные обложки
                    var lg = self.pickLogo(images.logos || [], orig);
                    var lgLang = lg ? (lg.iso_639_1 || null) : null;
                    var logo = lg ? lg.file_path : '';
                    var titled = [];
                    // логотип на местном языке оригинала (русский у русского сериала) — тоже берём
                    // официальные кадры с названием; английский или логотип на языке интерфейса
                    // для иностранного фильма — оставляем логотип
                    if (!logo || (lgLang && lgLang !== 'en' && (lgLang === orig || lgLang !== lang))) {
                        var pref = [lang, orig].filter(Boolean);
                        titled = (images.backdrops || []).filter(function (b) { return b.iso_639_1 && pref.indexOf(b.iso_639_1) >= 0; });
                        titled.sort(function (a, b) { return pref.indexOf(a.iso_639_1) - pref.indexOf(b.iso_639_1); });
                        // есть кадры с названием — логотип поверх не нужен
                        if (titled.length) logo = '';
                    }

                    // Кандидаты для пары «кадр + логотип» в «Продолжить просмотр»: главный (Primary) кадр
                    // TMDB — первым, дальше кадры без текста по рейтингу; логотипы — в порядке языков
                    var prim = json.backdrop_path || '';
                    var bds = backs.map(function (b) { return b.file_path; });
                    if (prim) bds = [prim].concat(bds.filter(function (f) { return f !== prim; }));
                    var lgs = [];
                    [lang, 'en', orig || 'en', null].forEach(function (lc) {
                        (images.logos || []).forEach(function (l) {
                            if ((l.iso_639_1 || null) === lc && !/\.svg$/i.test(l.file_path) && lgs.indexOf(l.file_path) < 0) lgs.push(l.file_path);
                        });
                    });

                    var art = {
                        bds: bds.slice(0, 6),
                        lgs: lgs.slice(0, 4),
                        backdrops: (titled.length ? titled : backs).slice(0, 3).map(function (b) { return b.file_path; }),
                        titled: titled.length > 0,
                        ti: 2,
                        poster: posters.length ? posters[0].file_path : '',
                        logo: logo,
                        lo: 1,
                        genre: json.genres && json.genres.length ? json.genres[0].name : '',
                        t: Date.now()
                    };

                    self.cache[key] = art;
                    self.save();
                    finish(art);
                }, function () {
                    finish({ backdrops: [], logo: '' });
                });
            } catch (e) { finish({ backdrops: [], logo: '' }); }
        }
    };

