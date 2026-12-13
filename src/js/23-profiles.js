    /* ------------------------------------------------------------------ */
    /* Профили других плагинов в боковом меню                              */
    /* ------------------------------------------------------------------ */

    // Fluidity не делает свои профили, а даёт место, куда их встраивают другие плагины:
    // контейнер #fluidity-profiles в шапке бокового меню и window.Fluidity.profiles.
    //
    //   Fluidity.profiles.register({
    //       id: 'my-profiles',                         // имя вашего плагина
    //       list: function () { return [               // профили, вызывается при каждом показе
    //           { id: 1, name: 'Мама', avatar: 'https://…/1.png', active: true },
    //           { id: 2, name: 'Діти' }
    //       ]; },
    //       select: function (profile) { … },          // человек выбрал профиль
    //       add: function () { … }                     // необязательно: кнопка «+»
    //   });
    //   Fluidity.profiles.update();                    // список или активный профиль изменились
    //
    // Плагин загрузился раньше Fluidity — кладите описание в очередь:
    //   (window.fluidity_profiles = window.fluidity_profiles || []).push({ … });
    // и/или ждите Lampa.Listener.follow('fluidity', e => e.type === 'ready').
    // Можно и просто вставить свою разметку в #fluidity-profiles — тогда строка с именем скрывается
    var Profiles = {
        SLOT: 'fluidity-profiles',
        providers: [],

        init: function () {
            var self = this;
            var api = {
                slot: this.SLOT,
                register: function (p) { return self.register(p); },
                unregister: function (id) { self.unregister(id); },
                update: function () { self.update(); },
                active: function () { return self.active(); }
            };
            window.Fluidity = window.Fluidity || {};
            window.Fluidity.version = VERSION;
            window.Fluidity.profiles = api;

            var queue = window.fluidity_profiles;
            window.fluidity_profiles = { push: function (p) { self.register(p); } };
            if (queue && queue.length) for (var i = 0; i < queue.length; i++) this.register(queue[i]);

            // Свою разметку вставили прямо в контейнер — прячем строку с именем
            var slot = document.getElementById(this.SLOT);
            if (slot && window.MutationObserver) new MutationObserver(function () { self.layout(); }).observe(slot, { childList: true });

            var demo = Lampa.Storage.get('mobui_demo_profiles', 'false');
            if (demo === true || demo === 'true') this.demo(true);

            this.render();
            try { Lampa.Listener.send('fluidity', { type: 'ready', api: window.Fluidity }); } catch (e) { }
        },

        // Тестовые профили из настроек («Для тестов»): посмотреть ряд без плагина профилей.
        // Ничего не сохраняют, кроме того, какой из них выбран
        demo: function (enable) {
            if (!enable) { this.unregister('fluidity-demo'); return; }
            var names = ['Анна', 'Богдан', 'Вікторія', 'Гліб', 'Дарина', 'Євген', 'Женя', 'Зоряна'];
            this.register({
                id: 'fluidity-demo',
                list: function () {
                    var cur = +Lampa.Storage.get('mobui_demo_profile', '1') || 1;
                    return names.map(function (n, i) { return { id: i + 1, name: n, active: cur === i + 1 }; });
                },
                select: function (prof) { Lampa.Storage.set('mobui_demo_profile', String(prof.id)); },
                add: function () { try { Toast.show(t('demo_prof_add'), 'plus'); } catch (e) { } }
            });
        },

        register: function (p) {
            if (!p || typeof p.list !== 'function') return false;
            this.unregister(p.id);
            this.providers.push(p);
            this.update();
            return true;
        },

        unregister: function (id) {
            if (id === undefined) return;
            this.providers = this.providers.filter(function (x) { return x.id !== id; });
            this.update();
        },

        update: function () {
            this.render();
            try { Header.updateProfile(); } catch (e) { }
        },

        // Последний подключённый плагин главный — профили двух плагинов сразу не смешиваем
        provider: function () { return this.providers[this.providers.length - 1] || null; },

        list: function () {
            var p = this.provider();
            if (!p) return [];
            var list = [];
            try { list = p.list() || []; } catch (e) { console.error('Fluidity', 'profiles list error', e); }
            return Array.isArray(list) ? list.filter(function (x) { return x && (x.name || x.id !== undefined); }) : [];
        },

        active: function () {
            var list = this.list();
            for (var i = 0; i < list.length; i++) if (list[i].active) return list[i];
            return null;
        },

        // Аватар: картинка, если есть, иначе первая буква имени
        paint: function (el, avatar, name) {
            el.empty().removeClass('mobui-avatar--img');
            if (avatar) {
                var img = $('<img alt="" />');
                img.on('error', function () { el.removeClass('mobui-avatar--img').text(String(name || '?').charAt(0).toUpperCase()); $(this).remove(); });
                img.attr('src', avatar);
                el.addClass('mobui-avatar--img').append(img);
            }
            else el.text(String(name || '?').charAt(0).toUpperCase());
        },

        render: function () {
            var slot = $('#' + this.SLOT);
            if (!slot.length) return;
            var self = this;
            var p = this.provider();
            var list = this.list();

            slot.children('.mobui-profiles__box').remove();

            if (p && list.length) {
                var box = $('<div class="mobui-profiles__box"><div class="mobui-profiles__title"></div></div>');
                box.find('.mobui-profiles__title').text(t('profiles'));
                var row = $('<div class="mobui-profiles__row"></div>');
                list.forEach(function (prof) {
                    var item = $('<div class="mobui-profiles__item"><div class="mobui-profiles__pic"><div class="mobui-avatar mobui-profiles__avatar"></div></div><div class="mobui-profiles__name"></div></div>');
                    self.paint(item.find('.mobui-profiles__avatar'), prof.avatar, prof.name);
                    // Активный — зелёная галочка в вырезе аватарки, как в макете
                    if (prof.active) item.find('.mobui-profiles__pic').append('<div class="mobui-profiles__check">' + icon('profile-check') + '</div>');
                    item.find('.mobui-profiles__name').text(prof.name || '');
                    item.toggleClass('active', !!prof.active);
                    onTap(item, function () {
                        try { Drawer.close(); } catch (e) { }
                        setTimeout(function () {
                            try { if (typeof p.select === 'function') p.select(prof); } catch (e) { console.error('Fluidity', 'profile select error', e); }
                            self.update();
                        }, 50);
                    });
                    row.append(item);
                });
                if (typeof p.add === 'function') {
                    var add = $('<div class="mobui-profiles__item mobui-profiles__item--add"><div class="mobui-profiles__pic"><div class="mobui-profiles__add">' + icon('profile-add') + '</div></div><div class="mobui-profiles__name"></div></div>');
                    add.find('.mobui-profiles__name').text(t('profile_add'));
                    onTap(add, function () {
                        try { Drawer.close(); } catch (e) { }
                        setTimeout(function () { try { p.add(); } catch (e) { } }, 50);
                    });
                    row.append(add);
                }
                slot.append(box.append(row));
            }

            this.layout();
        },

        // Есть что-то в контейнере — он вместо строки с именем
        layout: function () {
            var slot = $('#' + this.SLOT);
            var busy = slot.children().length > 0;
            slot.toggleClass('mobui-profiles--on', busy);
            slot.siblings('.mobui-profile').toggle(!busy);
        }
    };

    // Вид верха страницы онлайна: cover — кадр с логотипом, full — постер на всю ширину,
    // trailer — трейлер YouTube. Раньше был переключатель «Трейлер в онлайне» — учитываем его
    // Стеклянная шапка — пока на экране страница онлайна с постером на всю ширину. Решаем по
    // активной странице, а не по каждой открытой: раньше прежняя страница онлайна в истории
    // выключала стекло, а текущая включала — шапка мигала
