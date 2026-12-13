    /* ------------------------------------------------------------------ */
    /* Запуск                                                              */
    /* ------------------------------------------------------------------ */

    // Fluidity Desktop работает только на компьютере. Настоящий телефон определяем до того,
    // как подменим проверку Lampa (см. boot): после подмены Lampa везде считает экран телефонным
    var REAL_PHONE = null;
    function realPhone() {
        if (REAL_PHONE === null) {
            var m = false;
            try { m = Lampa.Platform.screen('mobile'); } catch (e) { }
            REAL_PHONE = !!(m || (window.innerWidth <= 600 && ('ontouchstart' in window)));
        }
        return REAL_PHONE;
    }
    // Модули Fluidity спрашивают «это телефонный вид?» — на компьютере с плагином ответ «да»
    function isMobile() { return !realPhone(); }

    function start() {
        if (window.fldesk_started) return;
        window.fldesk_started = true;

        Lampa.Manifest && Lampa.Manifest.plugins && Lampa.Manifest.plugins.push && Lampa.Manifest.plugins.push({ type: 'other', name: 'Fluidity Desktop', version: VERSION });

        if (realPhone()) {
            console.log('Fluidity Desktop', 'phone screen, skip');
            return;
        }

        $('head').append('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Roboto+Mono:wght@400;500;700&display=swap">');
        $('head').append('<style id="mobui-style">' + CSS + '</style>');

        document.body.classList.add('mobui');
        Wheel.scale();

        // Z01 в «новом» виде рисует серии своей разметкой (mo-tile), которую наша страница онлайна
        // не понимает. Пока работает Fluidity, Z01 читает «классический» вид — сохранённую
        // настройку не трогаем: без Fluidity у него снова будет свой новый вид
        try {
            var sget = Lampa.Storage.get;
            Lampa.Storage.get = function (name) {
                if (name === 'z01_ui_mode') return 'classic';
                return sget.apply(this, arguments);
            };
        } catch (e) { }

        Continue.register();

        StatusBar.init();

        // Встроенный плеер Lampa: наши шапка и табы над ним не нужны
        try {
            var setOpen = function (open) {
                var was = document.body.classList.contains('mobui-player-open');
                document.body.classList.toggle('mobui-player-open', !!open);
                try { StatusBar.player(open); } catch (e) { }
                // Вышли из плеера (часто уже в другой ориентации) — пересчитать раскладку страницы,
                // иначе трейлер остаётся с отступом, посчитанным для повёрнутого экрана
                if (was && !open) [0, 300, 800].forEach(function (ms) {
                    setTimeout(function () { try { window.dispatchEvent(new Event('resize')); } catch (e) { } }, ms);
                });
            };
            var syncPlayer = function () {
                var open = false;
                try { open = Lampa.Player.opened(); } catch (e) { }
                setOpen(open);
            };
            Lampa.Player.listener.follow('start', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('ready', function () { setOpen(true); Pip.enable(); });
            Lampa.Player.listener.follow('destroy', function () { setTimeout(syncPlayer, 0); });
        } catch (e) { }

        var parts = [TapGuard, MainScroll, CardPress, MarkSeen, Autoplay, Favorites, SelectBox, PersonRow, Bg, Header, Notify, TabBar, Drawer, Profiles, Quality, Feed, Cards, Hero, Settings, Search, RelSource, CardActions, TapWatch, Online, Kino, TrailerMute, Wheel, Rows];

        parts.forEach(function (part) {
            try { part.init(); }
            catch (e) { console.error('Fluidity Desktop', 'init error', e); }
        });

        console.log('Fluidity Desktop', 'started', VERSION);
    }


    function boot() {
        if (!window.Lampa || !Lampa.Listener) return setTimeout(boot, 200);

        // На компьютере Lampa должна вести себя как на телефоне (обычная прокрутка колесом и полосой
        // вместо «телевизионной», те же шторки) — на этом построены все модули Fluidity
        try {
            if (!realPhone() && !window.fldesk_patched && localStorage.getItem('fldesk_native') !== '1') {
                window.fldesk_patched = true;
                var scr = Lampa.Platform.screen;
                Lampa.Platform.screen = function (need) {
                    if (need === 'tv') return false;
                    if (need === 'mobile') return true;
                    return scr.apply(this, arguments);
                };
                $('body').addClass('true--mobile touch-device');
            }
        } catch (e) { }

        try {
            if (isMobile()) {
                // Тёмный цвет фона сразу при загрузке: iOS красит им область статус-бара
                document.documentElement.style.backgroundColor = StatusBar.color;
                if (document.body) document.body.style.backgroundColor = StatusBar.color;
                StatusBar.fixGap();
                Continue.register();
            }
        } catch (e) { }

        if (window.appready) start();
        else {
            Lampa.Listener.follow('app', function (e) {
                if (e.type === 'ready') start();
            });
        }
    }

    boot();
})();
