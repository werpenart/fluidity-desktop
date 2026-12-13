    /* ------------------------------------------------------------------ */
    /* Избранное: вкладки «Закладки / Нравится / Позже», в каждой —        */
    /* ряды «Фильмы» и «Сериалы» с кнопкой «Все»                            */
    /* ------------------------------------------------------------------ */

    // Данные — списки самой Lampa (Favorite: book, like, wath), карточки — её же (Maker.make('Card')),
    // с её меню по долгому нажатию и значками «в закладках / нравится / позже».
    // Наше — только раскладка страницы. Нет Maker (старая Lampa) — остаётся её страница «Избранное»
    var FAV_TYPES = ['book', 'like', 'wath'];

    function FavPage(object) {
        var self = this;
        var html = $('<div class="mobui-fav"></div>');
        var scroll = null, cards = [];

        this.create = function () {
            scroll = new Lampa.Scroll({ mask: true, over: true, step: 300 });
            html.append(scroll.render());
            this.build();
            return this.render();
        };

        this.list = function (type) {
            try { return (Lampa.Favorite.get({ type: type }) || []).filter(function (c) { return c && c.id; }); } catch (e) { return []; }
        };

        this.clear = function () {
            cards.forEach(function (c) { try { c.destroy(); } catch (e) { } });
            cards = [];
            scroll.clear();
        };

        this.build = function () {
            this.clear();
            var body = $('<div class="mobui-fav__body"></div>');
            var counts = {}, total = 0;
            FAV_TYPES.forEach(function (tp) { counts[tp] = self.list(tp).length; total += counts[tp]; });

            if (!total) {
                var empty = $('<div class="mobui-fav__empty">' +
                    '<div class="mobui-fav__empty-t">' + esc(t('fav_empty_t')) + '</div>' +
                    '<div class="mobui-fav__empty-d">' + esc(t('fav_empty_d')) + '</div>' +
                    '<div class="mobui-btn mobui-btn--white mobui-fav__update selector">' + icon('refresh') + '<span>' + esc(t('fav_update')) + '</span></div>' +
                  '</div>');
                onTap(empty.find('.mobui-fav__update'), function () { self.refresh($(this)); });
                body.append(empty);
                html.addClass('mobui-fav--empty');
                scroll.append(body);
                return;
            }
            html.removeClass('mobui-fav--empty');

            var cur = Lampa.Storage.get('mobui_fav_tab', 'book');
            if (FAV_TYPES.indexOf(cur) < 0 || !counts[cur]) cur = FAV_TYPES.filter(function (tp) { return counts[tp]; })[0] || 'book';

            var tabs = $('<div class="mobui-fav__tabs"></div>');
            // Пустые списки — без чипа
            FAV_TYPES.forEach(function (tp) {
                if (!counts[tp]) return;
                var tab = $('<div class="mobui-fav__tab selector' + (tp === cur ? ' on' : '') + '"><span>' + esc(Lampa.Lang.translate('title_' + tp)) + '</span><b>' + counts[tp] + '</b></div>');
                onTap(tab, function () { Lampa.Storage.set('mobui_fav_tab', tp); self.build(); });
                tabs.append(tab);
            });
            body.append(tabs);

            var items = this.list(cur);
            var groups = [
                { media: 'movies', title: Lampa.Lang.translate('menu_movies'), list: items.filter(function (c) { return !isSeries(c); }) },
                { media: 'tv', title: Lampa.Lang.translate('menu_tv'), list: items.filter(function (c) { return isSeries(c); }) }
            ];

            groups.forEach(function (g) {
                if (!g.list.length) return;
                var sec = $('<div class="mobui-fav__sec">' +
                    '<div class="mobui-fav__head"><div class="mobui-fav__title">' + esc(g.title) + ' <span>' + g.list.length + '</span></div>' +
                    // «Все» — когда карточки не помещаются на экран (больше двух)
                    (g.list.length > 2 ? '<div class="mobui-fav__all selector"><span>' + esc(t('all')) + '</span>' + icon('chevron-right') + '</div>' : '') + '</div>' +
                    '<div class="mobui-fav__row"></div></div>');
                onTap(sec.find('.mobui-fav__all'), function () {
                    Lampa.Activity.push({ url: '', component: 'favorite', type: cur, filter: g.media, page: 1,
                        title: Lampa.Lang.translate('title_' + cur) + ' - ' + g.title });
                });
                var row = sec.find('.mobui-fav__row');
                g.list.slice(0, 20).forEach(function (data) {
                    var el = self.card(data);
                    if (el) row.append(el);
                });
                body.append(sec);
            });

            scroll.append(body);
            // Карточки грузят постер, когда «видны»
            cards.forEach(function (c) { try { c.visible(); } catch (e) { } });
        };

        // «Обновить»: иконка крутится, пока идёт загрузка. С аккаунтом CUB — забираем закладки
        // с сервера (механизм Lampa), без него — просто перечитываем списки. Не меньше 0,6 с,
        // чтобы было видно, что нажатие сработало
        this.refresh = function (btn) {
            if (btn.hasClass('mobui-busy')) return;
            btn.addClass('mobui-busy');
            var t0 = Date.now(), done = false;
            var finish = function () {
                if (done) return;
                done = true;
                setTimeout(function () { btn.removeClass('mobui-busy'); self.build(); }, Math.max(0, 600 - (Date.now() - t0)));
            };
            try {
                var A = Lampa.Account;
                if (A && A.Permit && A.Permit.sync && A.Bookmarks && typeof A.Bookmarks.update === 'function') {
                    A.Bookmarks.update(finish);
                    setTimeout(finish, 10000);
                    return;
                }
            } catch (e) { }
            finish();
        };

        this.card = function (raw) {
            var data = $.extend(true, {}, raw);
            var opened = 0;
            var open = function () {
                if (Date.now() - opened < 800) return;
                opened = Date.now();
                Lampa.Activity.push({ url: data.url || '', component: 'full', id: data.id, method: isSeries(data) ? 'tv' : 'movie', card: data, source: data.source || 'tmdb' });
            };
            data.params = { emit: { onEnter: open } };
            try {
                var c = Lampa.Maker.make('Card', data);
                c.create();
                cards.push(c);
                var el = c.render(true);
                // На телефоне Lampa сама нажатие в hover:enter не превращает — слушаем клик
                // (долгое нажатие с меню Lampa работает через CardPress)
                el.addEventListener('click', function () { open(); });
                return el;
            } catch (e) { return null; }
        };

        this.start = function () {
            // Вернулись на страницу (из «Все» или карточки) — списки могли измениться
            if (this.started) this.build();
            this.started = true;
            var Nav = window.Navigator && window.Navigator.canmove ? window.Navigator : (Lampa.Navigator || null);
            var mv = function (d) { try { if (Nav && Nav.canmove(d)) { Nav.move(d); return true; } } catch (e) { } return false; };
            Lampa.Controller.add('content', {
                link: this,
                toggle: function () {
                    Lampa.Controller.collectionSet(scroll.render());
                    Lampa.Controller.collectionFocus(false, scroll.render());
                },
                up: function () { if (!mv('up')) Lampa.Controller.toggle('head'); },
                down: function () { mv('down'); },
                left: function () { if (!mv('left')) Lampa.Controller.toggle('menu'); },
                right: function () { mv('right'); },
                back: function () { Lampa.Activity.backward(); }
            });
            Lampa.Controller.toggle('content');
        };

        this.pause = function () { };
        this.stop = function () { };
        this.render = function () { return html; };
        this.destroy = function () {
            this.clear();
            try { scroll.destroy(); } catch (e) { }
            html.remove();
        };
    }

    var Favorites = {
        init: function () {
            if (!Lampa.Maker || !Lampa.Maker.make || !Lampa.Component || !Lampa.Scroll) return;
            // Страница «Избранное» Lampa (из меню, таба, «Назад») открывается внутри Lampa, мимо
            // Lampa.Activity.push, — поэтому подменяем сам компонент bookmarks на наш
            Lampa.Component.add('bookmarks', FavPage);
            Lampa.Component.add('mobui_favorites', FavPage);

        }
    };

    var CardPress = {
        init: function () {
            var timer, card = null, sx = 0, sy = 0;
            var opt = { capture: true, passive: true };

            var release = function () {
                clearTimeout(timer);
                if (card) card.classList.remove('mobui-press');
                card = null;
            };

            // Серии онлайна: своё долгое нажатие. Lampa отменяет его на любом touchmove,
            // а iOS шлёт их даже от дрожания пальца — меню открывалось через раз
            var lp = null, lpEl = null, eatClick = 0;
            var lpClear = function () { clearTimeout(lp); lp = null; lpEl = null; };
            window.addEventListener('click', function (e) {
                if (Date.now() - eatClick > 800) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);

            document.addEventListener('touchstart', function (e) {
                lpClear();
                var ep = e.target && e.target.closest && e.target.closest('.online-prestige.mobui-ep.selector');
                if (ep) {
                    lpEl = ep;
                    lp = setTimeout(function () {
                        if (!lpEl) return;
                        var el = lpEl;
                        lpClear();
                        el.long_time = Date.now() + 2000; // родной таймер Lampa не сработает повторно
                        eatClick = Date.now();
                        var ev = document.createEvent('Event');
                        ev.initEvent('hover:long', false, true);
                        el.dispatchEvent(ev);
                    }, 550);
                }
                release();
                var t = e.target && e.target.closest && e.target.closest('.card, .mobui-ep');
                var p = e.touches && e.touches[0];
                if (!t || !p) return;
                sx = p.clientX; sy = p.clientY;
                timer = setTimeout(function () { card = t; t.classList.add('mobui-press'); }, 200);
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (p && (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10)) { release(); lpClear(); }
            }, opt);

            document.addEventListener('touchend', function () { release(); lpClear(); }, opt);
            document.addEventListener('touchcancel', function () { release(); lpClear(); }, opt);
        }
    };

    // Защита от ложных нажатий при прокрутке. iOS отдаёт click, если палец почти
    // не сдвинулся, а также когда касанием останавливают инерцию прокрутки — и карточка
    // открывается сама. Гасим такой click до того, как его увидит Lampa:
    //  - палец за касание сдвинулся больше чем на 10px;
    //  - касание пришлось на прокрутку, которая ещё идёт (инерция), или сразу после свайпа
    var TapGuard = {
        init: function () {
            var sx = 0, sy = 0, moved = false, block = false;
            var lastScroll = 0, lastSwipe = 0, touchEnd = 0;
            var opt = { capture: true, passive: true };

            document.addEventListener('scroll', function () { lastScroll = Date.now(); }, opt);

            document.addEventListener('touchstart', function (e) {
                var p = e.touches && e.touches[0];
                if (!p) return;
                var now = Date.now();
                sx = p.clientX; sy = p.clientY; moved = false;
                block = now - lastScroll < 120 || now - lastSwipe < 300;
            }, opt);

            document.addEventListener('touchmove', function (e) {
                var p = e.touches && e.touches[0];
                if (!p || moved) return;
                if (Math.abs(p.clientX - sx) > 10 || Math.abs(p.clientY - sy) > 10) moved = true;
            }, opt);

            document.addEventListener('touchend', function () {
                touchEnd = Date.now();
                if (moved) { block = true; lastSwipe = touchEnd; }
            }, opt);

            window.addEventListener('click', function (e) {
                if (!block || Date.now() - touchEnd > 700) return;
                // Поля ввода не трогаем: им нужен фокус
                if (e.target && e.target.closest && e.target.closest('input, textarea')) return;
                // Таб-бар и шапка не прокручиваются вместе со страницей, а «прокрутку» перед нажатием
                // часто делает сам плагин (держит страницу на месте) — их нажатие не глушим,
                // иначе таб срабатывал не с первого раза. Свайп по ним самим — по-прежнему не нажатие
                if (!moved && e.target && e.target.closest && e.target.closest('.mobui-tabbar, .mobui-head')) return;
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
            }, true);
        }
    };

