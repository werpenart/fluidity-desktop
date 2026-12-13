    /* ------------------------------------------------------------------ */
    /* «Продолжить просмотр» на главной: фильмы и сериалы                  */
    /* ------------------------------------------------------------------ */

    // В Lampa на главной этот ряд показывает только сериалы. Как в макете,
    // собираем свой: всё из истории просмотра (кроме досмотренного и брошенного)
    var Continue = {
        registered: false,

        // Покажет ли Lampa ряд «Рекомендуем посмотреть» (та же проверка, что в её recomend.js)
        hasRecomend: function (params) {
            try {
                if (params && params.url == 'anime') return false;
                var on = Lampa.Storage.get('content_rows_recomend_watch', 'true');
                if (on === false || on === 'false') return false;
                var all = Lampa.Storage.get('recomends_list', '[]') || [];
                var hist = Lampa.Favorite.get({ type: 'history' }) || [];
                return all.some(function (e) {
                    return !(e.number_of_seasons || e.first_air_date) && !hist.some(function (h) { return h.id == e.id; });
                });
            } catch (e) { return false; }
        },

        register: function () {
            if (this.registered || !Lampa.ContentRows || !Lampa.ContentRows.add) return;
            this.registered = true;

            Lampa.ContentRows.add({
                name: 'mobui_continue',
                title: Lampa.Lang.translate('title_continue'),
                index: 1,
                screen: ['main'],
                call: function (params) {
                    // Встаём туда же, где Lampa ставит свой ряд: после «Сейчас смотрят»
                    // и «Рекомендуем посмотреть» (если он есть)
                    this.index = 1 + (Continue.hasRecomend(params) ? 1 : 0);
                    // со слайдером — в самое начало, чтобы ряд рисовался сразу (см. «Вы интересовались»)
                    try { if (Hero.on()) this.index = 0; } catch (e) { }
                    var results = Continue.items();
                    if (!results.length) return;

                    return function (call) {
                        call({ results: results, title: Lampa.Lang.translate('title_continue') });
                    };
                }
            });

            // «Вы интересовались»: открывали и нажимали серию, но смотреть не начали
            Lampa.ContentRows.add({
                name: 'mobui_interested',
                title: t('interested'),
                index: 2,
                screen: ['main'],
                call: function (params) {
                    var results = Continue.interested();
                    this.index = 1 + (Continue.hasRecomend(params) ? 1 : 0) + (Continue.items().length ? 1 : 0);
                    // Со слайдером Lampa рисует первыми лишь несколько рядов, а скрытые (заменённый
                    // слайдером «Сейчас смотрят» и её «Продолжить») занимают в них места — «Вы
                    // интересовались» дорисовывался только при прокрутке и вклинивался под
                    // «Продолжить», карточки ниже прыгали. Ставим его в самое начало списка — он
                    // рисуется сразу, а на место под «Продолжить» его тут же переносит Cards.line
                    try { if (Hero.on()) this.index = 0; } catch (e) { }
                    if (!results.length) return;

                    return function (call) {
                        call({ results: results, title: t('interested') });
                    };
                }
            });
        },

        // none — не начинали, active — смотрят, done — досмотрено до титров
        progress: function (c) {
            if (isSeries(c)) return stoppedAt(c) ? 'active' : 'none';
            try {
                var tl = Lampa.Timeline.watched(c, true);
                if (!tl || !(tl.percent > 0 || tl.time > 0)) return 'none';
                if (tl.percent > 0 && tl.percent >= doneAt(tl.duration > 0 ? tl.duration / 60 : c.runtime)) return 'done';
            } catch (e) { }
            return 'active';
        },

        // Lampa кладёт в историю только то, что начали играть, а страницу онлайна, открытую
        // нашей кнопкой «Смотреть», не запоминает — поэтому открытые фильмы сюда не попадали.
        // Свой короткий список открытых страниц (историю Lampa и CUB не трогаем)
        OPENED: 'mobui_opened',

        opened: function () {
            try {
                var a = JSON.parse(localStorage.getItem(this.OPENED) || '[]');
                // жанры берём только по genre_ids: в карточку страницы онлайна Lampa дописывает заглушки
                return Array.isArray(a) ? a.map(function (c) { if (c) delete c.genres; return c; }) : [];
            } catch (e) { return []; }
        },

        // open(card) — с карточки, по которой нажали (чистые данные TMDB).
        // touch — со страницы онлайна: только поднять наверх, данные карточки не трогать
        open: function (m, touch) {
            if (!m || !m.id || !(m.poster_path || m.backdrop_path)) return;
            var key = (isSeries(m) ? 'tv' : 'movie') + m.id;
            var list = this.opened();
            var old = list.filter(function (x) { return (isSeries(x) ? 'tv' : 'movie') + x.id === key; })[0];
            if (touch && old && list[0] === old) return;
            var c = old;
            if (!touch || !old) {
                var keep = ['id', 'title', 'name', 'original_title', 'original_name', 'poster_path', 'backdrop_path', 'release_date',
                    'first_air_date', 'vote_average', 'genre_ids', 'original_language', 'number_of_seasons', 'source', 'imdb_id'];
                c = {};
                keep.forEach(function (k) { if (m[k] !== undefined) c[k] = m[k]; });
            }
            list = list.filter(function (x) { return (isSeries(x) ? 'tv' : 'movie') + x.id !== key; });
            list.unshift(c);
            try { localStorage.setItem(this.OPENED, JSON.stringify(list.slice(0, 40))); } catch (e) { }
            // ряд на главной обновляем, пока она скрыта, — при возврате всё уже на месте
            this.pending = c;
            this.flushSoon();
        },

        // Главная может ещё быть на экране (новая страница только создаётся, на iPhone это
        // заметно дольше) — ждём, пока она уйдёт, и только тогда меняем ряд
        flushSoon: function () {
            var self = this;
            clearTimeout(this.flushTimer);
            var tries = 0;
            var go = function () {
                if (!self.pending) return;
                if (self.inject(self.pending)) { self.pending = null; return; }
                if (++tries < 30) self.flushTimer = setTimeout(go, 250);
            };
            this.flushTimer = setTimeout(go, 350);
        },

        // true — сделано (или делать нечего), false — главная ещё на экране
        inject: function (m) {
            if (this.progress(m) !== 'none') return true;
            var visible = false;
            try {
                (Lampa.Activity.all() || []).forEach(function (a) {
                    if (!a || a.component !== 'main' || !a.activity) return;
                    var root = $(a.activity.render());
                    if (root.hasClass('activity--active') || root.closest('.activity').is('.activity--active')) { visible = true; return; }
                    var line = root.find('.mobui-interested-line').first();
                    if (!line.length) return;
                    var body = line.find('.scroll__body').first();
                    var same = function () { var d = this.card_data; return d && d.id == m.id && isSeries(d) === isSeries(m); };
                    var ex = body.children('.card').filter(same).first();
                    if (ex.length) {
                        if (body.children('.card').first()[0] !== ex[0]) body.prepend(ex);
                    } else {
                        var data = $.extend(true, {}, m);
                        data.mobui_interested = true;
                        var at = 0;
                        var open = function () {
                            if (Date.now() - at < 800) return;
                            at = Date.now();
                            Lampa.Activity.push({ url: '', component: 'full', id: data.id, method: isSeries(data) ? 'tv' : 'movie', card: data, source: data.source || 'tmdb' });
                        };
                        data.params = { emit: { onEnter: open } };
                        var c = Lampa.Maker.make('Card', data);
                        c.create();
                        var el = c.render(true);
                        if (!el.card_data) el.card_data = data;
                        el.addEventListener('click', function () { open(); });
                        body.prepend(el);
                        try { if (c.visible) c.visible(); } catch (e) { }
                    }
                    var sc = body.closest('.scroll')[0];
                    if (sc) sc.scrollLeft = 0;
                });
            } catch (e) { }
            return !visible;
        },

        interested: function () {
            var self = this;
            var skip = {};
            try {
                (Lampa.Favorite.get({ type: 'viewed' }) || []).concat(Lampa.Favorite.get({ type: 'thrown' }) || []).forEach(function (c) { if (c) skip[c.id] = true; });
            } catch (e) { }
            // открытые недавно — первыми, потом история Lampa; без повторов
            var seen = {}, out = [];
            this.opened().concat(this.base()).forEach(function (c) {
                if (!c || !c.id || skip[c.id]) return;
                var k = (isSeries(c) ? 'tv' : 'movie') + c.id;
                if (seen[k]) return;
                seen[k] = true;
                if ((c.poster_path || c.backdrop_path) && self.progress(c) === 'none') out.push(c);
            });
            return out.slice(0, 20).map(function (c) { var card = $.extend({}, c); card.mobui_interested = true; return card; });
        },

        // Список берём у самой Lampa (Favorite.continues: история без «просмотрено» и «брошено»).
        // Её ряд на главной — только сериалы, поэтому складываем сериалы, аниме и фильмы
        // в порядке истории. Фильм уходит из ряда, когда досмотрен до титров (doneAt)
        base: function () {
            var history = [], list = [];
            try { history = Lampa.Favorite.get({ type: 'history' }) || []; } catch (e) { return []; }

            var F = Lampa.Favorite;
            if (F && typeof F.continues === 'function') {
                var keep = {};
                ['tv', 'anime', 'movie'].forEach(function (k) {
                    try { (F.continues(k) || []).forEach(function (c) { if (c) keep[c.id] = true; }); } catch (e) { }
                });
                list = history.filter(function (c) { return c && keep[c.id]; });
            } else {
                var skip = {};
                try {
                    (F.get({ type: 'viewed' }) || []).concat(F.get({ type: 'thrown' }) || []).forEach(function (c) { if (c) skip[c.id] = true; });
                } catch (e) { }
                list = history.filter(function (c) { return c && !skip[c.id]; });
            }
            return list;
        },

        // Lampac кладёт в историю уже по нажатию на серию, даже если видео не пошло.
        // В ряд «Продолжить» — только то, что реально начали смотреть и не досмотрели
        items: function () {
            var self = this;
            return this.base().filter(function (c) {
                return c.id && (c.poster_path || c.backdrop_path) && self.progress(c) === 'active';
            }).slice(0, 20).map(function (c) {
                var card = $.extend({}, c);
                card.mobui_continue = true;
                return card;
            });
        }
    };

