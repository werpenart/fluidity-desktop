    /* ------------------------------------------------------------------ */
    /* Нижняя панель                                                       */
    /* ------------------------------------------------------------------ */

    var TabBar = {
        el: null,
        init: function () {
            var self = this;
            var tabs = [
                { id: 'main', icon: 'tab-home', label: Lampa.Lang.translate('title_main') },
                { id: 'search', icon: 'tab-search', label: Lampa.Lang.translate('search') },
                { id: 'favorite', icon: 'tab-bookmark', label: Lampa.Lang.translate('settings_input_links') },
                { id: 'settings', icon: 'tab-settings', label: Lampa.Lang.translate('menu_settings') }
            ];

            this.el = $('<div class="mobui-tabbar"><div class="mobui-tabbar__back">' + icon('chevron-left') + '</div><div class="mobui-tabbar__tabs"></div></div>');

            // Белая «пилюля» активного таба — отдельный слой, который плавно переезжает к нажатому табу
            this.el.find('.mobui-tabbar__tabs').append('<div class="mobui-tabbar__pill"></div>');
            tabs.forEach(function (tab) {
                var item = $('<div class="mobui-tab" data-tab="' + tab.id + '"><div class="mobui-tab__icon">' + icon(tab.icon) + '</div><div class="mobui-tab__label">' + esc(tab.label) + '</div></div>');
                // Пилюля едет сразу по нажатию, не дожидаясь, пока страница соберётся
                onTap(item, function () { self.mark(tab.id); self.go(tab.id); });
                self.el.find('.mobui-tabbar__tabs').append(item);
            });
            $(window).on('resize orientationchange', function () { setTimeout(function () { self.pill(); }, 50); });

            onTap(this.el.find('.mobui-tabbar__back'), function () { Lampa.Controller.back(); });

            $('body').append(this.el);

            Lampa.Listener.follow('activity', function (e) {
                if (e.type === 'start' || e.type === 'archive' || e.type === 'destroy') setTimeout(function () { self.update(); }, 50);
            });

            if (Lampa.Controller.listener) {
                Lampa.Controller.listener.follow('toggle', function () { setTimeout(function () { self.update(); }, 50); });
            }

            this.update();
        },
        // Закрывает всё, что открыто поверх страниц: меню, уведомления, поиск, настройки,
        // «Расширения», модальные окна. Идём «назад», пока не вернёмся к контенту
        closeOverlays: function () {
            Drawer.close(true);
            Notify.close(true);

            if ($('body').hasClass('search--open')) {
                try { Lampa.Search.close(); } catch (e) { }
            }

            for (var guard = 0; guard < 8; guard++) {
                var name = this.controller();
                if (!name || name === 'content' || name === 'head' || name.indexOf('mobui_') === 0) break;

                Lampa.Controller.back();
            }

            if (this.controller() !== 'content') Lampa.Controller.toggle('content');
        },
        controller: function () {
            try { return (Lampa.Controller.enabled() || {}).name || ''; }
            catch (e) { return ''; }
        },
        // Открыто что-то поверх страниц (окно Lampa, «Расширения» и т.п.)
        overlay: function () {
            var name = this.controller();
            return !!name && ['content', 'head', 'menu', 'mobui_drawer', 'mobui_sheet'].indexOf(name) < 0;
        },
        go: function (id) {
            if (id === 'search') {
                if ($('body').hasClass('search--open')) return;
                this.closeOverlays();
                Lampa.Search.open();
                return;
            }

            if (id === 'settings') {
                if ($('body').hasClass('settings--open')) return;
                this.closeOverlays();
                Lampa.Controller.toggle('settings');
                return;
            }

            var act = Lampa.Activity.active();
            var onMain = id === 'main' && act && act.component === 'main' && !$('body').hasClass('search--open') && !this.overlay();
            // Главная уже открыта под поиском или настройками — закрываем их и показываем её,
            // а не собираем главную заново (из-за этого возврат из поиска дёргался)
            var underOverlay = id === 'main' && act && act.component === 'main' && !onMain;

            this.closeOverlays();

            if (underOverlay) {
                var page = act.activity && act.activity.render ? $(act.activity.render()) : $();
                page.removeClass('mobui-reveal');
                if (page[0]) void page[0].offsetWidth;
                page.addClass('mobui-reveal');
                setTimeout(function () { page.removeClass('mobui-reveal'); }, 300);
                this.update();
                return;
            }

            // Уже на главной — не пересоздаём её, а просто поднимаемся наверх
            if (onMain) {
                var scroller = $('.activity--active .activity__body .scroll').eq(0)[0];
                if (scroller) {
                    try { scroller.scrollTo({ top: 0, behavior: 'smooth' }); }
                    catch (e) { MainScroll.set(scroller, 0); }
                }
                return;
            }

            var item = $('.menu .menu__item[data-action="' + id + '"]').eq(0);

            if (item.length) item.trigger('hover:enter');
            else if (id === 'main') {
                Lampa.Activity.push({ url: '', title: Lampa.Lang.translate('title_main'), component: 'main', source: Lampa.Storage.field('source') });
            }
        },
        current: function () {
            var body = $('body');
            if (body.hasClass('search--open')) return 'search';
            if (body.hasClass('settings--open')) return 'settings';

            var ctrl = this.controller();
            if (ctrl.indexOf('extensions') === 0 || ctrl.indexOf('settings') === 0) return 'settings';
            if (this.overlay()) return '';

            var act = Lampa.Activity.active();
            var comp = act && act.component;

            if (comp === 'main') return 'main';
            if (comp === 'bookmarks' || comp === 'mobui_favorites' || (comp === 'favorite' && act.type === 'book')) return 'favorite';

            return '';
        },
        update: function () {
            var cur = this.current();
            var body = $('body');

            // Только что нажали таб, а страница ещё собирается — не дёргаем пилюлю назад
            if (this.pending && Date.now() < this.pendingUntil && cur !== this.pending) cur = this.pending;
            else this.pending = '';

            this.el.find('.mobui-tab').each(function () {
                $(this).toggleClass('active', $(this).data('tab') === cur);
            });

            var canBack = body.hasClass('search--open') || body.hasClass('settings--open') || cur !== 'main';
            this.el.toggleClass('with-back', !!canBack);
            this.pill();

            Drawer.markActive();
        },

        mark: function (id) {
            this.pending = id;
            this.pendingUntil = Date.now() + 1500;
            this.el.find('.mobui-tab').each(function () { $(this).toggleClass('active', $(this).data('tab') === id); });
            this.pill();
        },

        pill: function () {
            var pill = this.el && this.el.find('.mobui-tabbar__pill');
            if (!pill || !pill.length) return;
            var tabs = this.el.find('.mobui-tab');
            var i = tabs.index(tabs.filter('.active'));
            if (i < 0) { pill.addClass('mobui-tabbar__pill--off'); return; }
            pill.removeClass('mobui-tabbar__pill--off');
            // Положение — в долях ряда (табы одинаковой ширины), чтобы пилюля сама подстраивалась,
            // пока ряд плавно сужается под выезжающую кнопку «Назад»
            pill[0].style.setProperty('--i', i);
            pill[0].style.setProperty('--n', tabs.length);
        }
    };

