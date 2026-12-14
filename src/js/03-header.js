    /* ------------------------------------------------------------------ */
    /* Шапка                                                               */
    /* ------------------------------------------------------------------ */

    var Header = {
        el: null,
        init: function () {
            var self = this;

            // Шапка по макету «lampa-new-way» (кадр 2560): слева меню и «Назад», рядом название
            // раздела; справа поиск, уведомления, настройки, полный экран и профиль
            this.el = $(
                '<div class="mobui-head fd-head">' +
                    '<div class="mobui-head__leading">' +
                        '<div class="fd-pill fd-head__nav">' +
                            '<div class="selector fd-hbtn mobui-head__menu">' + icon('fd-menu') + '</div>' +
                            '<i class="fd-pill__div"></i>' +
                            '<div class="selector fd-hbtn fd-hbtn--text fd-head__back">' + icon('fd-back') + '<span>' + esc(t('back')) + '</span></div>' +
                        '</div>' +
                        '<div class="mobui-head__titles"><div class="mobui-head__title"></div><div class="mobui-head__sub"></div></div>' +
                    '</div>' +
                    '<div class="fd-pill mobui-head__actions">' +
                        '<div class="selector fd-hbtn fd-head__search">' + icon('fd-search') + '</div>' +
                        '<div class="selector fd-hbtn mobui-head__bell">' + icon('fd-bell') + '</div>' +
                        '<div class="selector fd-hbtn fd-head__settings">' + icon('fd-bolt') + '</div>' +
                        '<div class="selector fd-hbtn fd-head__full">' + icon('fd-maximize') + '</div>' +
                        '<div class="selector mobui-avatar mobui-head__avatar"></div>' +
                    '</div>' +
                '</div>'
            );

            $('.head').append(this.el);

            this.el.find('.mobui-head__menu').on('hover:enter', function () { Drawer.open(); });
            this.el.find('.fd-head__back').on('hover:enter', function () { Lampa.Controller.back(); });
            this.el.find('.fd-head__search').on('hover:enter', function () { TabBar.go('search'); });
            this.el.find('.mobui-head__bell').on('hover:enter', function () { Notify.open(); });
            this.el.find('.fd-head__settings').on('hover:enter', function () { TabBar.go('settings'); });
            this.el.find('.fd-head__full').on('hover:enter', function () {
                var d = document, el = d.documentElement;
                try {
                    if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
                    else (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
                } catch (e) { }
            });
            this.el.find('.mobui-head__avatar').on('hover:enter', function () {
                var p = $('.head .open--profile');
                if (p.length) p.trigger('hover:enter');
                else Lampa.Controller.toggle('settings');
            });

            var title = $('.head .head__title');
            var sync = function () { self.setTitle(title.text()); };

            if (title.length && window.MutationObserver) {
                new MutationObserver(sync).observe(title[0], { childList: true, characterData: true, subtree: true });
            }

            sync();

            // На главной «Назад» не нужна — возвращаться некуда: прячем кнопку вместе с разделителем
            var main = function () {
                var a = null;
                try { a = Lampa.Activity.active(); } catch (e) { }
                self.el.toggleClass('fd-head--main', !!(a && a.component === 'main'));
            };
            Lampa.Listener.follow('activity', function (e) { if (e.type === 'start') main(); });
            new MutationObserver(main).observe(title[0] || document.body, { childList: true, characterData: true, subtree: true });
            main();

            this.updateProfile();
            this.updateBell();

            setInterval(function () { self.updateBell(); }, 10000);
        },
        // Подзаголовок под названием раздела — на странице онлайна там название фильма
        setSub: function (text) {
            this.el.find('.mobui-head__sub').text(text || '');
            this.el.toggleClass('mobui-head--sub', !!text);
        },
        setTitle: function (text) {
            text = (text || '').split(' - ')[0].trim();
            this.el.find('.mobui-head__title').text(text);
        },
        profileName: function () {
            var custom = Lampa.Storage.get('mobui_profile_name', '');
            if (custom) return custom;

            var acc = Lampa.Storage.get('account', '{}') || {};
            if (acc.profile && acc.profile.name) return acc.profile.name;
            if (acc.email) return acc.email.split('@')[0];

            return 'Lampa';
        },
        updateProfile: function () {
            var active = Profiles.active();
            var name = active && active.name ? String(active.name) : this.profileName();
            $('.mobui-avatar').not('.mobui-profiles__avatar').each(function () {
                Profiles.paint($(this), active && active.avatar, name);
            });
            $('.mobui-profile__name').text(name);
        },
        updateBell: function () {
            var count = 0;
            try { count = Feed.unread(); } catch (e) { }
            var bell = this.el.find('.mobui-head__bell').toggleClass('has-new', count > 0);

            // Вырез под точку: маску снимаем с иконки целиком, а не прячем круг в ней —
            // иначе браузер может не перерисовать маску и колокольчик остаётся «надкушенным»
            var g = bell.find('[mask], [data-mask]');
            g.each(function () {
                if (!this.getAttribute('data-mask')) this.setAttribute('data-mask', this.getAttribute('mask'));
                if (count > 0) this.setAttribute('mask', this.getAttribute('data-mask'));
                else this.removeAttribute('mask');
            });
        }
    };

