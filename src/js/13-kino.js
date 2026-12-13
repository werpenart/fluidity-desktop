    /* ------------------------------------------------------------------ */
    /* Kino API (kinoapi.lampac.dev): ключ вводит сам пользователь         */
    /* ------------------------------------------------------------------ */

    // Пока только с личным ключом из настроек Fluidity. Без ключа модуль ничего не делает.
    // Даёт: рейтинги Кинопоиска / IMDb / Shikimori / MyAnimeList, русские описания и кадры
    // серий (в том числе аниме со сквозной нумерацией) и метки заставок/титров для плеера Lampa
    var Kino = {
        BASE: 'https://kinoapi.lampac.dev/api/v1',
        mem: {},
        wait: {},
        marks: {},

        key: function () {
            return String(Lampa.Storage.get('mobui_kino_key', '') || '').trim();
        },

        // Kino API отдаёт тексты на русском или английском
        lang: function () {
            var l = '';
            try { l = Lampa.Storage.field('tmdb_lang'); } catch (e) { }
            l = String(l || Lampa.Storage.get('language', 'ru') || 'ru');
            return l === 'en' ? 'en' : 'ru';
        },

        // Один запрос на адрес за сессию; одинаковые запросы ждут первый
        get: function (path, cb) {
            var key = this.key(), self = this;
            if (!key) return cb(null);
            if (Object.prototype.hasOwnProperty.call(this.mem, path)) return cb(this.mem[path]);
            if (this.wait[path]) return this.wait[path].push(cb);
            this.wait[path] = [cb];
            $.ajax({ url: this.BASE + path, headers: { 'X-API-Key': key }, dataType: 'json', timeout: 10000 })
                .done(function (j) { self.mem[path] = j || null; })
                .fail(function (x) {
                    // «не найдено» запоминаем; перегрузку и сбои сети — нет, спросим в следующий раз
                    if (x && x.status === 404) self.mem[path] = null;
                })
                .always(function () {
                    var list = self.wait[path] || [];
                    delete self.wait[path];
                    var v = self.mem[path] || null;
                    list.forEach(function (f) { try { f(v); } catch (e) { } });
                });
        },

        // Проверка ключа из настроек
        check: function (cb) {
            var key = this.key();
            if (!key) return cb(null);
            $.ajax({ url: this.BASE + '/titles/by/tmdb/27205?type=movie&view=compact', headers: { 'X-API-Key': key }, dataType: 'json', timeout: 10000 })
                .done(function () { cb(true); })
                .fail(function (x) { cb(false, x && x.status); });
        },

        tid: function (movie) {
            return Online.tmdbId(movie);
        },

        title: function (movie, cb) {
            var id = this.tid(movie);
            if (!id) return cb(null);
            this.get('/titles/by/tmdb/' + id + '?type=' + (isSeries(movie) ? 'tv' : 'movie') + '&lang=' + this.lang(), function (j) { cb(j && j.data); });
        },

        episodes: function (tid, season, cb) {
            this.get('/tv/by/tmdb/' + tid + '/seasons/' + season + '/episodes?lang=' + this.lang(), function (j) { cb((j && j.data) || []); });
        },

        // Кадр TMDB приходит полным адресом оригинала — берём путь, размер выберет Lampa
        still: function (url) {
            var m = String(url || '').match(/image\.tmdb\.org\/t\/p\/[^/]+(\/.+)$/);
            return m ? m[1] : (url || '');
        },

        // ---------- кадры серий аниме ----------

        // У TMDB кадры аниме часто не те (сезоны по аркам, сквозные номера). Kino API знает,
        // какая это серия на MyAnimeList / AniList (anime_mapping), а AniList отдаёт к сериям
        // кадры Crunchyroll («Episode 12 - …»). Один запрос на тайтл AniList, без ключа
        thumbs: {},
        thumbWait: {},
        anilist: function (id, cb) {
            var self = this;
            id = parseInt(id, 10);
            if (!id) return cb({});
            if (this.thumbs[id]) return cb(this.thumbs[id]);
            if (this.thumbWait[id]) return this.thumbWait[id].push(cb);
            this.thumbWait[id] = [cb];
            var map = {};
            $.ajax({
                url: 'https://graphql.anilist.co', type: 'POST', contentType: 'application/json', dataType: 'json', timeout: 10000,
                data: JSON.stringify({ query: 'query($id:Int){Media(id:$id,type:ANIME){streamingEpisodes{title thumbnail}}}', variables: { id: id } })
            }).done(function (j) {
                var list = (j && j.data && j.data.Media && j.data.Media.streamingEpisodes) || [];
                list.forEach(function (x) {
                    var m = String(x.title || '').match(/^\s*(?:Episode|Ep\.?)\s*(\d+)/i);
                    if (m && x.thumbnail && !map[+m[1]]) map[+m[1]] = x.thumbnail;
                });
                self.thumbs[id] = map;
            }).always(function () {
                var l = self.thumbWait[id] || [];
                delete self.thumbWait[id];
                l.forEach(function (f) { try { f(map); } catch (e) { } });
            });
        },

        // ---------- пропуск заставок ----------

        // Метки → формат плеера Lampa: { skip: [{ start, end }] } (Lampa сама пропускает
        // или предлагает пропустить — по своей настройке)
        segments: function (d) {
            if (!d) return null;
            var skip = [];
            [['introStart', 'introEnd'], ['recapStart', 'recapEnd'], ['creditsStart', 'creditsEnd'], ['previewStart', 'previewEnd']].forEach(function (p) {
                var a = parseFloat(d[p[0]]), b = parseFloat(d[p[1]]);
                if (!isNaN(a) && !isNaN(b) && b - a >= 3) skip.push({ start: a, end: b });
            });
            return skip.length ? { skip: skip } : null;
        },

        // Заранее, пока открыт онлайн: к нажатию на серию метки уже будут под рукой
        loadMarks: function (movie, season) {
            var id = this.tid(movie), self = this;
            if (!id || !this.key()) return;
            if (!isSeries(movie)) {
                this.get('/titles/by/tmdb/' + id + '/skip-markers?type=movie&view=compact', function (j) {
                    var s = j && self.segments(j.data);
                    if (s) self.marks['m' + id] = s;
                });
                return;
            }
            season = season || 1;
            this.get('/tv/by/tmdb/' + id + '/seasons/' + season + '/skip-markers?episodes=all&limit=500&view=compact', function (j) {
                var missing = [];
                ((j && j.data) || []).forEach(function (e) {
                    var s = self.segments(e && e.data);
                    if (s) self.marks[id + '|' + season + '|' + e.episodeNumber] = s;
                    else if (e && e.episodeNumber) missing.push(e.episodeNumber);
                });
                // Запрос по всему сезону отдаёт только то, что у Kino API уже есть в кэше (у новых
                // сериалов вроде «Nocturne» — ничего). Запрос по одной серии спрашивает базы меток
                // на месте — дозапрашиваем так недостающие серии, по три одновременно, не больше 30
                self.perEpisode(id, season, missing.slice(0, 30));
            });
        },

        perEpisode: function (id, season, list) {
            var self = this, i = 0, busy = 0;
            var next = function () {
                while (busy < 3 && i < list.length) {
                    var ep = list[i++];
                    busy++;
                    (function (ep) {
                        self.get('/tv/by/tmdb/' + id + '/seasons/' + season + '/episodes/' + ep + '/skip-markers', function (j) {
                            var s = j && self.segments(j.data);
                            if (s) self.marks[id + '|' + season + '|' + ep] = s;
                            busy--;
                            next();
                        });
                    })(ep);
                }
            };
            next();
        },

        // Lampac передаёт в плеер season/episode каждой серии — подставляем метки,
        // если у источника своих нет
        attach: function (item) {
            if (!item || typeof item !== 'object' || item.segments || !this.key()) return;
            // трейлер с YouTube — не сам фильм
            if (item.youtube || /youtube\.com|youtu\.be/.test(String(item.url || ''))) return;
            var act = null;
            try { act = Lampa.Activity.active(); } catch (e) { }
            var movie = act && act.movie;
            if (!movie) return;
            var id = this.tid(movie);
            var se = parseInt(item.season, 10) || 1, ep = parseInt(item.episode, 10);
            // UAFresh не передаёт в плеер номер сезона и серии — находим серию на своей странице по названию
            if (isSeries(movie) && !(ep > 0)) {
                var k = this.uafKey(item);
                if (k) { se = k[0]; ep = k[1]; }
            }
            var s = isSeries(movie)
                ? this.marks[id + '|' + se + '|' + ep]
                : this.marks['m' + id];
            if (s) item.segments = JSON.parse(JSON.stringify(s));
        },

        uafKey: function (item) {
            var title = String(item.title || '');
            if (!title) return null;
            var hits = $('.activity--active .uakino-online__item').filter(function () {
                return String(($(this).data('item') || {}).title || '') === title;
            });
            if (hits.length !== 1) return null;
            var m = String(hits.data('mobuiEpKey') || '').match(/^(\d+):(\d+)$/);
            return m ? [+m[1], +m[2]] : null;
        },

        init: function () {
            var self = this;
            var P = Lampa.Player;
            if (!P || P.mobuiKino) return;
            P.mobuiKino = true;
            if (typeof P.play === 'function') {
                var play = P.play;
                P.play = function (data) {
                    try { self.attach(data); (data && data.playlist || []).forEach(function (x) { self.attach(x); }); } catch (e) { }
                    return play.apply(this, arguments);
                };
            }
            if (typeof P.playlist === 'function') {
                var playlist = P.playlist;
                P.playlist = function (list) {
                    try { (list || []).forEach(function (x) { self.attach(x); }); } catch (e) { }
                    return playlist.apply(this, arguments);
                };
            }
        }
    };

