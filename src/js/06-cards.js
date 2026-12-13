    /* ------------------------------------------------------------------ */
    /* Карточки и ряды                                                     */
    /* ------------------------------------------------------------------ */

    var Cards = {
        wideTitles: [],

        init: function () {
            var self = this;

            this.wideTitles = ['title_continue', 'title_watched'].map(function (k) { return Lampa.Lang.translate(k); });

            this.scan(document.body);

            if (window.MutationObserver) {
                new MutationObserver(function (mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                        var added = mutations[i].addedNodes;
                        for (var j = 0; j < added.length; j++) {
                            if (added[j].nodeType === 1) self.scan(added[j]);
                        }
                    }
                }).observe(document.body, { childList: true, subtree: true });
            }
        },

        scan: function (root) {
            var self = this;

            if (root.classList && root.classList.contains('items-line')) this.line(root);
            if (root.classList && root.classList.contains('card')) this.card(root);
            if (root.classList && root.classList.contains('items-line__more')) this.more(root);

            if (root.querySelectorAll) {
                var lines = root.querySelectorAll('.items-line');
                for (var i = 0; i < lines.length; i++) this.line(lines[i]);

                var cards = root.querySelectorAll('.card');
                for (var j = 0; j < cards.length; j++) this.card(cards[j]);

                var mores = root.querySelectorAll('.items-line__more');
                for (var k = 0; k < mores.length; k++) this.more(mores[k]);
            }
        },

        // Свой ряд «Продолжить просмотр» есть — стандартный (только сериалы) на этой странице прячем
        ownContinue: function (cardEl) {
            var line = $(cardEl).closest('.items-line');
            if (!line.length || line.hasClass('mobui-own-continue')) return;

            line.addClass('mobui-own-continue');
            var il = line.parent().children('.mobui-interested-line').first();
            if (il.length && line.next()[0] !== il[0]) il.insertAfter(line);
            this.hideDuplicates(line.parent());
        },

        // Ряд «Вы интересовались» — сразу под «Продолжить просмотр» (Lampa ставит ряды плагинов
        // по очереди регистрации, и он уезжал вниз). Ряд «Продолжить» может дорисоваться позже —
        // тогда его ownContinue подтянет этот ряд следом
        afterContinue: function (cardEl) {
            var line = $(cardEl).closest('.items-line');
            if (!line.length) return;
            line.addClass('mobui-interested-line');
            var cont = line.parent().children('.mobui-own-continue').first();
            if (cont.length && cont.next()[0] !== line[0]) line.insertAfter(cont);
        },

        hideDuplicates: function (body) {
            if (!body.children('.mobui-own-continue').length) return;
            body.children('.items-line.mobui-line--wide').not('.mobui-own-continue').addClass('mobui-hidden-line');
        },

        more: function (el) {
            var more = $(el);
            if (!more.find('.mobui-chevron').length) more.append('<span class="mobui-chevron">' + icon('chevron-right') + '</span>');
        },

        // Ставит «Продолжить просмотр» сразу после карусели
        moveWide: function (body) {
            var hero = body.children('.mobui-hero');
            if (!hero.length) return;

            var wide = body.children('.items-line.mobui-line--wide').not('.mobui-hidden-line');
            if (!wide.length) return;
            // Переставляем, только если ряд не на месте: перенос элемента сбрасывает
            // прокрутку ряда вбок и перерисовку — ряды дёргались при каждом возврате на главную
            if (hero.next()[0] !== wide[0]) hero.after(wide.eq(0));

            // «Вы интересовались» едет следом за «Продолжить просмотр»
            var il = body.children('.mobui-interested-line').first();
            if (il.length && wide.eq(0).next()[0] !== il[0]) il.insertAfter(wide.eq(0));
        },

        isWide: function (el) {
            var title = $(el).find('.items-line__title').eq(0).text().trim();
            return this.wideTitles.indexOf(title) >= 0;
        },

        line: function (el) {
            if (el.mobui_line) return;
            el.mobui_line = true;

            // Ряд, который заменяет слайдер, прячем сразу, как только Lampa его вставила: иначе он
            // успевал показаться, а Lampa прокручивала главную к нему (он первый в её списке рядов)
            try {
                if (Hero.on()) {
                    var tt = $(el).find('.items-line__title').eq(0).text().trim();
                    if (tt && tt === Lampa.Lang.translate('title_now_watch')) el.classList.add('mobui-hero-source');
                    // «Вы интересовались» — сразу на место, под «Продолжить просмотр»
                    if (tt && tt === t('interested')) {
                        el.classList.add('mobui-interested-line');
                        var cont = $(el).parent().children('.mobui-own-continue, .items-line.mobui-line--wide').not('.mobui-hidden-line').first();
                        if (cont.length && cont.next()[0] !== el) $(el).insertAfter(cont);
                    }
                }
            } catch (e) { }

            if (this.isWide(el)) {
                el.classList.add('mobui-line--wide');
                // карточки, которые успели оформить как обычные постеры, переделываем (широкие не трогаем)
                $(el).find('.card').each(function () { if (this.mobui_card && !this.mobui_wide) { this.mobui_card = false; $(this).find('.mobui-card').remove(); } });
                this.scan(el);

                // Ряд Lampa «Продолжить просмотр» (только сериалы) успевал показаться раньше нашего
                // (фильмы и сериалы) и через мгновение подменялся им — карточки «скакали». Если наш
                // ряд будет, ряд Lampa прячем сразу, как только он появился
                var own = false, any = false;
                $(el).find('.card').each(function () { any = true; if (this.card_data && this.card_data.mobui_continue) own = true; });
                try { if (any && !own && Continue.items().length) el.classList.add('mobui-hidden-line'); } catch (e) { }

                var self = this;
                self.hideDuplicates($(el).parent());
                self.moveWide($(el).parent());
                setTimeout(function () {
                    self.hideDuplicates($(el).parent());
                    self.moveWide($(el).parent());
                }, 0);
            }
        },

        card: function (el) {
            if (el.mobui_card) return;

            var data = el.card_data;
            if (!data) return;

            el.mobui_card = true;
            el.classList.add('mobui-card-el');

            // Полный список (сетка): TMDB в трендах отдаёт один и тот же фильм на соседних страницах,
            // Lampa дописывает страницы подряд — повтор прячем
            var grid = el.parentNode;
            if (grid && grid.classList && (grid.classList.contains('mapping--grid') || grid.classList.contains('category-full')) && data.id) {
                var seen = grid.mobui_seen || (grid.mobui_seen = {});
                var gkey = (isSeries(data) ? 'tv' : 'movie') + ':' + data.id;
                if (seen[gkey] && seen[gkey] !== el && document.body.contains(seen[gkey])) { el.classList.add('mobui-dup'); return; }
                seen[gkey] = el;
            }

            if (data.mobui_continue) this.ownContinue(el);
            if (data.mobui_interested) this.afterContinue(el);

            var view = $(el).find('.card__view');
            // Ряд мог ещё не получить класс широкого — проверяем по названию, чтобы не оформлять
            // карточку дважды (сначала постером, потом широкой): это и было дёрганье в «Продолжить»
            var lineEl = $(el).closest('.items-line')[0];
            var wide = !!lineEl && (lineEl.classList.contains('mobui-line--wide') || this.isWide(lineEl));
            el.mobui_wide = wide;
            var person = isPerson(data);

            // Бейджи: тип + качество
            if (!person) {
                var badges = badge(isSeries(data) ? t('series') : t('movie'));
                var q = cardQuality(data);
                if (q) badges += badge(q);

                var box = $('<div class="mobui-card mobui-badges">' + badges + '</div>');
                view.append(box);

                if (!q) {
                    el.mobui_qkey = Quality.key(data);
                    el.mobui_qapply = function (quality) {
                        var b = box.find('.mobui-badge--q');
                        if (b.length) b.text(quality);
                        else box.append(badge(quality, 'mobui-badge--q'));
                    };
                    Quality.watch(el, data, el.mobui_qapply);
                }
            }

            // Рейтинг со звездой
            var vote = cardVote(data);
            if (vote && !person) view.append('<div class="mobui-card mobui-card__rating">' + rating(vote) + '</div>');

            // Подпись: жанр • год
            if (!person) {
                var meta = metaLine([cardGenre(data), cardYear(data)]);
                var metaEl = $('<div class="mobui-card mobui-meta">' + meta + '</div>');
                $(el).find('.card__title').after(metaEl);
                // Карточки из закладок и истории Lampa хранит без жанров — берём жанр из TMDB
                if (!cardGenre(data) && !wide && data.id) {
                    try { Art.get(data, function (art) { if (art && art.genre) metaEl.html(metaLine([art.genre.charAt(0).toUpperCase() + art.genre.slice(1), cardYear(data)])); }); } catch (e) { }
                }
            }

            if (wide) this.wide(el, data, view);
        },

        widePick: {},
        logoLight: {},
        shown: {},

        // Картинка, которую уже показывали в этом запуске, появляется сразу, без проявления
        setShown: function (img, src) {
            img.attr('src', src);
            if (this.shown[src]) img.addClass('loaded');
            else img.one('load', function () { Cards.shown[src] = true; });
        },

        wide: function (el, data, view) {
            // Кадр — случайный из первых трёх на TMDB (без текста), по центру — логотип
            var img = $('<img class="mobui-card mobui-wide-img" />');
            var logo = $('<img class="mobui-card mobui-wide-logo" />');

            img.on('load', function () { img.addClass('loaded'); });
            logo.on('load', function () {
                if (Art.isDark(logo[0])) { logo.addClass('mobui-wide-logo--light'); Cards.logoLight[logo.attr('src')] = true; }
                logo.addClass('loaded');
            });

            // Логотип читаем на любом кадре: картинку загружаем с CORS, чтобы узнать её яркость.
            // Если сервер картинок CORS не даёт — грузим как обычно, без проверки
            logo[0].crossOrigin = 'anonymous';
            logo.on('error', function () {
                if (logo[0].crossOrigin) {
                    var src = logo.attr('src');
                    logo[0].removeAttribute('crossorigin');
                    logo.attr('src', src);
                }
            });

            view.prepend(img);
            view.append(logo);

            Art.get(data, function (art) {
                // Жанр перед годом (в истории Lampa жанров нет)
                var meta = $(el).find('.mobui-meta');
                if (art.genre && meta.length && !cardGenre(data)) meta.html(metaLine([art.genre, cardYear(data)])).show();

                var list = art.backdrops.length ? art.backdrops : (data.backdrop_path ? [data.backdrop_path] : []);
                // Кадр выбираем случайно один раз за запуск: при новой отрисовке карточки — тот же
                var key = (isSeries(data) ? 'tv' : 'movie') + '_' + data.id;
                var pick = Cards.widePick[key];
                if (pick === undefined || pick >= list.length) pick = Cards.widePick[key] = Math.floor(Math.random() * list.length);
                if (list.length) Cards.setShown(img, tmdbImg(list[pick], 'w780'));
                if (art.logo) {
                    var lsrc = tmdbImg(art.logo, 'w500');
                    if (Cards.logoLight[lsrc]) logo.addClass('mobui-wide-logo--light');
                    Cards.setShown(logo, lsrc);
                }
            });

            var percent = 0;
            var episode = '';
            var times = '';

            try {
                var tl = Lampa.Timeline.watched(data, true);

                if (isSeries(data)) {
                    var info = (Feed.tvinfo || {})[data.id];
                    var last = resumeAt(data, info && info.seasons);
                    if (last) {
                        percent = last.percent || 0;
                        episode = metaLine(['S' + last.season, 'E' + last.episode]);
                    }
                }
                else if (tl) {
                    // Lampa хранит целый процент: меньше 1% — это 0, и шкалы не было.
                    // Считаем по времени, а совсем короткому просмотру даём заметный минимум
                    percent = tl.duration > 0 && tl.time > 0 ? tl.time / tl.duration * 100 : (tl.percent || 0);
                    if (tl.time > 0) percent = Math.max(percent, 2);

                    // Где остановился и сколько идёт фильм: 00:30:00 • 01:45:00
                    if (tl.time > 0) times = esc(hms(tl.time));
                }
            } catch (e) { }

            // Прогресс — только у фильмов: у сериалов вместо него сезон и серия
            if (percent && !isSeries(data)) {
                view.addClass('mobui-has-progress');
                view.append('<div class="mobui-card mobui-progress"><div style="width:' + Math.min(100, percent) + '%"></div></div>');
            }

            // На обложке справа, в ряд с рейтингом: глазик + где остановился (фильм) или сезон/серия
            var watch = isSeries(data) ? episode : times;
            if (watch) {
                view.append('<div class="mobui-card mobui-wide-watch' + (isSeries(data) ? ' mobui-wide-watch--series' : '') + '">' + icon('episode') + '<div class="mobui-wide-watch__text">' + watch + '</div></div>');
            }
        }
    };


