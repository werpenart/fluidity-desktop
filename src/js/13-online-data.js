    /* ------------------------------------------------------------------ */
    /* Данные для онлайна: плашка, Alloha, рейтинги, «Похожие»             */
    /* ------------------------------------------------------------------ */

    // Плашка над табами: уведомления ленты, «Добавлено в закладки» и т. п.
    var Toast = {
        el: null,
        timer: null,
        tap: null,
        show: function (text, ic, tap, ms) {
            var self = this;
            if (!this.el || !document.body.contains(this.el[0])) {
                this.el = $('<div class="mobui-toast selector"><i class="mobui-toast__icon"></i><div class="mobui-toast__text"></div></div>');
                $('body').append(this.el);
                onTap(this.el, function () {
                    self.el.removeClass('show');
                    if (self.tap) self.tap();
                });
            }
            this.tap = tap || null;
            this.el.find('.mobui-toast__icon').html(icon(ic || 'bell')).toggleClass('mobui-toast__icon--sm', !!ic && ic !== 'bell');
            this.el.find('.mobui-toast__text').text(text);
            this.el.addClass('show');
            clearTimeout(this.timer);
            this.timer = setTimeout(function () { self.el.removeClass('show'); }, ms || 3000);
        }
    };

    // Alloha: качество, рейтинги Кинопоиска и IMDb. Токены публичные — работают у всех без
    // настройки; свой токен из настроек (если введён) идёт первым
    var Alloha = {
        URL: 'https://apbugall.org',
        TOKENS: ['7fda2b04f6ae5e0e228bda812b0dee', '9fd297e16a44f35a4dfdabacb309fb', '952c0171d022d032a13d1a5c7a99fa'],
        mem: {},
        wait: {},

        tokens: function () {
            var own = (Lampa.Storage.get('mobui_alloha_token', '') + '').trim();
            var list = this.TOKENS.slice();
            // разные пользователи начинают с разных токенов, чтобы не упираться в лимит одного
            var shift = Math.floor(Math.random() * list.length);
            list = list.slice(shift).concat(list.slice(0, shift));
            return own ? [own].concat(list) : list;
        },

        // done(data | null): data — объект фильма/сериала из Alloha
        get: function (card, done) {
            if (!card || !card.id) return done(null);
            var key = (isSeries(card) ? 'tv' : 'movie') + card.id;
            if (key in this.mem) return done(this.mem[key]);
            if (this.wait[key]) return this.wait[key].push(done);
            this.wait[key] = [done];

            var self = this;
            var cats = isSeries(card) ? ['serial', 'tv-show', 'anime-serial'] : ['movie', 'anime'];
            var tokens = this.tokens();
            var finish = function (data) {
                self.mem[key] = data;
                var list = self.wait[key] || [];
                delete self.wait[key];
                list.forEach(function (fn) { try { fn(data); } catch (e) { } });
            };

            var ask = function (ci, ti) {
                if (ci >= cats.length) return finish(null);
                if (ti >= tokens.length) return finish(null);
                var xhr = new XMLHttpRequest();
                xhr.open('GET', self.URL + '/v2/movies/tmdb/' + card.id + '?category=' + cats[ci], true);
                xhr.timeout = 10000;
                xhr.setRequestHeader('Authorization', 'Bearer ' + tokens[ti]);
                xhr.setRequestHeader('Accept', 'application/json');
                xhr.onload = function () {
                    if (xhr.status === 404) return ask(ci + 1, ti);
                    if (xhr.status === 401 || xhr.status === 403 || xhr.status === 429) return ask(ci, ti + 1);
                    if (xhr.status !== 200) return finish(null);
                    try {
                        var json = JSON.parse(xhr.responseText);
                        if (json && json.data) finish(json.data);
                        else ask(ci + 1, ti);
                    } catch (e) { finish(null); }
                };
                xhr.onerror = xhr.ontimeout = function () { ask(ci, ti + 1); };
                xhr.send();
            };
            ask(0, 0);
        }
    };

    // Рейтинги IMDb, Rotten Tomatoes, Metacritic, Trakt и Кинопоиска — без ключей у пользователя:
    // Trakt (публичный Client ID) и Alloha отвечают браузеру напрямую. ID даёт TMDB (imdb_id)
    var Ratings = {
        KEY: 'mobui_ratings_v3',
        // Все рейтинги, которые умеем показывать, в постоянном порядке
        LIST: [
            { id: 'imdb', name: 'IMDb', label: 'IMDb' },
            { id: 'rt', name: 'Rotten Tomatoes', label: 'RottenTomatoes' },
            { id: 'rtu', name: 'rate_rtu', label: 'RT Audience' },
            { id: 'kp', name: 'rate_kp', label: 'KinoPoisk' },
            { id: 'mc', name: 'Metacritic', label: 'Metacritic' },
            { id: 'trakt', name: 'Trakt', label: 'Trakt' },
            { id: 'lb', name: 'Letterboxd', label: 'Letterboxd' },
            { id: 'tmdb', name: 'TMDB', label: 'TMDB' },
            { id: 'shiki', name: 'Shikimori', label: 'Shikimori' },
            { id: 'mal', name: 'MyAnimeList', label: 'MyAnimeList' }
        ],

        // По умолчанию: для русского интерфейса — с Кинопоиском, иначе — с Metacritic
        chosen: function () {
            var v = Lampa.Storage.get('mobui_rates', '');
            if (typeof v === 'string' && v) { try { v = JSON.parse(v); } catch (e) { v = null; } }
            if (Array.isArray(v) && v.length) return v.slice(0, 4);
            return Lampa.Storage.get('language', 'ru') === 'ru' ? ['imdb', 'rt', 'kp'] : ['imdb', 'rt', 'mc'];
        },

        // Выбор в настройках: список с флажками, не больше 4
        pick: function (onDone) {
            var self = this;
            var sel = this.chosen();
            var items = this.LIST.map(function (r) {
                return { title: r.name.indexOf('rate_') === 0 ? t(r.name) : r.name, id: r.id, checkbox: true, checked: sel.indexOf(r.id) >= 0 };
            });
            Lampa.Select.show({
                title: t('rates'),
                items: items,
                onCheck: function (item, el) {
                    var on = items.filter(function (x) { return x.checked; });
                    if (on.length > 4) {
                        item.checked = false;
                        $(el).toggleClass('selectbox-item--checked', false);
                        Toast.show(t('rates_max'), 'star-16');
                        return;
                    }
                    Lampa.Storage.set('mobui_rates', JSON.stringify(on.map(function (x) { return x.id; })));
                    if (onDone) onDone();
                },
                onBack: function () { Lampa.Controller.toggle('settings_component'); }
            });
        },

        names: function () {
            var map = {};
            this.LIST.forEach(function (r) { map[r.id] = r.name.indexOf('rate_') === 0 ? t(r.name) : r.name; });
            return this.chosen().map(function (id) { return map[id]; }).filter(Boolean).join(', ');
        },
        // Client ID приложения Fluidity на Trakt: публичный, только чтение открытых данных
        TRAKT: 'fcTnU0EXkWqmmjnXZ2cZfr1W7el-7ygFJBK_hKhKJKU',
        TTL: 3 * 24 * 3600 * 1000,

        cache: function () {
            try { return JSON.parse(localStorage.getItem(this.KEY) || '{}') || {}; } catch (e) { return {}; }
        },

        save: function (id, data) {
            var c = this.cache();
            c[id] = { t: Date.now(), d: data };
            var keys = Object.keys(c);
            if (keys.length > 300) keys.sort(function (a, b) { return c[a].t - c[b].t; }).slice(0, keys.length - 300).forEach(function (k) { delete c[k]; });
            try { localStorage.setItem(this.KEY, JSON.stringify(c)); } catch (e) { }
        },

        get: function (movie, details, done) {
            var self = this;
            var imdb = movie.imdb_id || (details.external_ids || {}).imdb_id || details.imdb_id || '';
            var id = (isSeries(movie) ? 'tv' : 'movie') + movie.id;
            var hit = this.cache()[id];
            var out = hit && Date.now() - hit.t < this.TTL ? $.extend({}, hit.d) : {};
            if (out.imdb || out.rt || out.kp) done(out);

            // Показываем каждый рейтинг, как только он пришёл, а не ждём самого медленного источника
            var pending = 0;
            var finish = function () {
                if (--pending > 0) { if (out.imdb || out.rt || out.kp || out.trakt) done(out); return; }
                self.save(id, out);
                done(out);
            };

            // Trakt — без ключей у пользователя: IMDb, Rotten Tomatoes, Metacritic, Trakt
            if (!out.tr) {
                pending++;
                var kind = isSeries(movie) ? 'shows' : 'movies';
                var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': self.TRAKT };
                var ratingsOf = function (id) {
                    $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/ratings?extended=all', headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (j) {
                            if (!j) return;
                            out.tr = 1;
                            var n = function (o, f) { var v = o && parseFloat(o[f || 'rating']); return isNaN(v) ? 0 : v; };
                            if (n(j.imdb)) out.imdb = n(j.imdb);
                            if (n(j.rotten_tomatoes)) out.rt = Math.round(n(j.rotten_tomatoes));
                            if (n(j.metascore)) out.mc = Math.round(n(j.metascore));
                            if (n(j.trakt)) out.trakt = n(j.trakt);
                            if (n(j.rotten_tomatoes, 'user_rating')) out.rtu = Math.round(n(j.rotten_tomatoes, 'user_rating'));
                            if (n(j.letterboxd)) out.lb = n(j.letterboxd);
                        }).always(finish);
                };
                if (imdb) ratingsOf(imdb);
                else {
                    $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + movie.id + '?type=' + (isSeries(movie) ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                        .done(function (list) {
                            var it = list && list[0] && (list[0].show || list[0].movie);
                            if (it && it.ids && it.ids.trakt) ratingsOf(it.ids.trakt);
                            else finish();
                        }).fail(function () { finish(); });
                }
            }

            // Alloha — без ключей: Кинопоиск и IMDb
            if (!out.al) {
                pending++;
                Alloha.get(movie, function (data) {
                    var r = data && data.rating;
                    if (r) {
                        out.al = 1;
                        if (parseFloat(r.kp)) out.kp = out.kp || parseFloat(r.kp);
                        if (parseFloat(r.imdb)) out.imdb = out.imdb || parseFloat(r.imdb);
                    }
                    finish();
                });
            }

            // Kino API — только с личным ключом: Кинопоиск напрямую (и для русских фильмов,
            // которых нет у Alloha), IMDb, Shikimori и MyAnimeList для аниме
            if (Kino.key() && !out.kn) {
                pending++;
                Kino.title(movie, function (d) {
                    var R = d && d.ratings;
                    if (R) {
                        out.kn = 1;
                        var v = function (x) { var n = parseFloat(x && typeof x === 'object' ? x.value : x); return isNaN(n) ? 0 : n; };
                        if (v(R.kinopoisk)) out.kp = v(R.kinopoisk);
                        if (v(R.imdb)) out.imdb = out.imdb || v(R.imdb);
                        if (v(R.shikimori)) out.shiki = v(R.shikimori);
                        if (v(R.myAnimeList)) out.mal = v(R.myAnimeList);
                        (R.omdb || []).forEach(function (x) {
                            if (x.Source === 'Rotten Tomatoes' && !out.rt) out.rt = parseInt(x.Value, 10) || 0;
                            if (x.Source === 'Metacritic' && !out.mc) out.mc = parseInt(x.Value, 10) || 0;
                        });
                    }
                    finish();
                });
            }

            if (!pending && !(out.imdb || out.rt || out.kp)) done(out);
        }
    };

    // Источник данных Lampa для полного списка «Похожие»: category_full берёт карточки отсюда,
    // а открываются они как обычные карточки TMDB
    var RelSource = {
        name: 'mobui_related',
        store: {},
        init: function () {
            try {
                if (Lampa.Api.sources[this.name]) return;
                var self = this;
                Lampa.Api.sources[this.name] = {
                    list: function (params, done, fail) {
                        var items = self.store[params.url] || [];
                        if (!items.length) return fail && fail();
                        done({ results: items, page: 1, total_pages: 1, total_results: items.length });
                    },
                    full: function (params, done, fail) { Lampa.Api.sources.tmdb.full(params, done, fail); },
                    clear: function () { }
                };
            } catch (e) { }
        }
    };

