    /* ------------------------------------------------------------------ */
    /* Шапка                                                               */
    /* ------------------------------------------------------------------ */

    var Header = {
        el: null,
        init: function () {
            var self = this;

            this.el = $(
                '<div class="mobui-head">' +
                    '<div class="mobui-head__leading">' +
                        '<div class="mobui-head__menu">' + icon('menu') + '</div>' +
                        '<div class="mobui-head__titles"><div class="mobui-head__title"></div><div class="mobui-head__sub"></div></div>' +
                    '</div>' +
                    '<div class="mobui-head__actions">' +
                        '<div class="mobui-head__bell">' + icon('bell-dot') + '</div>' +
                        '<div class="mobui-avatar mobui-head__avatar"></div>' +
                    '</div>' +
                '</div>'
            );

            $('.head').append(this.el);

            onTap(this.el.find('.mobui-head__menu'), function () { Drawer.open(); });
            onTap(this.el.find('.mobui-head__bell'), function () { Notify.open(); });
            onTap(this.el.find('.mobui-head__avatar'), function () { Lampa.Controller.toggle('settings'); });

            var title = $('.head .head__title');
            var sync = function () { self.setTitle(title.text()); };

            if (title.length && window.MutationObserver) {
                new MutationObserver(sync).observe(title[0], { childList: true, characterData: true, subtree: true });
            }

            sync();
            this.updateProfile();
            this.updateBell();

            setInterval(function () { self.updateBell(); }, 10000);
            window.addEventListener('resize', function () { self.fitTitle(); });
            setTimeout(function () { self.fitTitle(); }, 300);
        },
        // Подзаголовок под названием раздела — на странице онлайна там название фильма
        setSub: function (text) {
            this.el.find('.mobui-head__sub').text(text || '');
            this.el.toggleClass('mobui-head--sub', !!text);
        },
        setTitle: function (text) {
            text = (text || '').split(' - ')[0].trim();
            this.el.find('.mobui-head__title').text(text);
            this.fitTitle();
        },
        // Длинное название раздела («Історія переглядів») не обрезаем сразу: сначала уменьшаем
        // шрифт до 18px, и только если и так не влезает — многоточие
        fitTitle: function () {
            var el = this.el && this.el.find('.mobui-head__title')[0];
            if (!el) return;
            var size = 24;
            el.style.fontSize = '';
            el.style.lineHeight = '';
            if (!el.clientWidth) return;
            while (el.scrollWidth > el.clientWidth + 1 && size > 18) {
                size -= 1;
                el.style.fontSize = size + 'px';
                el.style.lineHeight = '32px';
            }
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

            // Вырез под точку: iOS не перерисовывает маску, если просто спрятать круг в ней,
            // и колокольчик оставался «надкушенным». Поэтому маску снимаем с иконки целиком
            var g = bell.find('[mask], [data-mask]');
            g.each(function () {
                if (!this.getAttribute('data-mask')) this.setAttribute('data-mask', this.getAttribute('mask'));
                if (count > 0) this.setAttribute('mask', this.getAttribute('data-mask'));
                else this.removeAttribute('mask');
            });
        }
    };

