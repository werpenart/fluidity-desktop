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

        get: function (card, cb) {
            this.load();

            var key = (isSeries(card) ? 'tv' : 'movie') + '_' + card.id;
            var c = this.cache[key];

            // в старых записях без логотипа не спрашивали логотип на языке оригинала — дозапрашиваем один раз
            var orig = String(card.original_language || '').toLowerCase();
            // старые записи без логотипа: тогда не искали логотип на языке оригинала и кадры с названием — один раз дозапрашиваем
            if (c && Date.now() - c.t < this.TTL && (c.ti === 2 || (c.logo && (!orig || orig === 'en')))) return cb(c);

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

                    var art = {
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

