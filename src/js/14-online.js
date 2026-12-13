    /* ------------------------------------------------------------------ */
    /* Онлайн (страница Lampac): структура из макетов, стили — наши        */
    /* ------------------------------------------------------------------ */

    // Страница онлайна остаётся родной страницей Lampac: источники, озвучки, сезоны,
    // запуск серий — всё его. Мы только перестраиваем вид: сверху обложка (кадр +
    // логотип или трейлер), название, рейтинги, описание, ряд выбора источника,
    // сортировки и вида, выбор сезона и озвучки, а серии — сеткой или списком.

    // Настоящее качество файла. Подписи источников врут («Filmix - 2160p» — это лучшее у источника,
    // а не у файла), поэтому при запуске узнаём сами: по списку качеств ссылки, а если его нет —
    // по размеру кадра в плеере. Запоминаем и показываем на бейдже в следующий раз
    var RealQ = {
        KEY: 'mobui_realq',
        RANK: { SD: 1, HD: 2, FHD: 3, '4K': 4 },
        pending: null,
        last: null,
        timer: 0,

        all: function () {
            var o = null;
            try { o = Lampa.Storage.get(this.KEY, '{}'); } catch (e) { }
            return o && typeof o === 'object' ? o : {};
        },

        get: function (k) { return k ? this.all()[k] || '' : ''; },

        put: function (k, q) {
            if (!k || !q) return;
            var o = this.all();
            if (o[k] === q) return;
            delete o[k];
            o[k] = q;
            var keys = Object.keys(o);
            if (keys.length > 400) keys.slice(0, 100).forEach(function (x) { delete o[x]; });
            try { Lampa.Storage.set(this.KEY, o); } catch (e) { }
            try { var a = Lampa.Activity.active(); if (a && a.mobuiOnline) Online.sync(a); } catch (e) { }
        },

        // 3840×1600 у широкоэкранного фильма — тоже 4K: смотрим и на ширину, и на высоту
        dim: function (w, h) {
            if (!w || !h) return '';
            if (w >= 3200 || h >= 1800) return '4K';
            if (w >= 1800 || h >= 1000) return 'FHD';
            if (w >= 1200 || h >= 700) return 'HD';
            return 'SD';
        },

        // Список качеств у ссылки («2160p», «1080p» …) — берём наибольшее
        fromMap: function (map) {
            if (!map || typeof map !== 'object') return '';
            var best = 0;
            Object.keys(map).forEach(function (k) { var n = parseInt(k, 10) || (/4k/i.test(k) ? 2160 : 0); if (n > best) best = n; });
            return Object.keys(map).length > 1 && best ? (best >= 2160 ? '4K' : best >= 1080 ? 'FHD' : best >= 720 ? 'HD' : 'SD') : '';
        },

        // Нажатие на файл и запуск плеера бывают в любом порядке — сводим их, если рядом по времени
        tap: function (k) {
            this.pending = { k: k, t: Date.now() };
            if (this.last && Date.now() - this.last.t < 1500) this.bind(k, this.last.data);
        },

        play: function (data) {
            if (!data || typeof data !== 'object' || data.youtube || /youtube\.com|youtu\.be/.test(String(data.url || ''))) return;
            this.last = { data: data, t: Date.now() };
            if (this.pending && Date.now() - this.pending.t < 60000) this.bind(this.pending.k, data);
        },

        bind: function (k, data) {
            var self = this;
            this.pending = null;
            this.last = null;
            var q = this.fromMap(data.quality);
            if (q) return this.put(k, q);
            // Ссылки без списка качеств — меряем кадр, пока плеер открыт (до минуты, лучшее из увиденного)
            clearInterval(this.timer);
            var best = '', n = 0;
            this.timer = setInterval(function () {
                n++;
                var v = null;
                try { v = Lampa.PlayerVideo.video(); } catch (e) { }
                var d = v ? self.dim(v.videoWidth, v.videoHeight) : '';
                if (d && (!best || self.RANK[d] > self.RANK[best])) { best = d; self.put(k, d); }
                var open = true;
                try { open = Lampa.Player.opened(); } catch (e) { }
                if (n >= 30 || !open) clearInterval(self.timer);
            }, 2000);
        },

        init: function () {
            var self = this;
            var P = Lampa.Player;
            if (!P || P.mobuiRealQ || typeof P.play !== 'function') return;
            P.mobuiRealQ = true;
            var play = P.play;
            P.play = function (data) {
                try { self.play(data); } catch (e) { }
                return play.apply(this, arguments);
            };
            $(document).on('hover:enter', '.online-prestige', function () {
                var k = $(this).data('mobuiQKey');
                if (k) self.tap(k);
            });
        }
    };

    var Online = {
        init: function () {
            var self = this;
            try { RealQ.init(); } catch (e) { }

            // Фильтр Lampac нужен, чтобы открывать его меню из своих кнопок
            try {
                var Orig = Lampa.Filter;
                if (Orig && !Orig.mobui) {
                    var Wrapped = function (object) {
                        var f = new Orig(object);
                        if (object) object.mobuiFilter = f;
                        return f;
                    };
                    Wrapped.prototype = Orig.prototype;
                    Wrapped.mobui = true;
                    Lampa.Filter = Wrapped;
                }
            } catch (e) { }

            Lampa.Listener.follow('activity', function (e) {
                if (e.type !== 'start') return;
                // UAFresh — та же наша страница: его данные и плеер, наш вид
                var uaf = e.component === 'uakino_online' && !!e.object;
                var on = (isOnlineComponent(e.component) && e.object && !self.nova()) || uaf;
                document.body.classList.toggle('mobui-onl', !!on);
                document.body.classList.toggle('mobui-uaf', !!uaf);
                syncHead(); setTimeout(syncHead, 0);
                if (uaf) e.object.mobuiUaf = true;
                var mv = on ? (e.object.movie || {}) : null;
                // «Вы интересовались»: запоминаем открытую страницу онлайна
                if (on && mv && mv.id && !e.object.mobuiOpened) { e.object.mobuiOpened = true; try { Continue.open(mv, true); } catch (err) { } }
                Header.setSub(on ? (mv.name || mv.title || mv.original_name || mv.original_title || '') : '');
                if (on) self.attach(e.object);
            });
        },

        attach: function (object) {
            var self = this;
            var root = $(object.activity && object.activity.render ? object.activity.render() : []);
            if (!root.length) return;
            if (object.mobuiOnline) {
                // Lampac при смене источника пересоздаёт страницу: объект новый (копия старого),
                // а наше состояние переезжает вместе с ним
                var old = object.mobuiOnline;
                Object.defineProperty(old, 'obj', { value: object, writable: true, configurable: true, enumerable: false });
                if (old.bg) Bg.set(old.bg);
                if (old.root[0] !== root[0]) {
                    old.root = root;
                    // новая страница собирается заново — снова скелетон, пока не успокоится
                    old.wait = true;
                    old.lastMut = Date.now();
                    old.waitUntil = Date.now() + 4000;
                    old.holdTop = 0;
                    old.topUntil = Date.now() + 6000;
                    setTimeout(function () { self.sync(object); }, 4100);
                    this.observe(object);
                }
                return this.sync(object);
            }

            var st = object.mobuiOnline = {
                root: root,
                movie: object.movie || {},
                uaf: !!object.mobuiUaf,
                view: Lampa.Storage.get('mobui_online_view', 'grid'),
                reversed: false,
                desc: {},
                epi: {},
                details: null
            };
            // неперечисляемое: Lampa сохраняет объект страницы в JSON, а это ссылка на него же
            Object.defineProperty(st, 'obj', { value: object, writable: true, configurable: true, enumerable: false });

            st.head = this.header(object);

            // Пока данные не собрались — скелетон, потом всё проявляется разом
            st.wait = true;
            st.waitUntil = Date.now() + 5000;
            // Lampac фокусирует последний просмотренный вариант, и Lampa прокручивает к нему —
            // на телефоне страница открывалась не сверху. Пока человек сам не тронул экран, держим верх
            st.holdTop = 0;
            st.topUntil = Infinity;
            setTimeout(function () { self.sync(object); }, 5100);

            this.observe(object);

            this.details(object);
            this.sync(object);
        },

        observe: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            if (st.watch) st.watch.disconnect();
            var timer;
            st.watch = new MutationObserver(function (records) {
                // свои же правки (шапка, подписи серий) не считаем
                var foreign = false;
                for (var i = 0; i < records.length && !foreign; i++) {
                    var n = records[i].target;
                    if (n.nodeType !== 1) n = n.parentNode;
                    if (records[i].type === 'attributes' && !(n && n.closest && n.closest('.time-line, .uakino-online__thumb'))) continue;
                    if (!n || !n.closest || !n.closest('.mobui-online, .mobui-ep__info, .mobui-ep__tags, .mobui-related')) foreign = true;
                }
                if (!foreign) return;
                st.lastMut = Date.now();
                clearTimeout(timer);
                timer = setTimeout(function () { self.sync(object); }, 60);
            });
            st.watch.observe(st.root[0], { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
        },

        // ---------- данные ----------

        details: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            if (!m.id) return;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id + '?append_to_response=' + (tv ? 'content_ratings,aggregate_credits' : 'release_dates,credits') + ',external_ids,recommendations';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    st.details = json || {};
                    self.sync(object);
                    self.fillInfo(object);
                    self.fillPeople(object);
                    self.rates(object);
                    st.relReady = true;
                    self.laterRelated(object);
                }, function () { st.details = st.details || {}; self.sync(object); });
            } catch (e) { st.details = {}; }

            Art.get(m, function (art) {
                st.art = art;
                self.fillCover(object);
            });

            // Ещё не вышел — вместо «Смотреть» кнопка трейлера, ролик нужен в любом виде обложки
            if (coverMode() === 'trailer' || this.upcoming(m)) this.trailer(object);
        },

        // Фильм (или сериал) ещё не вышел: даты нет или она позже сегодняшней
        upcoming: function (m, d) { return Trailers.upcoming(m, d); },

        // Кнопка «Смотреть трейлер • 2:36»: первый ролик, который можно встроить, и его длительность
        trailerTime: function (object) {
            var st = object.mobuiOnline, self = this;
            if (!st.trailerKey || st.trailerAsked) return;
            st.trailerAsked = true;
            var from = (st.trailerList || []).slice(Math.max(0, (st.trailerList || []).indexOf(st.trailerKey)));
            Trailers.probe(from.length ? from : [st.trailerKey], function (key, dur) {
                st.trailerKey = key;
                st.trailerDur = dur || 0;
                self.sync(object);
            });
        },

        autoFold: function (st, folders, srcName) {
            var m = st.movie || {};
            // внутри того же источника вернулись к списку — человек выбирает сам, не мешаем
            var src = srcName + '|' + folders.length + '|' + folders.first().text().replace(/\s+/g, ' ').slice(0, 40);
            st.autoFolded = st.autoFolded || {};
            if (st.autoFolded[src]) return;
            st.autoFolded[src] = true;
            var norm = function (v) { return String(v || '').toLowerCase().replace(/ё/g, 'е').replace(/[^0-9a-zа-яіїєґ]+/gi, ' ').trim(); };
            var names = [m.name, m.title, m.original_name, m.original_title].map(norm).filter(Boolean);
            var year = String((isSeries(m) ? m.first_air_date : m.release_date) || '').slice(0, 4);
            if (!names.length || !year) return;
            // «Красота 2026» и «Красота / The Beauty 2026» — оба подходят по году и русскому названию,
            // но у второго другое оригинальное. Сначала ищем, где совпадают все названия
            var strong = [];
            folders.each(function () {
                var fe = $(this);
                var parts = fe.find('.online-prestige__title').text().split(' / ').map(norm).filter(Boolean);
                var y = (fe.find('.online-prestige__info').text().match(/\b(19|20)\d\d\b/) || [''])[0];
                if (y !== year || !parts.length) return;
                var hit = parts.map(function (p) { return names.indexOf(p) >= 0; });
                if (hit.every(Boolean)) strong.push(fe);
            });
            // Только полное совпадение: «Красота / The Beauty» с другим оригинальным названием —
            // другой сериал, его серии не открываем, даже если он единственный похожий
            var pick = strong.length === 1 ? strong[0] : null;
            if (pick) setTimeout(function () { pick.trigger('hover:enter'); }, 0);
        },

        // Следующий трейлер из списка (предыдущий нельзя встраивать). Нет — трейлера нет
        nextTrailer: function (st) {
            var list = st.trailerList || [];
            var i = list.indexOf(st.trailerKey);
            st.trailerKey = list[i + 1] || null;
            st.trailerDur = 0;
            st.trailerPlayDur = 0;
            return st.trailerKey;
        },

        // «Похожие» после списка: рекомендации TMDB, если их нет — similar. Карточки как на главной
        // «Похожие» — внизу страницы: грузим, когда страница уже показана, чтобы ~20 запросов
        // Trakt/TMDB не соревновались с серыми и самим онлайном за сеть
        laterRelated: function (object) {
            var st = object.mobuiOnline, self = this;
            if (!st || st.wait !== false || !st.relReady || st.relAsked) return;
            st.relAsked = true;
            setTimeout(function () { self.related(object); }, 500);
        },

        related: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);
            var method = (tv ? 'tv/' : 'movie/') + m.id;
            var draw = function (list, path) {
                st.relFull = (list || []).slice();
                list = (list || []).filter(function (it) { return it && it.id && it.poster_path; }).slice(0, 20);
                if (!list.length) return;
                var rel = $(
                    '<div class="items-line mobui-related">' +
                        '<div class="items-line__head"><div class="items-line__title"></div><div class="items-line__more selector"></div></div>' +
                        '<div class="items-line__body"><div class="scroll scroll--horizontal"><div class="scroll__content"><div class="scroll__body"></div></div></div></div>' +
                    '</div>'
                );
                var relTitle = t(tv ? 'o_related_tv' : 'o_related');
                rel.find('.items-line__title').text(relTitle);
                rel.find('.items-line__more').text(t('more'));
                // «Ещё»: подборка Trakt, за ней рекомендации и похожие из TMDB, без повторов
                onTap(rel.find('.items-line__more'), function () {
                    self.relatedAll(object, st.relFull, function (all) {
                        var key = 'k' + m.id + (tv ? 'tv' : 'mv');
                        RelSource.store[key] = all;
                        Lampa.Activity.push({ url: key, title: relTitle, component: 'category_full', source: RelSource.name, page: 1 });
                    });
                });
                var row = rel.find('.scroll__body');
                list.forEach(function (it) {
                    var isTv = !!(it.name || it.first_air_date) && !it.title;
                    if (isTv && !it.original_name) it.original_name = it.name;
                    var card = document.createElement('div');
                    card.className = 'card selector ' + (isTv ? 'card--tv' : 'card--movie');
                    card.innerHTML = '<div class="card__view"><img class="card__img" loading="lazy" alt=""></div><div class="card__title"></div>';
                    card.querySelector('img').src = tmdbImg(it.poster_path, 'w342');
                    card.querySelector('img').onload = function () { card.classList.add('card--loaded'); };
                    card.querySelector('.card__title').textContent = it.title || it.name || '';
                    card.card_data = it;
                    onTap($(card), function () {
                        Lampa.Activity.push({ url: '', component: 'full', id: it.id, method: isTv ? 'tv' : 'movie', card: it, source: 'tmdb' });
                    });
                    row[0].appendChild(card);
                });
                st.rel = rel;
                self.sync(object);
            };
            var rec = (st.details && st.details.recommendations && st.details.recommendations.results) || [];
            var tmdbSimilar = function () {
                try {
                    Lampa.Api.sources.tmdb.get(method + '/similar', {}, function (json) {
                        var sim = (json && json.results) || [];
                        draw(sim.length > rec.length ? sim : rec, method + (sim.length > rec.length ? '/similar' : '/recommendations'));
                    }, function () { draw(rec, method + '/recommendations'); });
                } catch (e) { draw(rec, method + '/recommendations'); }
            };
            var fallback = function () {
                if (rec.length >= 4) return draw(rec, method + '/recommendations');
                tmdbSimilar();
            };
            // Сначала Trakt: подборки у него точнее. Карточки — из TMDB по tmdb id (язык, постер, жанры)
            var kind = tv ? 'shows' : 'movies';
            var hdr = { 'Content-Type': 'application/json', 'trakt-api-version': '2', 'trakt-api-key': Ratings.TRAKT };
            var traktRelated = function (id) {
                $.ajax({ url: 'https://api.trakt.tv/' + kind + '/' + encodeURIComponent(id) + '/related?limit=24', headers: hdr, dataType: 'json', timeout: 10000 })
                    .done(function (list) {
                        var ids = (list || []).map(function (x) { return x && x.ids && x.ids.tmdb; }).filter(Boolean);
                        if (ids.length < 4) return fallback();
                        var got = {}, left = ids.length;
                        ids.forEach(function (tid) {
                            var one = function () { if (--left === 0) {
                                var items = ids.map(function (k) { return got[k]; }).filter(Boolean);
                                if (items.length < 4) fallback(); else draw(items, '');
                            } };
                            try {
                                Lampa.Api.sources.tmdb.get((tv ? 'tv/' : 'movie/') + tid, {}, function (j) { if (j && j.id) got[tid] = j; one(); }, one);
                            } catch (e) { one(); }
                        });
                    })
                    .fail(fallback);
            };
            var imdb = st.details && st.details.external_ids && st.details.external_ids.imdb_id;
            if (imdb) return traktRelated(imdb);
            $.ajax({ url: 'https://api.trakt.tv/search/tmdb/' + m.id + '?type=' + (tv ? 'show' : 'movie'), headers: hdr, dataType: 'json', timeout: 10000 })
                .done(function (r) {
                    var it = r && r[0] && r[0][tv ? 'show' : 'movie'];
                    if (it && it.ids && it.ids.slug) traktRelated(it.ids.slug); else fallback();
                })
                .fail(fallback);
            return;
        },

        // Полный список для «Ещё»: что было в ряду + рекомендации и похожие TMDB
        relatedAll: function (object, first, done) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var method = (tv ? 'tv/' : 'movie/') + st.movie.id;
            var seen = {}, all = [];
            var add = function (arr) {
                (arr || []).forEach(function (it) {
                    if (!it || !it.id || !it.poster_path || seen[it.id] || it.id === st.movie.id) return;
                    seen[it.id] = 1;
                    it.source = 'tmdb';
                    all.push(it);
                });
            };
            add(first);
            add(st.details && st.details.recommendations && st.details.recommendations.results);
            if (st.relSimilar) { add(st.relSimilar); return done(all); }
            var fin = function (json) { st.relSimilar = (json && json.results) || []; add(st.relSimilar); done(all); };
            try { Lampa.Api.sources.tmdb.get(method + '/similar', {}, fin, function () { fin(null); }); } catch (e) { fin(null); }
        },

        // Язык трейлера из настроек: «как в интерфейсе» или конкретный; запасной — английский
        trailer: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            var m = st.movie;
            Trailers.list(m, function (keys) {
                st.trailerList = keys;
                if (keys[0]) {
                    st.trailerKey = keys[0];
                    if (coverMode() === 'trailer') { st.trailer = keys[0]; self.fillCover(object); }
                    else if (self.upcoming(m, st.details)) self.trailerTime(object);
                }
                st.trailerDone = true;
                self.sync(object);
            });
        },

        // ---------- шапка ----------

        header: function (object) {
            var st = object.mobuiOnline;
            var m = st.movie;
            var tv = isSeries(m);

            var head = $(
                '<div class="mobui-online">' +
                    '<div class="mobui-online__cover">' +
                        '<div class="mobui-online__poster">' +
                            '<img class="mobui-online__img" alt="">' +
                            '<img class="mobui-online__logo" alt="">' +
                            '<div class="mobui-online__badges"></div>' +

                            '<div class="mobui-online__bottom">' +
                                '<div class="mobui-btn mobui-btn--white mobui-online__watch">' + icon('play') + '<span></span></div>' +
                                '<div class="mobui-online__progress"></div>' +
                                '<div class="mobui-online__favs"><div class="mobui-online__fav selector">' + icon('bookmark-16') + '</div></div>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="mobui-online__title"></div>' +
                    '<div class="mobui-online__meta mobui-meta"></div>' +
                    '<div class="mobui-online__rates"></div>' +
                    '<div class="mobui-online__descr"></div>' +
                    '<div class="mobui-online__facts"></div>' +
                    '<div class="mobui-online__crew"></div>' +
                    '<div class="mobui-online__people"></div>' +
                    '<div class="mobui-online__more selector"><span>' + esc(t('o_details')) + '</span><span class="mobui-chevron">' + icon('chevron-right') + '</span></div>' +
                    '<div class="mobui-online__sep"></div>' +
                    // Источник — отдельной строкой на всю ширину (в украинском интерфейсе в ряд не влезал)
                    '<div class="mobui-online__pick mobui-online__source selector"><div><small>' + esc(t('o_source')) + '</small><span class="mobui-online__srcline"><span class="mobui-online__q"></span><span class="mobui-online__name"></span></span></div>' + icon('s-chevron') + '</div>' +
                    '<div class="mobui-online__row mobui-online__row--pick">' +
                        '<div class="mobui-online__pick mobui-online__season selector"><div><small></small><b></b></div>' + icon('s-chevron') + '</div>' +
                        '<div class="mobui-online__pick mobui-online__voice selector"><div><small>' + esc(t('o_voice')) + '</small><b></b></div>' + icon('s-chevron') + '</div>' +
                    '</div>' +
                    '<div class="mobui-online__sep mobui-online__sep--tools"></div>' +
                    '<div class="mobui-online__row mobui-online__row--tools">' +
                        '<div class="mobui-online__ctl mobui-online__sort selector">' + icon('o-sort') + '<span>' + esc(t('o_reversed')) + '</span></div>' +
                        '<div class="mobui-online__ctl mobui-online__view selector"><i></i><span></span></div>' +
                    '</div>' +
                    '<div class="mobui-online__ranges"></div>' +
                '</div>'
            );

            // Explorer Lampa дописывает в карточку заглушки («Фильм не найден»), поэтому
            // у сериала берём name, а настоящее название уточняем из TMDB
            head.find('.mobui-online__title').text(tv ? (m.name || m.original_name || '') : (m.mobuiTitle || m.title || m.original_title || ''));
            head.find('.mobui-online__descr').text(m.overview || '');
            head.toggleClass('mobui-online--tv', tv);

            // «Полный кавер»: постер без текста на всю ширину, под шапкой; закладка — справа вверху
            if (coverMode() === 'full') {
                head.addClass('mobui-online--full');
                head.find('.mobui-online__poster').append(head.find('.mobui-online__favs'));
                this.dockFull(object, head);
            }

            var self = this;
            var fav = function () { try { return !!Lampa.Favorite.check(m).book; } catch (e) { return false; } };
            head.find('.mobui-online__fav').toggleClass('on', fav());
            onTap(head.find('.mobui-online__fav'), function () {
                try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                head.find('.mobui-online__fav').toggleClass('on', fav());
                Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
            });
            onTap(head.find('.mobui-online__more'), function () {
                head.toggleClass('mobui-online--open');
                head.find('.mobui-online__more > span').first().text(t(head.hasClass('mobui-online--open') ? 'less' : 'o_details'));
            });
            onTap(head.find('.mobui-online__source'), function () { self.sources(object); });
            onTap(head.find('.mobui-online__season'), function () { if (!head.hasClass('mobui-online--flat')) self.pick(object, 'season'); });
            onTap(head.find('.mobui-online__voice'), function () { self.pick(object, 'voice'); });
            onTap(head.find('.mobui-online__sort'), function () {
                st.reversed = !st.reversed;
                self.sync(object);
            });
            onTap(head.find('.mobui-online__view'), function () {
                st.view = st.view === 'grid' ? 'list' : 'grid';
                Lampa.Storage.set('mobui_online_view', st.view);
                self.sync(object);
            });
            onTap(head.find('.mobui-online__watch'), function () {
                // ещё не вышел — трейлер в плеере Lampa, но со стартом без звука (иначе iPhone ждёт Play)
                if (st.soon && st.trailerKey) {
                    TrailerMute.play(st.trailerKey, st.movie.title || st.movie.name || '');
                    return;
                }
                if (st.next) st.next.trigger('hover:enter');
            });

            return head;
        },

        // Верх постера — у верхнего края шапки (шапка стеклянная, постер просвечивает)
        dockFull: function (object, head) {
            var st = object.mobuiOnline;
            var dock = function () {
                if (document.body.classList.contains('mobui-player-open')) return;
                var hd = document.querySelector('.mobui-head');
                var cover = head.find('.mobui-online__cover')[0];
                if (!hd || !cover || !cover.offsetParent) return;
                cover.style.marginTop = '0px';
                var sc = scrollerOf(head[0]);
                var list = head.closest('.scroll__body')[0];
                var moved = 0;
                try { moved = list ? new DOMMatrix(getComputedStyle(list).transform).m42 : 0; } catch (e) { }
                var top = cover.getBoundingClientRect().top + (sc ? sc.scrollTop : 0) - moved;
                var hr = hd.getBoundingClientRect();
                var gap = top - hr.top;
                cover.style.marginTop = gap > 0 ? -gap + 'px' : '0px';
                cover.style.setProperty('--mu-full-head', Math.round(hr.height) + 'px');
                // скелетон обложки — ровно там же, где будет постер
                if (st.skel) st.skel.find('.mobui-skel__cover').css('margin-top', cover.getBoundingClientRect().top - st.skel[0].getBoundingClientRect().top + 'px');
            };
            st.dock = dock;
            [0, 300, 1000, 2500].forEach(function (ms) { setTimeout(dock, ms); });
            window.addEventListener('resize', dock);

            // Область прокрутки этой страницы начинается от верха шапки (а не под ней):
            // постер в списке заходит под стеклянную шапку и прокручивается вместе со страницей
            var act = head.closest('.activity');
            var mark = function () {
                if (!act.length) act = head.closest('.activity');
                if (act.length && !act.hasClass('mobui-act-full')) {
                    act.addClass('mobui-act-full');
                    try { Lampa.Layer.update(); } catch (e) { }
                    dock();
                }
            };
            var timer;
            var head2 = function () {
                if (!document.body.contains(head[0])) { clearInterval(timer); window.removeEventListener('resize', dock); syncHead(); return; }
                mark();
                syncHead();
            };
            timer = setInterval(head2, 250);
            setTimeout(head2, 0);
        },

        fillCover: function (object) {
            var st = object.mobuiOnline;
            var head = st.head;
            var art = st.art || {};
            var m = st.movie;

            if (st.trailer) {
                if (!head.hasClass('mobui-online--trailer')) {
                    head.addClass('mobui-online--trailer');
                    // Трейлер стартует сам, без звука (иначе iOS не даст автозапуск) и без
                    // интерфейса YouTube: плеер выше блока, его верх и низ с надписями обрезаны.
                    // Кадр-обложка лежит сверху, пока видео реально не пошло
                    var key = st.trailer;
                    var origin = encodeURIComponent(location.origin);
                    var box = $('<div class="mobui-online__trailer">' +
                        '<div class="mobui-online__yt"></div>' +
                        '<img class="mobui-online__poster-img" alt="">' +
                        '<div class="mobui-tr__ui">' +
                            '<div class="mobui-tr__bar">' +
                                '<div class="mobui-tr__btn mobui-tr__toggle"><i class="mobui-tr__i-play">' + icon('play') + '</i><i class="mobui-tr__i-pause">' + icon('pause') + '</i></div>' +
                                '<div class="mobui-tr__time"></div>' +
                                '<div class="mobui-tr__btn mobui-tr__sound">' + icon('volume-x') + icon('volume-2') + '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="mobui-tr__line"><div></div></div>' +
                    '</div>');
                    var thumb = box.find('img');
                    thumb.on('load', function () {
                        // у некоторых роликов нет maxres — YouTube отдаёт заглушку 120×90
                        if (this.naturalWidth < 200 && /maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg';
                    }).on('error', function () { if (/maxres/.test(this.src)) this.src = 'https://i.ytimg.com/vi/' + key + '/hqdefault.jpg'; });
                    thumb.attr('src', 'https://i.ytimg.com/vi/' + key + '/maxresdefault.jpg');

                    // Плеер ровно по блоку 16:9. В Lampa стоит <meta name="referrer" content="never">,
                    // а без referrer YouTube отвечает ошибкой 153 — referrerpolicy на самом iframe
                    var frame = $('<iframe referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" frameborder="0"></iframe>');
                    // nocookie: без рекламы перед роликом (обычный youtube.com её крутит — под обложкой это выглядело как долгая загрузка)
                    frame.attr('src', 'https://www.youtube-nocookie.com/embed/' + key + '?autoplay=1&mute=1&playsinline=1&controls=0&disablekb=1&fs=0&rel=0&iv_load_policy=3&modestbranding=1&enablejsapi=1&origin=' + origin + '&widget_referrer=' + origin);
                    box.find('.mobui-online__yt').append(frame);
                    head.find('.mobui-online__cover').prepend(box);
                    // верх трейлера — вплотную к низу шапки, сколько бы ни было отступа у списка
                    var dock = function () {
                        // Пока открыт плеер (и экран мог быть повёрнут), страница скрыта — замеры неверные
                        if (document.body.classList.contains('mobui-player-open')) return;
                        var hd = document.querySelector('.mobui-head');
                        var cover = head.find('.mobui-online__cover')[0];
                        if (!hd || !cover || !cover.offsetParent) return;
                        // положение считаем «как при прокрутке в самом верху», чтобы отскок
                        // или прокрученный список не сбрасывали отступ
                        cover.style.marginTop = '0px';
                        var sc = scrollerOf(head[0]);
                        var list = head.closest('.scroll__body')[0];
                        var moved = 0;
                        try { moved = list ? new DOMMatrix(getComputedStyle(list).transform).m42 : 0; } catch (e) { }
                        var top = cover.getBoundingClientRect().top + (sc ? sc.scrollTop : 0) - moved;
                        var gap = top - hd.getBoundingClientRect().bottom;
                        cover.style.marginTop = gap > 0 ? -gap + 'px' : '0px';
                    };
                    st.dock = dock;
                    [0, 300, 1000, 2500].forEach(function (ms) { setTimeout(dock, ms); });
                    window.addEventListener('resize', dock);

                    var send = function (func, args) {
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'command', func: func, args: args || [] }), '*'); } catch (e) { }
                    };
                    var reloadAt = null, restoreSound = false;
                    // Надписи YouTube (название, «звук выключен», логотип) крепятся к краям плеера,
                    // а плеер намного выше блока (как в Lampa) — они за краями, прятать под обложкой
                    // нечего. Кадр-обложка держится только до первого кадра видео
                    var muted = true, started = false, playing = false, acted = 0, hideTimer, resume = null, now = 0, cover = null, COVER = 0;
                    // обложка поверх ролика, пока он не дойдёт до until (секунды ролика)
                    var hide = function (from, until) { cover = { until: until || COVER, t: Date.now() }; box.addClass('resuming'); };
                    // Старт и повтор: обложка сходит через долю секунды после первого кадра (без чёрной вспышки)
                    var slow = function () {
                        cover = { slow: true, wall: Date.now() + 250, t: Date.now() };
                        box.addClass('resuming');
                    };
                    // продолжить с точки паузы
                    var resumeAt = function (at) {
                        var back = Math.max(0, at - COVER);
                        hide(back, Math.max(COVER, at));
                        resume = { at: back, t0: Date.now(), wantSound: !muted || restoreSound, tries: 0 };
                        restoreSound = false;
                        send('seekTo', [back, true]); send('playVideo');
                        watch();
                    };

                    // Слой управления: показывается по тапу, сам прячется через 2,5 с, пока видео идёт;
                    // на паузе остаётся
                    var ui = function (on) {
                        clearTimeout(hideTimer);
                        box.toggleClass('ui', !!on);
                        if (on && playing) hideTimer = setTimeout(function () { box.removeClass('ui'); }, 3000);
                    };
                    var clock = function (sec) {
                        sec = Math.max(0, Math.floor(sec || 0));
                        var h = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
                        return (h ? h + ':' + pad2(mm) : mm) + ':' + pad2(ss);
                    };
                    var dur = 0;
                    var setPlaying = function (v) {
                        playing = v;
                        box.toggleClass('paused', !v);
                        if (!v) ui(true);
                    };

                    var onMsg = function (e) {
                        if (!/youtube/.test(e.origin || '')) return;
                        // только свой плеер: у страниц онлайна в истории свои трейлеры
                        if (!frame[0] || e.source !== frame[0].contentWindow) return;
                        var d;
                        try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
                        // Ролик нельзя встраивать (ошибка 150/101: так решил владелец) — следующий
                        // трейлер из списка; кончились — обычная обложка вместо трейлера
                        if (d && d.event === 'onError') {
                            var nk = Online.nextTrailer(st);
                            started = false; playing = false; cover = null; resume = null;
                            box.removeClass('playing resuming idle paused ui');
                            if (nk) {
                                st.trailer = nk;
                                key = nk;
                                thumb.attr('src', 'https://i.ytimg.com/vi/' + nk + '/maxresdefault.jpg');
                                // новый плеер, а не loadVideoById: после ошибки YouTube перестаёт слать события
                                frame.attr('src', String(frame.attr('src')).replace(/\/embed\/[^?]+/, '/embed/' + nk));
                            } else {
                                st.trailer = null;
                                clearInterval(vis);
                                window.removeEventListener('message', onMsg);
                                head.find('.mobui-online__bottom').prepend(head.find('.mobui-online__watch'));
                                head.find('.mobui-online__actions').remove();
                                box.remove();
                                head.removeClass('mobui-online--trailer');
                                Online.fillCover(object);
                                Online.sync(object);
                            }
                            return;
                        }
                        var info = d && d.info;
                        if (!info) return;
                        var st0 = info.playerState;
                        if (info.duration) { if (!st.trailerPlayDur) { st.trailerPlayDur = info.duration; if (st.soon) Online.sync(object); } dur = info.duration; }
                        // пока ролик идёт под обложкой, для человека это загрузка — шкала стоит
                        // на точке, с которой он увидит видео
                        if (typeof info.currentTime === 'number' && dur) {
                            // первые COVER секунд ролика всегда под обложкой — человек их не видит,
                            // поэтому шкала начинается с момента, когда появилась картинка
                            var shown = reloadAt != null ? reloadAt : cover ? (cover.slow ? 0 : cover.until) : info.currentTime;
                            if (!started && !cover) shown = 0;
                            var vis = Math.max(0, shown), vdur = Math.max(1, dur);
                            box.find('.mobui-tr__time').text(clock(vis) + ' / ' + clock(vdur));
                            box.find('.mobui-tr__line > div').css('width', Math.min(100, vis / vdur * 100) + '%');
                        }
                        // YouTube после старта, продолжения и любой перемотки ~5 с держит поверх ролика
                        // название, логотип и «Ещё видео» и сам их гасит. Всё это время ролик идёт
                        // под обложкой; обложка сходит, когда воспроизведение дошло до cover.until
                        if (typeof info.currentTime === 'number') now = info.currentTime;
                        if (!started && (st0 === 1 || (info.currentTime && info.currentTime > 0.2))) {
                            started = true;
                            playing = true;
                            box.removeClass('idle');
                            if (!cover) slow();
                        }
                        if (cover && cover.slow && Date.now() >= cover.wall) {
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (cover && !cover.slow && Date.now() - (cover.t || 0) > 400 && now >= cover.until && now < cover.until + 4) {
                            cover = null;
                            resume = null;
                            box.addClass('playing').removeClass('resuming');
                        }
                        if (typeof st0 === 'number') {
                            if (st0 === 0) {
                                // конец ролика — сначала, так же под обложкой
                                send('seekTo', [0, true]); send('playVideo');
                                slow();
                            }
                            else if (reloadAt != null) { if (st0 === 1) send('pauseVideo'); }
                            else if (Date.now() - acted > 1200 && (st0 === 1 || st0 === 2)) setPlaying(st0 === 1);
                        }
                    };
                    window.addEventListener('message', onMsg);
                    // Обработчик — нативный: при смене источника Lampa пересоздаёт страницу, стирает jQuery-обработчики,
                    // а браузер при переносе шапки перезагружает iframe. Новый плеер начинает с нуля —
                    // продолжаем с того же места: если шёл — сразу, если стоял на паузе — по нажатию «плей»
                    var loads = 0;
                    frame[0].addEventListener('load', function () {
                        loads++;
                        try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                        if (loads === 1 || !started) {
                            send('playVideo');
                            return;
                        }
                        var at = now;
                        restoreSound = restoreSound || !muted;
                        cover = null; resume = null;
                        if (playing && box.hasClass('playing')) { reloadAt = null; resumeAt(at); }
                        else { reloadAt = at; send('pauseVideo'); }
                    });

                    onTap(box.find('.mobui-tr__toggle'), function () {
                        acted = Date.now();
                        if (!started) { send('playVideo'); return; }
                        if (playing) { send('pauseVideo'); setPlaying(false); resume = null; }
                        else {
                            setPlaying(true);
                            ui(true);
                            if (box.hasClass('playing')) { var from = reloadAt != null ? reloadAt : now; reloadAt = null; resumeAt(from); }
                            else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    });
                    // iOS иногда не даёт продолжить ролик со звуком: он висит на загрузке под обложкой.
                    // Тогда запускаем без звука и включаем звук, когда пошло; не вышло — снова пауза
                    var watchTimer;
                    var watch = function () {
                        clearTimeout(watchTimer);
                        watchTimer = setTimeout(function () {
                            if (!resume) return;
                            if (now > resume.at + 0.3) { if (resume.wantSound && muted) send('unMute'); return watch(); }
                            resume.tries++;
                            if (resume.tries === 1) { send('mute'); send('playVideo'); return watch(); }
                            if (resume.tries === 2) { send('seekTo', [resume.at, true]); send('playVideo'); return watch(); }
                            resume = null; cover = null;
                            box.removeClass('resuming');
                            setPlaying(false);
                        }, 3000);
                    };
                    onTap(box.find('.mobui-tr__sound'), function () {
                        muted = !muted;
                        send(muted ? 'mute' : 'unMute');
                        box.toggleClass('sound', !muted);
                        ui(true);
                    });
                    onTap(box, function () {
                        if (!started) { acted = Date.now(); send('playVideo'); return; }
                        ui(!box.hasClass('ui'));
                    });

                    // Автозапуск не сработал (экономия энергии и т. п.) — показываем «play»
                    setTimeout(function () { if (!started) { box.addClass('idle paused ui'); } }, 2500);
                    // Страница ушла в историю (открыли карточку, сменили источник) — трейлер на паузу,
                    // вернулись — продолжаем под обложкой
                    var away = false, kicks = 0;
                    var vis = setInterval(function () {
                        if (!document.body.contains(box[0])) { clearInterval(vis); window.removeEventListener('message', onMsg); send('pauseVideo'); return; }
                        // Lampa не прячет страницы из истории, а кладёт новую поверх: смотрим на активную
                        var act = box.closest('.activity');
                        var shown = !!box[0].offsetParent && (!act.length || act.hasClass('activity--active'));
                        // автозапуск мог не пройти, пока страница была под скелетоном — повторяем
                        if (shown && !started && kicks < 6) {
                            kicks++;
                            try { frame[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui' }), '*'); } catch (e) { }
                            send('playVideo');
                        }
                        if (!shown && playing && !away) { away = true; send('pauseVideo'); }
                        else if (shown && away) {
                            away = false;
                            if (box.hasClass('playing')) resumeAt(now); else { send('playVideo'); if (cover && cover.slow) slow(); }
                        }
                    }, 700);

                    var book = $('<div class="mobui-online__book selector">' + icon('bookmark-16') + '</div>');
                    head.find('.mobui-online__cover').append($('<div class="mobui-online__actions"></div>').append(head.find('.mobui-online__watch')).append(book));
                    var fav = function () { try { return Lampa.Favorite.check(m).book; } catch (e) { return false; } };
                    book.toggleClass('on', !!fav());
                    onTap(book, function () {
                        try { Lampa.Favorite.toggle('book', m); } catch (e) { }
                        book.toggleClass('on', !!fav());
                        Toast.show(t(fav() ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                    });
                }
                return;
            }

            var img = head.find('.mobui-online__img');
            var logo = head.find('.mobui-online__logo');
            var list = art.backdrops && art.backdrops.length ? art.backdrops : (m.backdrop_path ? [m.backdrop_path] : []);
            if (head.hasClass('mobui-online--full')) {
                // постер без текста (название и так ниже); нет такого — обычный постер.
                // Пока не знаем, есть ли он, картинку не ставим — чтобы потом не подменять
                if (!st.art) return;
                if (art.poster === undefined) {
                    var self = this;
                    if (!st.posterAsked) { st.posterAsked = true; Art.poster(m, function () { self.fillCover(object); }); }
                    return;
                }
                list = art.poster ? [art.poster] : (m.poster_path ? [m.poster_path] : list);
            }
            if (list.length && !img.attr('src')) {
                img.on('load', function () { img.addClass('loaded'); });
                img.attr('src', tmdbImg(list[0], 'w780'));
                // Меш-градиент фона — из той же обложки
                st.bg = tmdbImg(list[0], 'w500');
                if (head.hasClass('mobui-online--full')) Bg.solid(st.bg);
                else Bg.set(st.bg);
            }
            if (art.logo && !logo.attr('src') && !head.hasClass('mobui-online--full')) {
                logo[0].crossOrigin = 'anonymous';
                logo.on('load', function () {
                    try { if (Art.isDark(logo[0])) logo.addClass('mobui-wide-logo--light'); } catch (e) { }
                    logo.addClass('loaded');
                });
                logo.on('error', function () {
                    if (logo[0].crossOrigin) { var s = logo.attr('src'); logo[0].removeAttribute('crossorigin'); logo.attr('src', s); }
                });
                logo.attr('src', tmdbImg(art.logo, 'w500'));
            }
        },

        fillInfo: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var tv = isSeries(m);
            var head = st.head;

            // Жанр • годы • возраст • длительность
            var year = String(d.first_air_date || d.release_date || m.first_air_date || m.release_date || '').slice(0, 4);
            if (tv && year && d.status && !/ended|canceled/i.test(d.status)) year += '-';
            else if (tv && year && d.last_air_date && d.last_air_date.slice(0, 4) !== year.slice(0, 4)) year += '–' + d.last_air_date.slice(0, 4);

            var pg = '';
            try { pg = Lampa.Api.sources.tmdb.parsePG(d) || ''; } catch (e) { }
            var run = tv ? ((d.episode_run_time || [])[0] || (d.last_episode_to_air || {}).runtime) : d.runtime;

            // На странице онлайна вместо «Фильм/Сериал» — жанр (как у Trakt): из TMDB, иначе из Trakt, иначе тип
            var rest = [year, pg, run ? run + t('o_min') : ''];
            var genre = cardGenre(d) || cardGenre(m);
            head.find('.mobui-online__meta').html(metaLine([genre || t(tv ? 'series' : 'movie')].concat(rest)));
            if (!genre && m && m.id) traktGenre(m, function (g) {
                if (g) head.find('.mobui-online__meta').html(metaLine([g].concat(rest)));
            });
            if (d.name || d.title) head.find('.mobui-online__title').text(d.name || d.title);
            if (d.overview) head.find('.mobui-online__descr').text(d.overview);
            this.moreToggle(object);

            this.drawRates(object);
            this.moreToggle(object);
        },

        // «Ещё» нужен, если описание не влезает или есть кого показать в составе
        moreToggle: function (object) {
            var head = object.mobuiOnline.head;
            var long = head.find('.mobui-online__descr').text().length > 120;
            head.find('.mobui-online__more').toggle(long || head.find('.mobui-online__person').length > 0);
        },

        // Режиссёр (у сериала — создатель) и главные актёры: показываются, когда описание раскрыто
        fillPeople: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var tv = isSeries(st.movie);
            var head = st.head;

            // Бюджет и сборы (у фильмов; TMDB даёт их в долларах)
            var money = function (v) {
                if (!v) return '';
                var lang = Lampa.Storage.get('language', 'ru');
                if (v >= 1e9) return '$' + (v / 1e9).toFixed(v >= 1e10 ? 0 : 1).replace('.0', '') + (lang === 'en' ? 'B' : lang === 'uk' ? ' млрд' : ' млрд');
                return '$' + Math.round(v / 1e6) + (lang === 'en' ? 'M' : ' млн');
            };
            var facts = [];
            if (!tv && d.budget) facts.push([t('o_budget'), money(d.budget)]);
            if (!tv && d.revenue) facts.push([t('o_revenue'), money(d.revenue)]);
            head.find('.mobui-online__facts').html(facts.map(function (f) {
                return '<div class="mobui-online__rate mobui-online__fact"><b>' + esc(f[1]) + '</b><small>' + esc(f[0]) + '</small></div>';
            }).join(''));

            var pill = function (p) {
                var el = $(
                    '<div class="mobui-person mobui-person--sm mobui-online__person selector">' +
                        '<div class="mobui-person__photo"></div>' +
                        '<div class="mobui-person__body"><div class="mobui-person__name"></div><div class="mobui-person__roles mobui-meta"></div></div>' +
                    '</div>'
                );
                el.find('.mobui-person__name').text(p.name);
                el.find('.mobui-person__roles').text(p.role || '').toggle(!!p.role);
                if (p.photo) el.find('.mobui-person__photo').append($('<img alt="">').attr('src', tmdbImg(p.photo, 'w185')));
                else el.find('.mobui-person__photo').text((p.name || '?').charAt(0));
                onTap(el, function () {
                    Lampa.Activity.push({ url: '', title: p.name, component: 'actor', id: p.id, source: 'tmdb' });
                });
                return el;
            };

            // Режиссёр (у сериала — создатели) — отдельно
            var crew = [];
            if (tv) (d.created_by || []).slice(0, 2).forEach(function (p) { crew.push({ id: p.id, name: p.name, photo: p.profile_path }); });
            else ((d.credits && d.credits.crew) || []).filter(function (p) { return p.job === 'Director'; }).slice(0, 2).forEach(function (p) {
                crew.push({ id: p.id, name: p.name, photo: p.profile_path });
            });
            var crewBox = head.find('.mobui-online__crew').empty();
            if (crew.length) {
                crewBox.append('<div class="mobui-online__label">' + esc(t(tv ? 'o_creator' : 'o_director')) + '</div>');
                var cr = $('<div class="mobui-online__strip"></div>');
                crew.forEach(function (p) { cr.append(pill(p)); });
                crewBox.append(cr);
            }

            // Актёры — строкой ниже
            var cast = tv ? ((d.aggregate_credits && d.aggregate_credits.cast) || []) : ((d.credits && d.credits.cast) || []);
            var box = head.find('.mobui-online__people').empty();
            if (cast.length) {
                box.append('<div class="mobui-online__label">' + esc(t('o_cast')) + '</div>');
                var row = $('<div class="mobui-online__strip"></div>');
                cast.slice(0, 12).forEach(function (p) {
                    var role = tv ? ((p.roles || [])[0] || {}).character : p.character;
                    row.append(pill({ id: p.id, name: p.name, role: role, photo: p.profile_path }));
                });
                box.append(row);
            }
            this.moreToggle(object);
        },

        // Рейтинги: TMDB сразу, IMDb / Rotten Tomatoes / Кинопоиск — когда придут
        rates: function (object) {
            var self = this;
            var st = object.mobuiOnline;
            if (!isSeries(st.movie)) Kino.loadMarks(st.movie);
            Ratings.get(st.movie, st.details || {}, function (r) {
                st.rates = r;
                self.drawRates(object);
            });
        },

        drawRates: function (object) {
            var st = object.mobuiOnline;
            var d = st.details || {};
            var m = st.movie;
            var r = st.rates || {};
            var out = [];
            var vals = {
                imdb: r.imdb || parseFloat(m.imdb_rating || 0),
                rt: r.rt,
                rtu: r.rtu,
                kp: r.kp || parseFloat(m.kp_rating || 0),
                mc: r.mc,
                trakt: r.trakt,
                lb: r.lb,
                shiki: r.shiki,
                mal: r.mal,
                tmdb: parseFloat(d.vote_average || m.vote_average || 0)
            };
            var fmt = function (id, v) {
                if (id === 'rt' || id === 'rtu') return Math.round(v) + '%';
                if (id === 'mc') return String(Math.round(v));
                return v.toFixed(1);
            };
            Ratings.chosen().forEach(function (id) {
                var meta = Ratings.LIST.filter(function (x) { return x.id === id; })[0];
                if (meta && vals[id]) out.push([fmt(id, vals[id]), meta.label]);
            });
            // Меньше трёх из выбранного — добираем следующими доступными по списку
            if (out.length < 3) {
                var have = Ratings.chosen();
                // у аниме первым добираем Shikimori
                var order = Ratings.LIST.slice().sort(function (x, y) { return (y.id === 'shiki') - (x.id === 'shiki'); });
                order.forEach(function (meta) {
                    if (out.length >= 3 || have.indexOf(meta.id) >= 0 || !vals[meta.id]) return;
                    out.push([fmt(meta.id, vals[meta.id]), meta.label]);
                });
            }
            st.head.find('.mobui-online__rates').html(out.slice(0, 4).map(function (x) {
                return '<div class="mobui-online__rate"><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div>';
            }).join('')).toggle(out.length > 0);
        },

        // ---------- выбор источника, сезона, озвучки ----------

        // Узкий экран или длинные подписи («Зворотний», «Список»): если имени источника тесно,
        // источник встаёт на всю ширину, а «Обратный» и «Сетка/Список» — строкой ниже
        // Диапазоны серий по 50 от первой серии в списке: 151–200, 201–250…
        // Показываем выбранный, остальные серии прячем (и не грузим для них кадры).
        // По умолчанию — диапазон, где серия «Продолжить»; при смене озвучки, если серий
        // выбранного диапазона нет, — тоже он
        ranges: function (object, head, nums, items) {
            var st = object.mobuiOnline, box = head.find('.mobui-online__ranges');
            if (nums.length <= 50) { box.empty().css('display', 'none'); st.range = null; return null; }
            var lo = Math.min.apply(null, nums), hi = Math.max.apply(null, nums), list = [];
            for (var a = lo; a <= hi; a += 50) {
                var b = a + 49;
                var has = nums.some(function (n) { return n >= a && n <= b; });
                if (has) list.push({ from: a, to: Math.min(b, hi) });
            }
            var cur = st.range;
            var valid = cur && list.some(function (r) { return r.from === cur.from && r.to === cur.to; });
            if (!valid) {
                // где продолжать: первая непросмотренная после последней начатой
                var last = -1;
                items.each(function (i) { var es = epState($(this)); if (es.seen || es.pct > 0) last = i; });
                var target = last < 0 ? nums[0] : nums[last];
                if (last >= 0 && epState(items.eq(last)).seen && last + 1 < nums.length) target = nums[last + 1];
                cur = list.filter(function (r) { return target >= r.from && target <= r.to; })[0] || list[0];
                st.range = cur;
            }
            var sig = list.map(function (r) { return r.from + '-' + r.to; }).join(',') + '|' + cur.from;
            if (box.data('sig') !== sig) {
                box.data('sig', sig).empty().css('display', '');
                var self = this;
                list.forEach(function (r) {
                    var chip = $('<div class="mobui-online__range selector">' + r.from + ' - ' + r.to + '</div>');
                    chip.toggleClass('on', r.from === cur.from);
                    onTap(chip, function () {
                        st.range = r;
                        self.sync(object);
                    });
                    box.append(chip);
                });
                var on = box.find('.on')[0];
                if (on) box[0].scrollLeft = Math.max(0, on.offsetLeft - 16);
            }
            return cur;
        },

        fitCtl: function (head) {
            var row = head.find('.mobui-online__source').closest('.mobui-online__row');
            var name = head.find('.mobui-online__name')[0];
            if (!row.length || !name) return;
            row.removeClass('mobui-online__row--wrap');
            if (!name.offsetParent) return;
            if (name.clientWidth < 72 || name.scrollWidth > name.clientWidth + 1) row.addClass('mobui-online__row--wrap');
        },

        sources: function (object) {
            object = this.cur(object);
            this.hold(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return this.uafButton(object, 'source');
            var f = object.mobuiFilter;
            if (!f) return;
            var list = f.get('sort') || [];
            var items = list.map(function (x) {
                var p = srcParse(x.title, x.source);
                return { title: p.name, source: x.source, selected: !!x.selected, ghost: x.ghost };
            });

            SelectBox.pick = {
                badges: list.map(function (x) { return srcParse(x.title).q; }),
                dots: list.map(function (x) { return !x.ghost; })
            };
            Lampa.Select.show({
                title: t('o_source'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    var orig = list.filter(function (x) { return x.source === a.source; })[0] || a;
                    if (orig.selected) return Lampa.Controller.toggle('content');
                    f.onSelect('sort', orig);
                }
            });
        },

        // Сменили источник, сезон или озвучку: Lampac перерисует список, сбросит прокрутку наверх и
        // прокрутит к последней просмотренной серии этого сезона (если такая есть — поэтому «иногда»).
        // Держим страницу там, где человек нажал, пока он сам не тронет экран
        hold: function (object) {
            var st = object && object.mobuiOnline;
            if (!st || !st.sc) return;
            st.holdTop = st.sc.scrollTop;
            st.topUntil = Date.now() + 10000;
        },

        pick: function (object, type) {
            object = this.cur(object);
            this.hold(object);
            if (object.mobuiOnline && object.mobuiOnline.uaf) return type === 'voice' ? this.uafButton(object, 'voice') : this.uafSeason(object);
            var f = object.mobuiFilter;
            if (!f) return;
            var a = (f.get('filter') || []).filter(function (x) { return x.stype === type; })[0];
            if (!a || !a.items) return;

            SelectBox.pick = {};
            Lampa.Select.show({
                title: a.title,
                items: a.items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (b) {
                    a.items.forEach(function (x) { x.selected = false; });
                    b.selected = true;
                    a.subtitle = b.title;
                    f.onSelect('filter', a, b);
                }
            });
        },

        // ---------- синхронизация с тем, что нарисовал Lampac ----------

        // Nova Plus перерисовывает ту же страницу по-своему: вдвоём получаются дубли,
        // поэтому при включённой Nova наш онлайн не включается
        nova: function () {
            try { return !!(Lampa.Filter && Lampa.Filter.nova_plus_wrapped) && Lampa.Storage.get('nova_plus_enabled', true) !== false; } catch (e) { return false; }
        },

        // Кнопки и колбэки помнят объект страницы на момент создания — берём актуальный
        cur: function (object) {
            return (object && object.mobuiOnline && object.mobuiOnline.obj) || object;
        },

        // Перерисовка страницы онлайна. Её вызывают со всех сторон (наблюдатель за разметкой,
        // ответы TMDB по каждому сезону, нажатия) — на списке в 1000 серий это тормозило всё
        // приложение, вплоть до табов. Поэтому: не чаще раза в 120 мс (последний вызов не теряется)
        // и только пока страница на экране — ушли с неё, догоним при возвращении
        sync: function (object) {
            object = this.cur(object);
            var st = object && object.mobuiOnline;
            if (!st) return;
            var act = null;
            try { act = Lampa.Activity.active(); } catch (e) { }
            if (act && act !== object && act.mobuiOnline !== st) return;
            var self = this, now = Date.now();
            if (st.syncT) return;
            var wait = 120 - (now - (st.syncAt || 0));
            if (wait <= 0) { st.syncAt = now; this.syncNow(object); return; }
            st.syncT = setTimeout(function () { st.syncT = 0; st.syncAt = Date.now(); self.syncNow(object); }, wait);
        },

        syncNow: function (object) {
            object = this.cur(object);
            var st = object.mobuiOnline;
            if (!st) return;
            var root = st.root;
            var head = st.head;
            var body = this.listBody(st);
            if (!body.length) return;

            this.guard(body[0], head[0]);
            if (head[0].parentNode !== body[0] || body[0].firstChild !== head[0]) body.prepend(head);
            // Nova Plus перестраивает ту же страницу онлайна по-своему: прячет всё, кроме своего блока
            // (и нашу шапку на «не найдено»). Fluidity уже делает эту страницу — снимаем с неё область
            // Nova Plus (все его стили завязаны на этот класс) и прячем его блок. Nova Plus возвращает
            // класс — следим и снимаем снова (не больше 50 раз, чтобы не спорить бесконечно)
            var nova = head.closest('.nova-plus-scope, .mobui-nova-off');
            if (nova.length && !nova[0].mobuiNova) {
                var nel = nova[0], fights = 0;
                var off = function () {
                    if (!/\bnova-plus-(scope|chips)\b/.test(nel.className) || fights > 50) return;
                    fights++;
                    nel.classList.remove('nova-plus-scope', 'nova-plus-chips');
                };
                nel.classList.add('mobui-nova-off');
                off();
                nel.mobuiNova = new MutationObserver(off);
                nel.mobuiNova.observe(nel, { attributes: true, attributeFilter: ['class'] });
            }
            var sc = scrollerOf(body[0]);
            if (sc && !sc.mobuiTop) {
                sc.mobuiTop = true;
                var touched = function () { st.topUntil = 0; };
                sc.addEventListener('touchstart', touched, { passive: true });
                sc.addEventListener('wheel', touched, { passive: true });
                sc.addEventListener('scroll', function () {
                    var top = st.holdTop || 0;
                    if (Date.now() < (st.topUntil || 0) && Math.abs(sc.scrollTop - top) > 1) sc.scrollTop = top;
                }, { passive: true });
            }
            st.sc = sc;
            if (sc && Date.now() < (st.topUntil || 0) && Math.abs(sc.scrollTop - (st.holdTop || 0)) > 1) sc.scrollTop = st.holdTop || 0;
            if (st.rel && body[0].lastChild !== st.rel[0]) body.append(st.rel);
            body.toggleClass('mobui-ep--list', st.view === 'list').toggleClass('mobui-ep--grid', st.view !== 'list').toggleClass('mobui-ep--movie', !isSeries(st.movie));

            var m = st.movie;
            var tv = isSeries(m);
            if (st.uaf) this.uafAdapt(body);
            var f = st.uaf ? this.uafFilter(object) : object.mobuiFilter;

            // Источник, сезон, озвучка
            var src = f ? (f.get('sort') || []).filter(function (s) { return s.selected; })[0] : null;
            // Сменили источник — у нового свой список вариантов: снова можно выбрать за человека (autoFold)
            var srcName = src ? (src.source || src.title || '') : '';
            if (st.foldSrc !== srcName) { st.foldSrc = srcName; st.autoFolded = {}; }
            var filt = f ? (f.get('filter') || []) : [];
            var season = filt.filter(function (x) { return x.stype === 'season'; })[0];
            var voice = filt.filter(function (x) { return x.stype === 'voice'; })[0];

            var sp = srcParse(src ? src.title : '', src && src.source);
            st.srcQ = sp.q;
            head.find('.mobui-online__name').text(src ? sp.name : t('o_source'));
            head.find('.mobui-online__q').text(sp.q).toggle(!!sp.q);
            // Сериал без деления на сезоны (у источника один сезон или вкладки нет): вместо сезона —
            // какие серии есть у этой озвучки, без шторки; длинный список делим на диапазоны по 50
            var seasonsN = season && season.items ? season.items.length : 0;
            // Больше 50 серий — диапазоны; меньше — прежний вид: «Серий: 16» сверху, сезон снизу
            aliasPrestige(body);
            // Lampac дописывает в конец «ещё не вышедшие» серии из TMDB (полупрозрачные, без запуска),
            // считая, что номера у источника и TMDB совпадают. При сквозной нумерации (озвучка с
            // 931–960, а 1-й сезон TMDB — 61 серия) это серии 31–61, которых у озвучки нет. Прячем те,
            // что меньше последней настоящей серии; настоящие будущие серии остаются
            var realMax = 0, realMin = 0;
            if (tv) {
                var all = body.find('.online-prestige--full');
                var epNum = function (n) { return parseInt($(n).find('.online-prestige__episode-number').first().text(), 10) || 0; };
                var ghost = function (n) { return n.style && n.style.opacity === '0.5'; };
                all.each(function () {
                    if (ghost(this)) return;
                    var n = epNum(this);
                    if (!n) return;
                    realMax = Math.max(realMax, n);
                    realMin = realMin ? Math.min(realMin, n) : n;
                });
                all.each(function () { $(this).toggleClass('mobui-ep--ghost', ghost(this) && epNum(this) <= realMax); });
            }
            var listLen = body.find('.online-prestige--full').not('.mobui-ep--ghost').length;
            // Новый вид («Эпизоды 931–960») — когда источник отдаёт не сезон, а набор серий со сквозной
            // нумерацией: сезона у него нет или он один, но серии не укладываются в этот сезон на TMDB
            // (номера больше, чем серий в 1-м сезоне TMDB, или начинаются не с 1). Настоящий сезон
            // (мини-сериал, Санта-Барбара по сезонам) — прежний вид «Серий: 200 / Сезон 1»
            var oneSeason = tv && !st.uaf && seasonsN <= 1 && listLen > 0 &&
                (!season || (parseInt(String(season.subtitle || '').replace(/\D+/g, ''), 10) || 1) === 1);
            var c1 = st.tmdbCount && st.tmdbCount[1];
            var asked1 = st.seasonDone && st.seasonDone[1];
            var flat = false, pending = false;
            if (oneSeason) {
                // Источник может опережать TMDB на пару новых серий (на TMDB 15, у источника 16) —
                // это всё ещё сезон. Набор серий — когда номера уходят далеко за сезон TMDB
                if (c1) flat = realMin > 1 || ((+m.number_of_seasons || 2) > 1 && realMax > c1 + Math.max(3, Math.round(c1 * 0.25)));
                else if (asked1 || !m.id) flat = realMin > 1;
                else pending = true;
            }
            // Пока список серий не пришёл (открыли страницу или сменили озвучку) или ещё не ясно,
            // сезон это или набор серий, — скелетон, чтобы поле не прыгало
            head.toggleClass('mobui-online--loading', tv && (!listLen || pending));
            head.toggleClass('mobui-online--flat', flat);
            var showSeason = !!season || flat;
            head.find('.mobui-online__season').toggle(showSeason);
            head.find('.mobui-online__voice').toggle(!!voice);
            head.find('.mobui-online__row--pick').toggle(!!(showSeason || voice)).toggleClass('mobui-online__row--one', !(showSeason && voice));
            if (voice) head.find('.mobui-online__voice b').text(voice.subtitle || '');
            if (season && !flat) head.find('.mobui-online__season b').text(season.subtitle || '');

            // Варианты «Возможно, вы искали»: строка в нашем стиле со стрелкой; вид «Список/Сетка» к ним
            // не относится — переключатель прячем, пока на странице только варианты
            var folders = body.find('> .online-prestige--folder');
            folders.each(function () {
                var fe = $(this);
                if (fe.hasClass('mobui-fold')) return;
                fe.addClass('mobui-fold');
                fe.append('<div class="mobui-fold__go">' + icon('chevron-right') + '</div>');
                // Lampac экранирует уже экранированные названия: «Wundersch&#246;n» → «Wunderschön»
                var ft = fe.find('.online-prestige__title');
                if (/&#?\w+;/.test(ft.text())) { var dec = document.createElement('textarea'); dec.innerHTML = ft.text(); ft.text(dec.value); }
            });
            // Среди вариантов ровно один с тем же названием и годом — это он: открываем сами
            // (так Filmix отвечает на новые сериалы без ID Кинопоиска/IMDb, например «Красота»).
            // Один раз на источник — если человек вернётся к списку, выбирает сам
            var onlyFolders = folders.length && !body.find('.online-prestige--full').length;
            if (onlyFolders) this.autoFold(st, folders, srcName);
            head.find('.mobui-online__view').toggle(!(folders.length && !body.find('.online-prestige--full').length));
            // над вариантами — пояснение, почему вместо фильма список
            var ftitle = body.find('> .mobui-fold-title');
            if (folders.length && !ftitle.length) $('<div class="mobui-fold-title"></div>').text(t('o_pick')).insertBefore(folders.first());
            else if (!folders.length) ftitle.remove();
            head.find('.mobui-online__view i').html(icon(st.view === 'list' ? 'o-grid' : 'o-list'));
            head.find('.mobui-online__view span').text(t(st.view === 'list' ? 'o_grid' : 'o_list'));
            // Сортировка только у сериала; подпись — что будет по нажатию
            head.find('.mobui-online__sort').toggle(tv && !onlyFolders);
            // у фильмов сортировки нет — переключатель вида стоит слева, а не одиноко справа
            head.find('.mobui-online__row--tools').removeClass('mobui-online__row--end');
            head.find('.mobui-online__sort span').text(t(st.reversed ? 'o_original' : 'o_reversed'));
            this.fitCtl(head);

            // Серии (MODSs рисует их своими классами — дописываем классы Lampac)
            aliasPrestige(body);
            var items = body.find('.online-prestige--full').not('.mobui-ep--ghost');
            var seasonNum = season ? parseInt(String(season.subtitle || '').replace(/\D+/g, ''), 10) || 1 : 0;
            // UAFresh не показывает вкладку, если сезон один, — номер есть в данных каждой серии
            if (!seasonNum && tv && st.uaf) {
                var it0 = items.first().data('item') || {};
                seasonNum = parseInt(it0.season, 10) || 1;
            }
            if (!seasonNum && (flat || pending)) seasonNum = 1;
            var self = this;
            var watched = 0;
            var next = null, lastSeen = -1;

            // Номера серий — до отрисовки: от них зависят диапазоны и что грузить
            var nums = items.toArray().map(function (n, i) {
                return parseInt($(n).find('.online-prestige__episode-number').first().text(), 10) || (seasonNum ? i + 1 : 0);
            });
            // Диапазоны — у любого сериала, где в списке больше 50 серий (и с сезонами: Санта-Барбара)
            if (st.rangeSeason !== seasonNum) { st.rangeSeason = seasonNum; st.range = null; }
            var range = this.ranges(object, head, tv && !st.uaf ? nums : [], items);

            items.each(function (i) {
                var el = $(this);
                el.toggleClass('mobui-ep--out', !!range && (nums[i] < range.from || nums[i] > range.to));
                self.episode(object, el, tv ? seasonNum : 0, i);
                // Отрицательный order: псевдоэлементы списка Lampa (order 0) остаются в конце
                el.css('order', st.reversed ? String(-(i + 1)) : '');
                var es = epState(el);
                var done = es.seen;
                var started = es.pct > 0;
                el.find('.online-prestige__timeline').toggleClass('mobui-started', started && !done);
                if (done) watched++;
                if (done || started) lastSeen = i;
            });

            if (items.length) {
                var target = lastSeen < 0 ? 0 : lastSeen;
                var t0 = items.eq(target);
                if (epState(t0).seen && target + 1 < items.length) t0 = items.eq(target + 1);
                next = t0;
            }
            st.next = next;
            if (flat) {
                var lo = Math.min.apply(null, nums.length ? nums : [0]), hi = Math.max.apply(null, nums.length ? nums : [0]);
                head.find('.mobui-online__season small').text(t('o_eps'));
                head.find('.mobui-online__season b').text(nums.length ? (lo === hi ? String(lo) : lo + '–' + hi) : '');
            }
            else head.find('.mobui-online__season small').text(items.length ? t('o_episodes').replace('{n}', items.length) : '');

            // «Продолжить», если что-то уже смотрели. Фильм, начатый и не досмотренный, —
            // «Продолжить» и время, где остановились
            var mtl = null;
            if (!tv) { try { mtl = Lampa.Timeline.watched(m, true); } catch (e) { } }
            var mtime = mtl && mtl.time > 0 && !(mtl.duration > 0 && mtl.time / mtl.duration * 100 >= doneAt(mtl.duration / 60)) ? mtl.time : 0;
            var watchLabel = t(lastSeen >= 0 || mtime ? 'o_continue' : 'watch');
            if (mtime) watchLabel += ' ' + hms(mtime);
            if (next && tv) {
                var en = next.data('mobuiEp');
                if (en) watchLabel += ' S' + (seasonNum || 1) + '•E' + en;
            }
            // Ещё не вышел: «Смотреть трейлер • 2:31» вместо «Смотреть»
            st.soon = this.upcoming(m, st.details) && !!st.trailerKey;
            if (st.soon) {
                watchLabel = t('o_trailer_btn');
                var tdur = st.trailerDur || (st.trailer && st.trailerPlayDur) || 0;
                if (tdur) {
                    tdur = Math.round(tdur);
                    var th = Math.floor(tdur / 3600), tm = Math.floor(tdur % 3600 / 60), ts = tdur % 60;
                    watchLabel += ' • ' + (th ? th + ':' + pad2(tm) : tm) + ':' + pad2(ts);
                }
            }
            head.find('.mobui-online__watch span').text(watchLabel);
            // Список ещё не пришёл (и это не «ничего не найдено») — кнопка скелетоном, а не пустое место
            // (заглушка загрузки Lampac — тоже .online-empty, но без заголовка; «ничего нет» — с заголовком)
            // варианты (папки) — это ответ источника, а не загрузка
            var waiting = !items.length && !body.find('.online-empty__title').length && !folders.length;
            var wbtn = head.find('.mobui-online__watch');
            var wasSkel = wbtn.hasClass('mobui-skel-btn');
            wbtn.toggleClass('mobui-skel-btn', waiting && !next && !st.soon).css('visibility', (next || waiting || st.soon) ? '' : 'hidden');
            // со скелетона кнопка проявляется плавно, а не появляется рывком
            if (wasSkel && !wbtn.hasClass('mobui-skel-btn')) { wbtn.removeClass('mobui-btn-in'); void wbtn[0].offsetWidth; wbtn.addClass('mobui-btn-in'); }
            head.find('.mobui-online__progress').text(tv && items.length ? t('o_watched').replace('{a}', watched).replace('{b}', items.length).replace('{c}', items.length - watched) : '');

            // Бейджи на обложке: качество, источник, озвучка
            var badges = [];
            var q = st.quality;
            if (q) badges.push(q);
            if (src) badges.push(sp.name);
            if (voice && voice.subtitle) badges.push(voice.subtitle);
            var bhtml = badges.map(function (b) { return badge(b); }).join('');
            if (head.find('.mobui-online__badges').data('h') !== bhtml) head.find('.mobui-online__badges').data('h', bhtml).html(bhtml);

            if (!st.qAsked) {
                st.qAsked = true;
                Quality.get(m, function (qq) { if (qq) { st.quality = qq; self.sync(object); } });
            }

            var maxEp = nums.length ? Math.max.apply(null, nums) : 0;
            // Подбор серий по следующим сезонам TMDB — только для набора серий, не для настоящего сезона
            if (tv && seasonNum && m.id) this.descr(object, seasonNum, flat ? maxEp : 0);
            this.waitState(object, items.length, tv ? seasonNum : 0);
            // Свои правки списка (подписи, бейджи серий) — не «Lampac ещё перерисовывает»:
            // выбрасываем эти записи, иначе каждая наша отрисовка продлевала ожидание
            if (st.watch) st.watch.takeRecords();
        },

        listBody: function (st) {
            return st.uaf ? st.root.find('.uakino-online__body').first() : st.root.find('.explorer__files-body .scroll__body').first();
        },

        // ---------- UAFresh: его данные и плеер, наш вид ----------
        // Его кнопки и плашки скрыты. Источник, сезон и озвучку читаем с его скрытых кнопок и
        // отдаём в том же виде, что фильтр Lampac; каждую серию перекладываем в разметку Lampac —
        // дальше работают те же шапка, карточки, проценты, «Продолжить», трейлер и «Похожие»
        uafParts: function (object) {
            var body = this.listBody(object.mobuiOnline);
            var filters = body.find('.uakino-online__filters').not('.uakino-online__actions').first().children('.uakino-online__filter');
            var byLabel = function (re) { return filters.filter(function () { return re.test($(this).text()); }).first(); };
            var tabs = body.find('.uakino-online__tabs').not('.uakino-online__ranges').first().children('.uakino-online__filter');
            return {
                source: byLabel(/^\s*Джерело:/),
                voice: byLabel(/^\s*Озвучка:/),
                tabs: tabs,
                quality: $.trim(body.find('.uakino-online__badge--quality').first().text())
            };
        },

        uafFilter: function (object) {
            var p = this.uafParts(object);
            var after = function (el) { return $.trim(String(el.text() || '').replace(/^[^:]*:\s*/, '')); };
            var q = p.quality;
            var qn = 0;
            // подпись UAFresh: «UASerials · 1080p» — качество показываем бейджем
            var name = p.source.length ? after(p.source).split(/\s+[·•]\s+/)[0] : 'UAFresh';
            if (!q && p.source.length) q = (after(p.source).split(/\s+[·•]\s+/)[1] || '');
            qn = /4k|2160/i.test(q) ? 2160 : parseInt(String(q).replace(/\D+/g, ''), 10) || 0;
            return {
                get: function (k) {
                    if (k === 'sort') return [{ title: name + (qn ? ' - ' + qn + 'p' : ''), source: 'uaf', selected: true }];
                    if (k !== 'filter') return [];
                    var out = [];
                    if (p.tabs.length > 1) {
                        var act = p.tabs.filter('.uakino-online__filter--active').first();
                        out.push({ stype: 'season', title: t('o_season'), subtitle: $.trim((act.length ? act : p.tabs.first()).text()), items: [] });
                    }
                    if (p.voice.length) out.push({ stype: 'voice', title: t('o_voice'), subtitle: after(p.voice), items: [] });
                    return out;
                }
            };
        },

        // его же кнопка: откроется его шторка выбора — она в нашем общем стиле
        uafButton: function (object, which) {
            var p = this.uafParts(object);
            var b = which === 'voice' ? p.voice : p.source;
            if (!b.length) return;
            // UAFresh откроет свою шторку через Lampa.Select.show — подменяем её на нашу:
            // название без «· 1080p», качество бейджем, без второй строки; выбор отдаём ему
            var orig = Lampa.Select.show;
            Lampa.Select.show = function (params) {
                Lampa.Select.show = orig;
                try {
                    var list = params.items || [];
                    var qs = [];
                    var items = list.map(function (it) {
                        var parts = String(it.title || '').split(/\s+[·•]\s+/);
                        // качество знают не все источники UAFresh — у остальных «—», чтобы ряд был ровным
                        qs.push(which === 'source' ? (normQuality(parts[1] || '') || '—') : '');
                        var o = $.extend({}, it);
                        o.title = /^торент/i.test(parts[0]) ? t('w_torrents') + ' (UA)' : parts[0];
                        o.subtitle = '';
                        o.mobuiOrig = it;
                        return o;
                    });
                    SelectBox.pick = which === 'source' ? { badges: qs } : {};
                    var onSelect = params.onSelect;
                    return orig.call(this, $.extend({}, params, {
                        title: t(which === 'source' ? 'o_source' : 'o_voice'),
                        items: items,
                        onSelect: function (a) { return onSelect && onSelect(a.mobuiOrig || a); }
                    }));
                } catch (e) { return orig.apply(this, arguments); }
            };
            b.trigger('hover:enter');
            // если UAFresh шторку не открыл — возвращаем как было
            setTimeout(function () { if (Lampa.Select.show !== orig) Lampa.Select.show = orig; }, 1500);
        },

        uafSeason: function (object) {
            var tabs = this.uafParts(object).tabs;
            if (tabs.length < 2) return;
            var items = tabs.map(function (i) {
                var el = $(this);
                return { title: $.trim(el.text()), selected: el.hasClass('uakino-online__filter--active'), index: i };
            }).get();
            SelectBox.pick = {};
            Lampa.Select.show({
                title: t('o_season'),
                items: items,
                onBack: function () { Lampa.Controller.toggle('content'); },
                onSelect: function (a) {
                    Lampa.Controller.toggle('content');
                    tabs.eq(a.index).trigger('hover:enter');
                }
            });
        },

        uafAdapt: function (body) {
            body.find('.uakino-online__item').each(function () {
                var el = $(this);
                var it = el.data('item') || {};
                if (!el.hasClass('online-prestige')) {
                    el.addClass('online-prestige online-prestige--full');
                    el.prepend('<div class="online-prestige__img"><img alt=""></div>');
                    el.append('<div class="online-prestige__timeline"></div>' +
                        '<div class="mobui-uaf-raw"><span class="online-prestige__episode-number"></span><span class="online-prestige__title"></span>' +
                        '<span class="online-prestige__time"></span><span class="online-prestige__quality"></span></div>');
                }
                // кадр: UAFresh кладёт фон в .uakino-online__thumb (сначала задник, потом кадр серии из TMDB)
                var bg = String(el.find('.uakino-online__thumb').css('background-image') || '');
                var m = bg.match(/url\(["']?([^"')]+)["']?\)/);
                if (m && el.data('uafBg') !== m[1]) {
                    el.data('uafBg', m[1]);
                    var pic = el.find('.online-prestige__img > img')[0];
                    if (pic) {
                        pic.mobuiHd = false;
                        // у Lampac кадр проявляется по классу «загружен» — ставим его сами
                        pic.onload = function () { $(pic).parent().addClass('online-prestige__img--loaded'); };
                        pic.src = m[1];
                        if (pic.complete && pic.naturalWidth) $(pic).parent().addClass('online-prestige__img--loaded');
                    }
                }
                el.find('.online-prestige__episode-number').text(it.episode || '');
                el.find('.online-prestige__title').text($.trim(String(el.find('.uakino-online__title').text() || '')
                    .replace(/^\d+\.\s*/, '')
                    .replace(/^(серія|серия|епізод|эпизод|episode)\s*\d+\s*(?:[·•:.\-–—]\s*|$)/i, '')));
                // шкала Lampa: переносим к себе (Lampa обновляет тот же элемент)
                var tl = el.find('.uakino-online__timeline').children();
                if (tl.length) el.find('.online-prestige__timeline').first().append(tl);
                var raw = el.find('.mobui-uaf-raw');
                if (el.hasClass('uakino-online__item--viewed')) { if (!raw.find('.online-prestige__viewed').length) raw.append('<span class="online-prestige__viewed"></span>'); }
                else raw.find('.online-prestige__viewed').remove();
            });
        },

        // Lampa очищает список через body.innerHTML = '' — шапка выпадала и возвращалась,
        // а iframe трейлера при этом перезапускался. Очистка этого списка шапку не трогает
        guard: function (el, keep) {
            if (el.mobuiGuard) return;
            var desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
            if (!desc || !desc.set) return;
            el.mobuiGuard = true;
            // UAFresh чистит список через jQuery .empty() — это textContent = ''
            var tdesc = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
            if (tdesc && tdesc.set) {
                try {
                    Object.defineProperty(el, 'textContent', {
                        configurable: true,
                        get: function () { return tdesc.get.call(this); },
                        set: function (v) {
                            if (v !== '' || keep.parentNode !== this) return tdesc.set.call(this, v);
                            var n = this.firstChild;
                            while (n) {
                                var next = n.nextSibling;
                                if (n !== keep) this.removeChild(n);
                                n = next;
                            }
                        }
                    });
                } catch (e) { }
            }
            try {
                Object.defineProperty(el, 'innerHTML', {
                    configurable: true,
                    get: function () { return desc.get.call(this); },
                    set: function (v) {
                        if (v !== '' || keep.parentNode !== this) return desc.set.call(this, v);
                        var n = this.firstChild;
                        while (n) {
                            var next = n.nextSibling;
                            if (n !== keep) this.removeChild(n);
                            n = next;
                        }
                    }
                });
            } catch (e) { }
        },

        // Скелетон держим, пока не пришли данные TMDB, серии Lampac и описания сезона.
        // Пустой ответ или ошибка Lampac — тоже ответ; дольше 5 секунд не ждём
        waitState: function (object, count, season) {
            var st = object.mobuiOnline;
            if (!st.wait) return;
            var body = this.listBody(st);
            // ответ — любые карточки Lampac (в том числе папки-подборки) или «пусто»
            var answered = count > 0 || body.find('.online-prestige, .online-empty, .onl-online-empty, .uakino-online__empty').length > 0;
            var trailerOn = coverMode() === 'trailer';
            var ready = st.details && answered && (!season || !count || (st.seasonDone && st.seasonDone[season])) && (!trailerOn || st.trailerDone);
            // Lampac перерисовывает список несколько раз подряд — ждём, пока он успокоится
            var quiet = Date.now() - (st.lastMut || 0);
            if (ready && quiet < 250 && Date.now() < st.waitUntil) {
                var self = this;
                clearTimeout(st.quietTimer);
                st.quietTimer = setTimeout(function () { self.sync(object); }, 260 - quiet);
                ready = false;
            }
            if (!ready && Date.now() < st.waitUntil) {
                // Скелетон — рядом со списком, а не в нём: Lampac очищает список при перерисовке
                var holder = st.uaf ? body.parent() : st.root.find('.explorer__files-body').first();
                if (!st.skel || !st.skel.parent().length) {
                    st.skel = st.skel || this.skeleton(object);
                    holder.prepend(st.skel);
                    if (st.dock) st.dock();
                }
                body.addClass('mobui-onl-wait');
                return;
            }
            st.wait = false;
            if (st.skel) st.skel.remove();
            if (st.dock) setTimeout(st.dock, 0);
            this.laterRelated(object);
            body.removeClass('mobui-onl-wait').addClass('mobui-onl-in');
            setTimeout(function () { body.removeClass('mobui-onl-in'); }, 400);
        },

        skeleton: function (object) {
            var st = object.mobuiOnline;
            var tv = isSeries(st.movie);
            var b = function (cls) { return '<div class="mobui-skel__b ' + (cls || '') + '"></div>'; };
            var ep = '';
            for (var i = 0; i < 3; i++) {
                ep += st.view === 'list'
                    ? '<div class="mobui-skel__ep mobui-skel__ep--list">' + b('mobui-skel__thumb') + '<div class="mobui-skel__col">' + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + b('mobui-skel__w70') + '</div></div>'
                    : '<div class="mobui-skel__ep">' + b('mobui-skel__frame') + b('mobui-skel__w40') + b('mobui-skel__w60') + b('mobui-skel__w90') + '</div>';
            }
            var full = coverMode() === 'full';
            return $('<div class="mobui-skel' + (full ? ' mobui-skel--full' : '') + '">' +
                b('mobui-skel__cover') +
                b('mobui-skel__title') + b('mobui-skel__w40 mobui-skel__sm') +
                '<div class="mobui-skel__row">' + b('mobui-skel__rate') + b('mobui-skel__rate') + b('mobui-skel__rate') + '</div>' +
                b('mobui-skel__w90') + b('mobui-skel__w70') +
                '<div class="mobui-skel__row">' + b('mobui-skel__ctl mobui-skel__grow') + (tv ? b('mobui-skel__ctl') : '') + b('mobui-skel__ctl') + '</div>' +
                (tv ? '<div class="mobui-skel__row">' + b('mobui-skel__pick mobui-skel__season') + b('mobui-skel__pick mobui-skel__grow') + '</div>' : '') +
                ep +
            '</div>');
        },

        // Одна серия (или у фильма — один вариант озвучки): кадр с лейблами S•E и длительностью,
        // под ним качество, рейтинг, дата • длительность, название и описание
        episode: function (object, el, season, index) {
            var st = object.mobuiOnline;
            var num = parseInt(el.find('.online-prestige__episode-number').first().text(), 10) || (season ? index + 1 : 0);

            // Lampac берёт кадры TMDB шириной 300px — на ретине мыло. Берём 780
            var pic = el.find('.online-prestige__img > img')[0];
            if (pic && pic.src && /\/t\/p\/w300\//.test(pic.src) && !pic.mobuiHd) {
                pic.mobuiHd = true;
                var low = pic.src;
                var hd = new Image();
                hd.onload = function () { if (!pic.mobuiThumb) pic.src = hd.src; };
                hd.src = low.replace('/t/p/w300/', '/t/p/w780/');
            }
            var key = season + ':' + num;
            el.data('mobuiEpKey', key);

            // Серия вне выбранного диапазона (её не видно): только номер и отметка для плейлиста,
            // без отрисовки — иначе каждый проход по 1000 серий подвешивал приложение
            if (el.hasClass('mobui-ep--out')) {
                el.data('mobuiEp', num);
                if (season && num && st.movie && st.movie.id) {
                    var es0 = epState(el);
                    var sm0 = SEEN[st.movie.id] || (SEEN[st.movie.id] = {});
                    sm0[key] = { seen: es0.seen, pct: es0.pct };
                }
                return;
            }

            // Кадр серии аниме с AniList (по сопоставлению Kino API) — вместо кадра TMDB
            var thumb = st.thumb && st.thumb[key];
            if (thumb && el.data('mobuiThumb') !== thumb) {
                var tbox = el.find('.online-prestige__img');
                var tim = tbox.find('> img')[0];
                if (tim) {
                    el.data('mobuiThumb', thumb).data('mobuiStill', 1).data('mobuiBd', 1);
                    tim.mobuiHd = true;
                    tim.mobuiThumb = true;
                    tim.onload = function () { tbox.addClass('online-prestige__img--loaded'); tbox.find('.online-prestige__loader').remove(); };
                    tim.src = thumb;
                }
            }

            // Кадр серии, которую Lampac не нашёл в TMDB (сквозная нумерация аниме) — ставим сами
            var still = st.still && st.still[key];
            if (still && !el.data('mobuiStill') && !el.hasClass('mobui-ep--out')) {
                var box = el.find('.online-prestige__img');
                var im = box.find('> img')[0];
                var isrc = im ? (im.getAttribute('src') || '') : '';
                if (im && (!isrc || /img_broken|\/(undefined|null)$/.test(isrc))) {
                    el.data('mobuiStill', 1);
                    im.onerror = null;
                    im.mobuiHd = true;
                    im.onload = function () { box.addClass('online-prestige__img--loaded'); box.find('.online-prestige__loader').remove(); };
                    im.src = tmdbImg(still, 'w780');
                }
            }

            // Нет кадра серии (на TMDB его нет, Lampac поставил «сломанную картинку» или ничего) —
            // вместо пустого серого блока та же картинка, что в обложке вида «Кадр». Для пустого
            // кадра ждём ответа TMDB по сезону, чтобы не перебить настоящий кадр
            var bbox = el.find('.online-prestige__img');
            var bim = bbox.find('> img')[0];
            if (bim && !el.data('mobuiBd') && !el.data('mobuiStill') && !el.hasClass('mobui-ep--out')) {
                var bsrc = bim.getAttribute('src') || '';
                var broken = /img_broken|\/(undefined|null)$/.test(bsrc);
                if (!bim.mobuiErr) {
                    bim.mobuiErr = true;
                    bim.addEventListener('error', function () { Online.sync(object); });
                }
                var cov = (st.art && st.art.backdrops && st.art.backdrops[0]) || (st.movie && st.movie.backdrop_path) || (st.details && st.details.backdrop_path);
                if (cov && (broken || (!bsrc && !still && (!season || (st.seasonDone && st.seasonDone[season]))))) {
                    el.data('mobuiBd', 1);
                    bim.mobuiHd = true;
                    bim.onerror = null;
                    bim.onload = function () { bbox.addClass('online-prestige__img--loaded'); bbox.find('.online-prestige__loader').remove(); };
                    bim.src = tmdbImg(cov, 'w780');
                }
            }

            if (!el.hasClass('mobui-ep')) {
                el.addClass('mobui-ep');
                var img = el.find('.online-prestige__img');
                img.append('<div class="mobui-ep__tags">' +
                    '<div class="mobui-ep__ttop"><span class="mobui-badge mobui-ep__se"></span><span class="mobui-ep__eye">' + icon('eye') + '</span></div>' +
                    '<div class="mobui-ep__tbot"><div class="mobui-ep__trow"><span class="mobui-badge mobui-ep__pct"></span><span class="mobui-badge mobui-ep__time"></span></div><div class="mobui-ep__ibar"><div></div></div></div>' +
                '</div>');
                el.find('.online-prestige__timeline').appendTo(img);
                $('<div class="mobui-ep__info">' +
                    '<div class="mobui-ep__top"><div class="mobui-ep__badges"></div><div class="mobui-ep__date"></div></div>' +
                    '<div class="mobui-ep__head"><div class="mobui-ep__title"></div><div class="mobui-ep__seen">' + icon('eye') + '<span>' + esc(t('o_seen')) + '</span></div></div>' +
                    '<div class="mobui-ep__descr"></div>' +
                    '<div class="mobui-ep__state"></div>' +
                  '</div>').insertAfter(img);
            }

            // Сколько посмотрено: шкала Lampa лежит в .time-line, просмотренные помечены значком
            var es = epState(el);
            var seen = es.seen, pct = es.pct;
            // У фильма нет «просмотрено» — это для серий
            if (!season) { seen = false; if (pct >= 95) pct = 0; }
            // Для плейлиста плеера: «просмотрено» по данным страницы онлайна (там видна и отметка Lampac)
            if (season && num && st.movie && st.movie.id) {
                var sm = SEEN[st.movie.id] || (SEEN[st.movie.id] = {});
                sm[season + ':' + num] = { seen: seen, pct: pct };
            }

            var e = st.epi[key] || {};
            // Ключ файла для настоящего качества: сериал/фильм, серия, название и сведения файла
            var qKey = this.tmdbId(st.movie) + '|' + (season ? key : '') + '|' +
                String(el.find('.online-prestige__title').text() || '').replace(/\s+/g, ' ').trim().slice(0, 120) + '|' +
                String(el.find('.online-prestige__info').text() || '').replace(/\s+/g, ' ').trim().slice(0, 120);
            el.data('mobuiQKey', qKey);
            var realQ = RealQ.get(qKey);
            var stamp = realQ + '|' + key + '|' + !!(st.seasonDone && st.seasonDone[season]) + '|' + !!st.desc[key] + '|' + !!(st.still && st.still[key]) + '|' + !!(st.name && st.name[key]) + '|' + !!st.epi[key] + '|' + !!st.details + '|' + (st.srcQ || '') + '|' + seen + '|' + Math.round(pct);
            if (el.data('mobuiKey') === stamp) return;
            el.data('mobuiKey', stamp).data('mobuiEp', num);

            var isMovie = !isSeries(st.movie);
            var title = el.find('.online-prestige__title').text();
            // У источника вместо названия заглушка «151 серия» — берём название серии из TMDB
            if (season && st.name && st.name[key] && genericEpTitle(title)) title = st.name[key];
            // Своей заглушки источника («16 серия») на языке интерфейса
            else if (season && num && genericEpTitle(title)) title = t('ep_n').replace('{n}', num);
            var rawTitle = title;
            if (isMovie) title = voiceName(title);
            var time = String(el.find('.online-prestige__time').text() || '').trim();
            // Качество файла: из названия, из поля качества, из строки сведений («1080p / 13.6 GB / SDR» у
            // торрентов PidTor) — и только потом общее качество источника («Pid<s>T</s>or - 2160p»)
            var info = String(el.find('.online-prestige__info').text() || '');
            var infoQ = info.match(/\b(?:2160|1440|1080|720|576|480)p\b|\b4K\b/i);
            // Экранка: «TS», «CAM», «CamRip» в сведениях — это тип записи, а не размер кадра
            var cam = /(^|[\s·•\/,|(])(TS|TC|CAM|CamRip|HDCAM|HDTS|TeleSync|TeleCine)(?=$|[\s·•\/,|)])/i.test(info);
            // Сначала то, что узнали сами при запуске; общее качество источника — только для серий:
            // у фильма это лишь лучшее, что источник умеет, и бейдж врал (экранка в 1920 — «4K»)
            var quality = realQ || (cam ? 'CamRip' : '') || (isMovie && normQuality(rawTitle.replace(/^[^\[]*/, ''))) || normQuality(el.find('.online-prestige__quality').text().trim()) ||
                (infoQ ? normQuality(infoQ[0]) : '') || (isMovie ? '' : st.srcQ) || '';
            var rate = parseFloat(e.vote || el.find('.online-prestige-rate span').first().text() || 0);

            // Длительность: из TMDB, иначе из «чч:мм» Lampac
            var mins = e.run || 0;
            if (!mins && !season) mins = (st.details || {}).runtime || 0;
            if (!mins && time && !/^[0:\s]*$/.test(time)) {
                var tp = time.split(':').map(function (x) { return parseInt(x, 10) || 0; });
                mins = tp[0] * 60 + (tp[1] || 0);
            }

            var date = e.date ? fmtDate(e.date) : '';
            // У фильма — дата выхода из TMDB
            if (!date && isMovie && st.details && st.details.release_date) date = fmtDate(st.details.release_date);
            if (!date) {
                el.find('.online-prestige__info > span').each(function () {
                    var s = $(this).text();
                    if (/\d{4}/.test(s) && s.length < 30) date = s;
                });
            }

            el.find('.mobui-ep__se').text(season && num ? 'S' + season + '•E' + num : '').toggle(!!(season && num));
            el.find('.mobui-ep__time').text(mins ? fmtClock(mins) : '').toggle(!!mins);
            el.find('.mobui-ep__badges').html((quality ? badge(quality) : '') + (rate ? rating(rate.toFixed(1)) : ''));
            el.find('.mobui-ep__date').html(metaLine([date, mins ? fmtDur(mins) : '']));
            el.find('.mobui-ep__title').text(title);
            var d = st.desc[key];
            // У фильма вместо описания серии — слоган
            if (!d && isMovie && st.details && st.details.tagline) d = st.details.tagline;
            el.find('.mobui-ep__descr').text(d || '').toggle(!!d);

            var state = el.find('.mobui-ep__state');
            if (seen) state.empty();
            else if (pct > 0) {
                var left = mins ? Math.max(1, Math.round(mins * (100 - pct) / 100)) : 0;
                state.html('<div class="mobui-ep__bar"><div style="width:' + Math.min(100, pct) + '%"></div></div>' +
                    (left ? '<span class="mobui-ep__left">' + esc(t('o_left').replace('{n}', fmtDur(left))) + '</span>' : ''));
            } else state.empty();
            // В сетке та же шкала — на кадре, под временем
            var started = !seen && pct > 0;
            el.find('.mobui-ep__pct').text(started ? Math.round(pct) + '%' : '').toggle(started);
            el.find('.mobui-ep__eye').toggle(started);
            el.find('.mobui-ep__ibar').toggle(started).children().css('width', Math.min(100, pct) + '%');
            el.toggleClass('mobui-ep--seen', seen).toggleClass('mobui-ep--started', started);
        },

        // Номер сериала на TMDB: у карточек не из TMDB (CUB-каталог, свои каталоги приложений)
        // он лежит в tmdb_id — так же решает и сам Lampac
        tmdbId: function (m) {
            if (!m) return 0;
            if (['cub', 'tmdb'].indexOf(m.source || 'tmdb') === -1 && m.tmdb_id) return m.tmdb_id;
            return m.id;
        },

        // Сезон TMDB → данные серий под номерами источника (srcSeason:номер).
        // offset — сколько серий в предыдущих сезонах TMDB, если источник нумерует сквозь все сезоны
        fillSeason: function (object, srcSeason, offset, json) {
            var st = object.mobuiOnline;
            st.still = st.still || {};
            st.name = st.name || {};
            var eps = json.episodes || [];
            // У части аниме (One Piece) TMDB и в поздних сезонах держит сквозные номера: 62, 63…
            var absolute = offset > 0 && eps.length && eps[0].episode_number > 1;
            var missing = [];
            eps.forEach(function (e) {
                var n = absolute ? e.episode_number : offset + e.episode_number;
                var k = srcSeason + ':' + n;
                if (e.overview) st.desc[k] = e.overview;
                if (e.name && !genericEpTitle(e.name)) st.name[k] = e.name;
                if (!e.overview || !st.name[k]) missing.push(k);
                st.epi[k] = { date: e.air_date || '', vote: e.vote_average || 0, run: e.runtime || 0 };
                if (e.still_path && offset > 0) st.still[k] = e.still_path;
            });
            EPI[st.movie.id] = st.epi;
            return { absolute: absolute, missing: missing };
        },

        // Описаний на языке интерфейса нет (на TMDB по-украински их часто нет) — берём английские
        english: function (object, path, srcSeason, offset, absolute) {
            var st = object.mobuiOnline, self = this;
            // Язык запросов к TMDB — отдельная настройка Lampa (tmdb_lang), не язык интерфейса
            var lang = String(Lampa.Storage.get('tmdb_lang', '') || Lampa.Storage.get('language', 'ru') || '');
            if (lang === 'en' || !Lampa.TMDB || !Lampa.TMDB.api || !Lampa.TMDB.key) return;
            try {
                $.getJSON(Lampa.TMDB.api(path + '?api_key=' + Lampa.TMDB.key() + '&language=en'), function (json) {
                    var got = false;
                    (json.episodes || []).forEach(function (e) {
                        var n = absolute ? e.episode_number : offset + e.episode_number;
                        var k = srcSeason + ':' + n;
                        if (!st.desc[k] && e.overview) { st.desc[k] = e.overview; got = true; }
                        st.name = st.name || {};
                        if (!st.name[k] && e.name && !genericEpTitle(e.name)) { st.name[k] = e.name; got = true; }
                    });
                    if (got) self.sync(object);
                });
            } catch (e) { }
        },

        // Чего нет на TMDB на языке Lampa: сначала Kino API (русские описания, названия и кадры;
        // у аниме со сквозной нумерацией — под номерами источника), потом английский TMDB
        fallback: function (object, tid, path, srcSeason, offset, absolute) {
            var self = this;
            var english = function () { if (path) self.english(object, path, srcSeason, offset, absolute); };
            if (!Kino.key()) return english();
            this.kinoSeason(object, tid, srcSeason, english);
        },

        kinoSeason: function (object, tid, srcSeason, done) {
            var st = object.mobuiOnline, self = this;
            Kino.episodes(tid, srcSeason, function (list) {
                var en = Kino.lang() === 'en', got = false;
                st.still = st.still || {};
                st.name = st.name || {};
                list.forEach(function (e) {
                    var k = srcSeason + ':' + e.episode_number;
                    var text = en ? (e.overview_en || e.overview_ru) : (e.overview_ru || e.overview_en);
                    var name = en ? (e.name_en || e.name_ru) : (e.name_ru || e.name_en);
                    if (!st.desc[k] && text) { st.desc[k] = text; got = true; }
                    if (!st.name[k] && name && !genericEpTitle(name)) { st.name[k] = name; got = true; }
                    if (!st.still[k] && e.still_path) { st.still[k] = Kino.still(e.still_path); got = true; }
                    if (!st.epi[k]) { st.epi[k] = { date: e.air_date || '', vote: e.rating_tmdb || e.rating_imdb || 0, run: e.runtime || 0 }; got = true; }
                });
                if (got) { EPI[st.movie.id] = st.epi; self.sync(object); }
                self.animeThumbs(object, srcSeason, list);
                done();
            });
        },

        // Кадры серий аниме с AniList по сопоставлению из Kino API — точнее кадров TMDB
        animeThumbs: function (object, srcSeason, list) {
            var st = object.mobuiOnline, self = this, by = {};
            list.forEach(function (e) {
                var a = e && e.anime_mapping;
                if (!a || !a.anilist_id || !a.mal_episode_number) return;
                (by[a.anilist_id] = by[a.anilist_id] || []).push([srcSeason + ':' + e.episode_number, a.mal_episode_number]);
            });
            Object.keys(by).forEach(function (aid) {
                Kino.anilist(aid, function (map) {
                    var got = false;
                    st.thumb = st.thumb || {};
                    by[aid].forEach(function (p) { if (map[p[1]] && st.thumb[p[0]] !== map[p[1]]) { st.thumb[p[0]] = map[p[1]]; got = true; } });
                    if (got) self.sync(object);
                });
            });
        },

        tmdbSeason: function (object, tid, tmdbSeason, done) {
            try {
                Lampa.Api.sources.tmdb.get('tv/' + tid + '/season/' + tmdbSeason, {}, function (json) { done(json || {}); }, function () { done(null); });
            } catch (e) { done(null); }
        },

        descr: function (object, season, maxEp) {
            var st = object.mobuiOnline;
            var self = this;
            var tid = this.tmdbId(st.movie);
            st.seasonsAsked = st.seasonsAsked || {};
            st.tmdbCount = st.tmdbCount || {};

            if (!st.seasonsAsked[season]) {
                st.seasonsAsked[season] = true;
                Kino.loadMarks(st.movie, season);
                this.tmdbSeason(object, tid, season, function (json) {
                    st.seasonDone = st.seasonDone || {};
                    st.seasonDone[season] = true;
                    if (json) {
                        st.tmdbCount[season] = (json.episodes || []).length;
                        var r = self.fillSeason(object, season, 0, json);
                        if (r.missing.length || Kino.key()) self.fallback(object, tid, r.missing.length ? 'tv/' + tid + '/season/' + season : '', season, 0, false);
                    } else self.fallback(object, tid, '', season, 0, false);
                    self.sync(object);
                });
                return;
            }

            // Сквозная нумерация: у источника в 1-м сезоне серий больше, чем в 1-м сезоне TMDB
            // (аниме вроде One Piece: 1100+ серий одним списком, а на TMDB — 20+ сезонов по аркам).
            // Серию 62 и дальше ищем в следующих сезонах TMDB, по одному сезону за раз.
            // Другая озвучка может покрывать другие серии — догружаем недостающие сезоны
            if (season !== 1 || !st.tmdbCount[1] || !(maxEp > st.tmdbCount[1])) return;
            st.absMax = Math.max(st.absMax || 0, maxEp);
            if (st.abs) { this.absPump(object, tid); return; }
            st.abs = { list: null, asked: {}, queue: [], busy: false };
            try {
                Lampa.Api.sources.tmdb.get('tv/' + tid, {}, function (show) {
                    var list = ((show && show.seasons) || []).filter(function (x) { return x.season_number > 0; })
                        .sort(function (a, b) { return a.season_number - b.season_number; });
                    var offset = 0;
                    st.abs.list = list.map(function (x) { var o = { n: x.season_number, offset: offset }; offset += x.episode_count || 0; return o; });
                    self.absPump(object, tid);
                }, function () { });
            } catch (e) { }
        },

        absPump: function (object, tid) {
            var st = object.mobuiOnline, self = this, A = st.abs;
            if (!A || !A.list) return;
            A.list.forEach(function (q) {
                if (q.n > 1 && q.offset < st.absMax && !A.asked[q.n]) { A.asked[q.n] = true; A.queue.push(q); }
            });
            if (A.busy) return;
            var next = function () {
                var q = A.queue.shift();
                if (!q) { A.busy = false; return; }
                A.busy = true;
                self.tmdbSeason(object, tid, q.n, function (json) {
                    if (json) {
                        var r = self.fillSeason(object, 1, q.offset, json);
                        if (r.missing.length) self.fallback(object, tid, 'tv/' + tid + '/season/' + q.n, 1, q.offset, r.absolute);
                        self.sync(object);
                    }
                    next();
                });
            };
            next();
        }
    };

    // Окно выбора Lampa: кнопка закрытия как у шторки уведомлений
