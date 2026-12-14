    /* ------------------------------------------------------------------ */
    /* Hero-карусель на главной                                            */
    /* ------------------------------------------------------------------ */

    var SLIDE_TIME = 7000;

    var Hero = {
        timer: null,
        paused: false,

        init: function () {
            var self = this;

            Lampa.Listener.follow('activity', function (e) {
                if (e.component === 'main' && e.type === 'start' && self.stale) self.rebuild(e.object);
                if (e.component === 'main' && (e.type === 'start' || e.type === 'create')) self.wait(e.object);
                if (e.component === 'main' && e.type === 'start') self.resume();
            });

            // Последний список слайдов из кэша: слайдер строится сразу при запуске, не дожидаясь
            // ответа TMDB и рядов главной. Свежий список приходит в фоне и показывается
            // при следующем заходе на главную
            var cached = this.fromCache();

            var act = Lampa.Activity.active();
            if (act && act.component === 'main') this.wait(act);

            var before = this.signature();
            this.loadSeries();
            this.loadMovies();
            // Есть кэш — слайдер уже собран из него (случайные из запаса), свежий запас TMDB
            // сохраняется и пойдёт в дело при следующем запуске. Кэша нет — ждём TMDB, как раньше
            void before;

            // Приложение на iPhone может висеть открытым днями: раз в 3 часа обновляем
            // список, а слайдер пересобираем при следующем заходе на главную
            setInterval(function () {
                var was = self.signature();
                self.loadMovies();
                self.loadSeries();
                setTimeout(function () { if (self.signature() !== was) self.stale = true; }, 15000);
            }, 3 * 3600 * 1000);
        },

        stale: false,
        CACHE: 'mobui_hero_cache',

        // Только нужные слайдеру поля TMDB — кэш маленький
        slim: function (c) {
            var keep = ['id', 'title', 'name', 'original_title', 'original_name', 'poster_path', 'backdrop_path', 'release_date',
                'first_air_date', 'vote_average', 'genre_ids', 'original_language', 'overview', 'media_type', 'source'];
            var o = {};
            keep.forEach(function (k) { if (c[k] !== undefined) o[k] = c[k]; });
            return o;
        },

        fromCache: function () {
            try {
                var c = Lampa.Storage.get(this.CACHE, '{}');
                if (typeof c === 'string') c = JSON.parse(c || '{}');
                // Не старше суток, на том же языке
                var lang = Lampa.Storage.get('language', 'ru');
                if (!c || !c.ts || Date.now() - c.ts > 24 * 3600 * 1000 || c.lang !== lang) return false;
                if (!(c.movies || []).length) return false;
                this.movies = c.movies;
                this.series = c.series || [];
                this.moviesDone = this.seriesDone = true;
                return true;
            } catch (e) { return false; }
        },

        saveCache: function () {
            if (!this.movies.length) return;
            var self = this;
            try {
                Lampa.Storage.set(this.CACHE, {
                    ts: Date.now(),
                    lang: Lampa.Storage.get('language', 'ru'),
                    movies: this.movies.map(function (c) { return self.slim(c); }),
                    series: this.series.map(function (c) { return self.slim(c); })
                });
            } catch (e) { }
        },

        signature: function () {
            return this.movies.concat(this.series).map(function (c) { return c.id; }).join(',');
        },

        rebuild: function (object) {
            this.stale = false;
            this.pickM = this.pickS = null;
            if (!object || !object.activity) return;
            $(object.activity.render()).find('.mobui-hero').remove();
        },

        movies: [],
        moviesDone: false,

        // Фильмы для слайдера берём прямо из TMDB («Сегодня в тренде»), а не из ряда на
        // странице: Lampa рисует в ряду только первые несколько карточек, и слайдер
        // получал 3 фильма. Старые фильмы из тренда не берём
        loadMovies: function () {
            var self = this;
            var minYear = new Date().getFullYear() - 1;
            try {
                Lampa.Api.sources.tmdb.get('trending/movie/day', {}, function (json) {
                    var list = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path && parseInt(cardYear(c), 10) >= minYear;
                    }).slice(0, 20).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    if (list.length) self.movies = list;
                    self.moviesDone = true;
                    self.saveCache();
                }, function () { self.moviesDone = true; });
            } catch (e) { this.moviesDone = true; }
        },

        series: [],
        seriesDone: false,

        // Новые сериалы для слайдера: вышли за последние ~4 месяца, по популярности.
        // Новости, реалити и ток-шоу не берём
        loadSeries: function () {
            var self = this;
            var d = new Date();
            var to = d.toISOString().slice(0, 10);
            d.setDate(d.getDate() - 120);
            var from = d.toISOString().slice(0, 10);

            var method = 'discover/tv?sort_by=popularity.desc&first_air_date.gte=' + from +
                '&first_air_date.lte=' + to + '&vote_count.gte=20&without_genres=10763,10764,10767';

            try {
                Lampa.Api.sources.tmdb.get(method, {}, function (json) {
                    var list = (json.results || []).filter(function (c) {
                        return c.poster_path && c.backdrop_path;
                    }).slice(0, 10).map(function (c) {
                        c.source = 'tmdb';
                        return c;
                    });
                    if (list.length) self.series = list;
                    self.seriesDone = true;
                    self.saveCache();
                }, function () { self.seriesDone = true; });
            } catch (e) { this.seriesDone = true; }
        },

        // Слайдер можно выключить в настройках — тогда главная как у Lampa, с её рядом «Сейчас смотрят»
        on: function () {
            var v = Lampa.Storage.get('mobui_hero', 'true');
            return v === true || v === 'true';
        },

        off: function (object) {
            if (!object || !object.activity) return;
            var render = $(object.activity.render());
            render.find('.mobui-hero').remove();
            render.find('.mobui-hero-source').removeClass('mobui-hero-source');
            this.restoreOrder(render.find('.scroll__body').eq(0));
        },

        // Без слайдера «Продолжить просмотр» и «Вы интересовались» возвращаются туда,
        // где их ставит Lampa: после «Сейчас смотрят» и «Рекомендуем посмотреть»
        restoreOrder: function (body) {
            if (!body.length) return;
            var cont = body.children('.mobui-own-continue').first();
            if (!cont.length) cont = body.children('.items-line.mobui-line--wide').not('.mobui-hidden-line, .mobui-line--promo').first();
            var il = body.children('.mobui-interested-line').first();
            var titles = ['title_now_watch', 'title_recomend_watch'].map(function (k) { return Lampa.Lang.translate(k); });
            var anchor = $();
            body.children('.items-line').each(function () {
                var tt = $(this).find('.items-line__title').eq(0).text().trim();
                if (titles.indexOf(tt) >= 0) anchor = $(this);
            });
            if (!anchor.length) return;
            var last = anchor;
            if (cont.length) { if (last.next()[0] !== cont[0]) cont.insertAfter(last); last = cont; }
            if (il.length && last.next()[0] !== il[0]) il.insertAfter(last);
        },

        // Главная может быть не на переднем плане (настройки открыты поверх) — ищем её среди всех
        mains: function () {
            var list = [];
            try { (Lampa.Activity.all() || []).forEach(function (a) { if (a && a.component === 'main') list.push(a); }); } catch (e) { }
            if (!list.length) { var act = Lampa.Activity.active(); if (act && act.component === 'main') list.push(act); }
            return list;
        },

        toggle: function () {
            var self = this;
            this.mains().forEach(function (act) {
                if (self.on()) {
                    var body = $(act.activity.render()).find('.scroll__body').eq(0);
                    // Слайдер есть в памяти — ставим его сразу, без заглушки и ожидания
                    if (!body.children('.mobui-hero').length) self.wait(act);
                }
                else self.off(act);
            });
        },

        wait: function (object) {
            var self = this;
            var tries = 0;
            if (!this.on()) { this.off(object); return; }

            var check = function () {
                if (!object || !object.activity) return;

                var render = $(object.activity.render());
                var body = render.find('.scroll__body').eq(0);
                var line = self.sourceLine(render);

                // Через ~4 с без нужного ряда — берём первый обычный ряд
                if (!line.length && tries > 80) {
                    line = render.find('.items-line').filter(function () {
                        return !Cards.isWide(this) && $(this).find('.card').length >= 3;
                    }).eq(0);
                }

                // Ждём новые сериалы (до ~2,5 с), чтобы слайдер не пересобирался потом
                var ready = (self.seriesDone && self.moviesDone) || tries > 50;

                // Свои фильмы уже есть (из кэша или TMDB) — ряд главной не нужен, строим сразу
                var own = self.movies.length >= 3;
                // Пока слайдера нет — заглушка его размера, чтобы он потом не сдвигал страницу вниз
                if (body.length && !body.children('.mobui-hero').length) { self.placeholder(body); self.keepTop(body); }
                // Ряд-источник слайдера потом прячется — прячем сразу, иначе страница подпрыгнет вверх
                var src = self.sourceLine(render);
                if (src.length) src.addClass('mobui-hero-source');

                if (ready && body.length && (own || (line.length && line.find('.card').length >= 3))) {
                    if (!body.children('.mobui-hero:not(.mobui-hero--wait)').length) self.build(body, line);
                }
                else if (tries++ < 400) setTimeout(check, 50);
                // Так и не дождались — заглушку убираем
                else {
                    body.children('.mobui-hero--wait').remove();
                    body.find('.mobui-hero-source').removeClass('mobui-hero-source');
                }
            };

            check();
        },

        // Lampa при открытии главной фокусирует первый ряд и прокручивает к нему — слайдер над ним
        // оказывался выше экрана, и к нему приходилось доскролливать. Первые секунды, пока человек
        // сам не тронул экран, держим главную в самом верху
        keepTop: function (body) {
            var sc = scrollerOf(body[0]) || body.closest('.scroll')[0];
            if (!sc) return;
            sc.mobuiHeroTop = Date.now() + 8000;
            if (!sc.mobuiHeroBound) {
                sc.mobuiHeroBound = true;
                var off = function () { sc.mobuiHeroTop = 0; };
                sc.addEventListener('touchstart', off, { passive: true });
                sc.addEventListener('wheel', off, { passive: true });
                sc.addEventListener('mousedown', off, { passive: true });
                sc.addEventListener('scroll', function () {
                    if (Date.now() < (sc.mobuiHeroTop || 0) && sc.scrollTop > 0) MainScroll.set(sc, 0);
                }, { passive: true });
            }
            var top = function () { if (Date.now() < (sc.mobuiHeroTop || 0) && sc.scrollTop > 0) MainScroll.set(sc, 0); };
            top();
            [100, 400, 1000, 2000, 4000].forEach(function (ms) { setTimeout(top, ms); });
        },

        placeholder: function (body) {
            // Скелетон того же размера и раскладки, что слайдер: постер, «Смотреть», закладка, точки
            body.prepend('<div class="mobui-hero mobui-hero--wait"><div class="mobui-hero__track"><div class="mobui-hero__slide">' +
                '<div class="mobui-hero__poster mobui-skel__b">' +
                    '<div class="mobui-hero__bottom"><span class="mobui-skel__b mobui-hero-skel__watch"></span><span class="mobui-skel__b mobui-hero-skel__book"></span></div>' +
                '</div></div></div>' +
                '<div class="mobui-hero__pager"><div class="mobui-hero__dots"><span class="mobui-hero__dot active"></span></div>' +
                '<div class="mobui-hero__pause">' + icon('pause') + '</div></div></div>');
        },

        // Источник слайдера — новинки: ряд «Сейчас смотрят» (в кино/цифре сейчас),
        // если его нет — «Сегодня в тренде». Рекомендации и прочие ряды не берём
        sourceLine: function (render) {
            var lines = render.find('.items-line').filter(function () {
                return !Cards.isWide(this) && $(this).find('.card').length >= 3;
            });

            var titles = ['title_now_watch', 'title_trend_day', 'title_trend_week'].map(function (k) { return Lampa.Lang.translate(k); });

            for (var i = 0; i < titles.length; i++) {
                var found = lines.filter(function () {
                    return $(this).find('.items-line__title').eq(0).text().trim() === titles[i];
                }).eq(0);

                if (found.length) return found;
            }

            // Пока нужный ряд не загрузился — ждём (Lampa подгружает ряды по очереди)
            return $();
        },

        collect: function (line) {
            var items = [];

            var minYear = new Date().getFullYear() - 1;
            var all = [];

            line.find('.card').each(function () {
                var d = this.card_data;
                if (d && d.poster_path && !all.find(function (i) { return i.id === d.id; })) all.push(d);
            });

            // Только свежие релизы; если таких мало — берём ряд как есть
            var fresh = all.filter(function (d) { return parseInt(cardYear(d), 10) >= minYear; });

            // Запас — до 20 фильмов в тренде и 10 новых сериалов; на запуск берём случайные 6 и 4,
            // чтобы слайдер менялся, а не стоял днями с одними и теми же премьерами.
            // Выбор держим до следующего запуска (и после пересборки по свежему запасу)
            var sample = function (list, n) {
                var a = list.slice();
                for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; }
                return a.slice(0, n);
            };
            if (this.movies.length >= 3 && !this.pickM) this.pickM = sample(this.movies, 6);
            if (this.series.length && !this.pickS) this.pickS = sample(this.series, 4);
            var movies = this.pickM || (fresh.length >= 3 ? fresh : all);

            // Чередуем: фильм, фильм, сериал… — всего до 8 слайдов
            var series = (this.pickS || []).filter(function (c) {
                return !movies.find(function (m) { return m.id === c.id; });
            });
            var m = 0, t = 0;
            while (items.length < 8 && (m < movies.length || t < series.length)) {
                if (m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && m < movies.length) items.push(movies[m++]);
                if (items.length < 8 && t < series.length) items.push(series[t++]);
            }

            return items;
        },

        build: function (body, line) {
            var self = this;
            var items = this.collect(line);

            // Слайдер не из чего собрать — убираем заглушку и возвращаем ряд
            if (!items.length) {
                body.children('.mobui-hero--wait').remove();
                body.find('.mobui-hero-source').removeClass('mobui-hero-source');
                return;
            }

            var hero = $('<div class="mobui-hero"><div class="mobui-hero__track"></div><div class="mobui-hero__pager"><div class="mobui-hero__dots"></div><div class="mobui-hero__pause">' + icon('fd-pause') + icon('play-16') + '</div></div></div>');
            var track = hero.find('.mobui-hero__track');
            var dots = hero.find('.mobui-hero__dots');

            items.forEach(function (card, i) {
                // Слайд по макету: кадр фильма на весь экран, слева название, год • жанры •
                // длительность, описание и кнопки «Смотреть», «Трейлер», закладка
                var year = cardYear(card);
                var genres = '';
                try { genres = Lampa.Api.sources.tmdb.getGenresNameFromIds(isSeries(card) ? 'tv' : 'movie', card.genre_ids || []).slice(0, 3).join(', '); } catch (e) { }
                var slide = $(
                    '<div class="mobui-hero__slide">' +
                        '<img class="fd-hero__bd" />' +
                        '<div class="fd-hero__info">' +
                            '<div class="fd-hero__title">' + esc(card.title || card.name || '') + '</div>' +
                            '<div class="fd-hero__meta">' + metaLine([year, genres]) + '</div>' +
                            (card.overview ? '<div class="fd-hero__descr">' + esc(card.overview) + '</div>' : '') +
                            '<div class="fd-hero__btns">' +
                                '<div class="selector fd-btn fd-btn--white mobui-hero__watch">' + icon('fd-play') + '<span>' + esc(t('watch')) + '</span></div>' +
                                '<div class="selector fd-btn fd-hero__trailer">' + icon('fd-film') + '<span></span></div>' +
                                '<div class="selector fd-btn fd-btn--icon mobui-hero__book">' + icon('fd-bookmark') + '</div>' +
                            '</div>' +
                        '</div>' +
                    '</div>'
                );

                // Кадр: на большом экране — оригинал, иначе w1280
                var bd = slide.find('.fd-hero__bd');
                bd.on('load', function () { bd.addClass('loaded'); });
                bd.attr('src', tmdbImg(card.backdrop_path, window.innerWidth * (window.devicePixelRatio || 1) > 1600 ? 'original' : 'w1280'));

                slide.find('.mobui-hero__watch').on('hover:enter', function () { watchOnline(card); });
                slide.find('.fd-hero__trailer').on('hover:enter', function () {
                    var tk = slide.data('mobuiTrailer');
                    if (tk) TrailerMute.play(tk, card.title || card.name || '');
                });
                onTap(slide.find('.fd-hero__title'), function () { openCard(card); });
                slide.find('.mobui-hero__book').on('hover:enter', function () {
                    try { Lampa.Favorite.toggle('book', card); } catch (e) { }
                    self.state(slide, card);
                    var on = false;
                    try { on = !!(Lampa.Favorite.check(card) || {}).book; } catch (e) { }
                    Toast.show(t(on ? 'fav_added' : 'fav_removed'), 'bookmark-16');
                });

                slide.data('fdGenres', genres);
                self.state(slide, card);
                track.append(slide);
                dots.append('<div class="mobui-hero__dot' + (i === 0 ? ' active' : '') + '"></div>');
            });

            onTap(hero.find('.mobui-hero__pause'), function () {
                self.paused = !self.paused;
                hero.toggleClass('paused', self.paused);
                self.schedule(hero);
            });

            dots.on('click', '.mobui-hero__dot', function () {
                self.go(hero, $(this).index());
            });

            this.bindSwipe(hero, track);

            hero.data('items', items);
            hero.data('index', 0);
            // Встаём на место заглушки того же размера — страница не прыгает
            var hold = body.children('.mobui-hero--wait');
            if (hold.length) hold.first().replaceWith(hero);
            else { body.prepend(hero); this.keepTop(body); }

            // Первый ряд целиком показан в карусели — прячем его, как в макете
            line.addClass('mobui-hero-source');

            // «Продолжить просмотр» — сразу под каруселью, как в макете
            Cards.moveWide(body);

            this.position(track, 0);
            this.select(hero, 0, items);
            this.schedule(hero);
        },

        /* Свайп без вложенной прокрутки: трек двигается transform'ом.
           Вложенный scroll-snap в iOS давал мигание старой отрисовки страницы */
        bindSwipe: function (hero, track) {
            var self = this;
            var el = track[0];
            var sx = 0, sy = 0, dx = 0, mode = '', width = 0;

            el.addEventListener('touchstart', function (e) {
                var t = e.touches[0];
                sx = t.clientX; sy = t.clientY; dx = 0; mode = '';
                width = el.clientWidth || 1;
                clearTimeout(self.timer);
                hero.addClass('holding');
            }, { passive: true });

            el.addEventListener('touchmove', function (e) {
                var t = e.touches[0];
                var mx = t.clientX - sx;
                var my = t.clientY - sy;

                if (!mode) {
                    if (Math.abs(mx) < 6 && Math.abs(my) < 6) return;
                    mode = Math.abs(mx) > Math.abs(my) ? 'x' : 'y';
                    if (mode === 'x') track.addClass('dragging');
                }

                if (mode !== 'x') return;

                e.preventDefault();
                dx = mx;

                var index = hero.data('index') || 0;
                var count = track.children().length;
                if ((index === 0 && dx > 0) || (index === count - 1 && dx < 0)) dx = dx / 3;

                self.position(track, index, dx);
            }, { passive: false });

            var end = function () {
                track.removeClass('dragging');

                if (mode === 'x') {
                    hero.data('swiped', Date.now());

                    var index = hero.data('index') || 0;
                    var count = track.children().length;

                    if (dx < -width * 0.18 && index < count - 1) index++;
                    else if (dx > width * 0.18 && index > 0) index--;

                    self.go(hero, index);
                }
                else self.schedule(hero);

                mode = '';
                dx = 0;
            };

            el.addEventListener('touchend', end);
            el.addEventListener('touchcancel', end);

            // Тап сразу после свайпа не должен открывать карточку
            el.addEventListener('click', function (e) {
                if (Date.now() - (hero.data('swiped') || 0) < 350) {
                    e.preventDefault();
                    e.stopPropagation();
                }
            }, true);
        },

        // Слайды лежат друг на друге и сменяются плавным переходом (как в макете — один кадр на весь экран)
        position: function (track, index) {
            track.children().removeClass('on').eq(index).addClass('on');
        },

        state: function (slide, card) {
            var st = {};
            try { st = Lampa.Favorite.check(card) || {}; } catch (e) { }
            slide.find('.mobui-hero__book').toggleClass('on', !!st.book);
        },

        select: function (hero, index, items) {
            hero.find('.mobui-hero__dot').removeClass('active').eq(index).addClass('active');
            hero.data('index', index);

            var card = items[index];
            // Фон страницы подбирается по кадру слайда (как в макете), а не по постеру
            hero.data('bg', card ? tmdbImg(card.backdrop_path || card.poster_path, 'w300') : '');
            if (card) this.details(hero.find('.mobui-hero__slide').eq(index), card);
            try { TV.heroSlide(hero); } catch (e) { }

            // Фон за слайдером меняем только на главной: на странице фильма и в других
            // разделах слайдер продолжает жить в фоне, но фон страницы не трогает
            var act = Lampa.Activity.active();
            if (card && act && act.component === 'main') Bg.set(hero.data('bg'));
        },

        // Длительность и трейлер — только для показанного слайда, один раз
        details: function (slide, card) {
            if (!slide.length || slide.data('fdDetails')) return;
            slide.data('fdDetails', 1);
            var tv = isSeries(card);
            try {
                Lampa.Api.sources.tmdb.get((tv ? 'tv/' : 'movie/') + card.id, {}, function (d) {
                    var mins = tv ? ((d.episode_run_time || [])[0] || 0) : (d.runtime || 0);
                    if (!mins) return;
                    var meta = slide.find('.fd-hero__meta');
                    meta.html(metaLine([cardYear(card), slide.data('fdGenres'), fmtDur(mins)]));
                }, function () { });
            } catch (e) { }
            try {
                Trailers.list(card, function (keys) {
                    Trailers.probe(keys, function (key, dur) {
                        if (!key) return;
                        slide.data('mobuiTrailer', key);
                        slide.find('.fd-hero__trailer').addClass('on').find('span').text(t('trailer') + (dur ? '  •  ' + Trailers.time(dur) : ''));
                    });
                });
            } catch (e) { }
        },

        go: function (hero, index) {
            var track = hero.find('.mobui-hero__track');
            var count = track.children().length;
            if (!count) return;

            index = Math.max(0, Math.min(count - 1, index));

            this.position(track, index, 0);
            this.select(hero, index, hero.data('items') || []);
            this.schedule(hero);
        },

        schedule: function (hero) {
            var self = this;
            clearTimeout(this.timer);

            // Заполнение активной точки идёт столько же, сколько показывается слайд
            var dots = hero.find('.mobui-hero__dot').removeClass('run');
            hero.removeClass('holding');

            if (this.paused) return;

            var active = dots.filter('.active');
            if (active.length) {
                void active[0].offsetWidth;
                active.addClass('run');
            }

            this.timer = setTimeout(function () {
                if (!document.body.contains(hero[0])) return;

                if ($('body').hasClass('mobui-drawer-open') || $('body').hasClass('search--open') || $('body').hasClass('settings--open') || !hero.is(':visible')) {
                    return self.schedule(hero);
                }

                var count = hero.find('.mobui-hero__slide').length;
                var next = ((hero.data('index') || 0) + 1) % count;
                self.go(hero, next);
            }, SLIDE_TIME);
        },

        resume: function () {
            var hero = $('.activity--active .mobui-hero:not(.mobui-hero--wait)');
            if (hero.length) {
                hero.find('.mobui-hero__slide').each(function (i) {
                    var items = hero.data('items') || [];
                    if (items[i]) Hero.state($(this), items[i]);
                });
                this.select(hero, hero.data('index') || 0, hero.data('items') || []);
                this.schedule(hero);
            }
        }
    };

