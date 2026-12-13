    /* ------------------------------------------------------------------ */
    /* Цвет страницы под плеером и theme-color                             */
    /* ------------------------------------------------------------------ */

    var StatusBar = {
        // Базовый тёмный фон страницы, пока цвет по картинке ещё не подобран
        color: '#120705',

        init: function () {
            var self = this;
            var head = document.head;

            var theme = head.querySelector('meta[name="theme-color"]');
            if (!theme) {
                theme = document.createElement('meta');
                theme.name = 'theme-color';
                head.appendChild(theme);
            }

            var lock = function () {
                // Во время проигрывания — чёрный; иначе цвет фона страницы, если его удалось подобрать, иначе базовый
                var c = document.documentElement.classList.contains('mobui-player-black') ? '#000000' : (Bg.color || self.color);
                if (theme.getAttribute('content') !== c) theme.setAttribute('content', c);
            };

            lock();

            // Фон Lampa перекрашивает theme-color под картинку — возвращаем свой
            if (window.MutationObserver) new MutationObserver(lock).observe(theme, { attributes: true, attributeFilter: ['content'] });

            this.lockTheme = lock;

            document.documentElement.style.backgroundColor = self.color;
        },

        // Плеер открыт: поля вокруг видео чёрные. Lampa после шторок оставляет
        // там цвет страницы/шторки — класс на <html> и !important в CSS это перекрывают
        player: function (open) {
            var root = document.documentElement;
            root.classList.toggle('mobui-player-black', !!open);
            // Фон страницы держит модуль фона (инлайн с !important) — перекрашиваем через него
            if (Bg.color) Bg.paint();
            else {
                root.style.setProperty('background-color', open ? '#000' : this.color, 'important');
                if (document.body) document.body.style.setProperty('background-color', open ? '#000' : this.color, 'important');
            }
            if (this.lockTheme) this.lockTheme();
        }
    };

