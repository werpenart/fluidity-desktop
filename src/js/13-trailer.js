    /* ------------------------------------------------------------------ */
    /* Трейлер в плеере Lampa: старт без звука («Смотреть трейлер»)        */
    /* ------------------------------------------------------------------ */

    // Плеер Lampa запускает YouTube со звуком — iPhone такое без нажатия на само видео не пускает,
    // и Lampa просит нажать Play. Без звука iOS запускает ролик сам. Поэтому для нашей кнопки
    // «Смотреть трейлер» просим у моста YouTube в Lampa (youtube.html) старт без звука,
    // а поверх плеера — кнопка «Включить звук». Мост лежит на том же сервере, что и Lampa,
    // поэтому до его плеера можно дотянуться напрямую
    var TrailerMute = {
        armed: 0,
        frame: null,
        btn: null,

        play: function (key, title) {
            if (!key) return;
            // На компьютере браузер пускает ролик со звуком сразу после нажатия — старт без звука
            // и кнопка «Включить звук» (нужные только iPhone) не используются
            Lampa.Player.play({ title: title || '', url: 'https://www.youtube.com/watch?v=' + key, youtube: true, id: key });
        },

        sameOrigin: function (url) {
            try { return new URL(url, location.href).origin === location.origin; } catch (e) { return false; }
        },

        // Lampa задаёт адрес моста одной строкой с mute=0 — подменяем на mute=1 только для
        // трейлера, запущенного нашей кнопкой (и только если мост на нашем сервере)
        hook: function (el, url) {
            if (!this.armed || Date.now() - this.armed > 10000) return url;
            if (typeof url !== 'string' || url.indexOf('youtube.html') < 0 || url.indexOf('bridgeId=') < 0) return url;
            if (!this.sameOrigin(url)) { this.armed = 0; return url; }
            this.armed = 0;
            this.frame = el;
            var self = this;
            setTimeout(function () { self.button(); }, 0);
            return url.replace(/([?&])mute=0/, '$1mute=1');
        },

        bridge: function () {
            try { return this.frame && this.frame.contentWindow && this.frame.contentWindow.player; } catch (e) { return null; }
        },

        button: function () {
            var self = this;
            this.drop();
            var btn = $('<div class="mobui-yt-sound">' + icon('volume-x') + '<span></span></div>');
            btn.find('span').text(t('tr_sound'));
            onTap(btn, function () {
                var p = self.bridge();
                try { if (p) { p.unMute(); p.setVolume(100); p.playVideo(); } } catch (e) { }
                self.drop();
            });
            $('body').append(btn);
            this.btn = btn;
        },

        drop: function () {
            if (this.btn) { this.btn.remove(); this.btn = null; }
        },

        init: function () {
            var self = this;
            try {
                var d = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'src');
                if (d && d.set && !HTMLIFrameElement.prototype.mobuiTr) {
                    Object.defineProperty(HTMLIFrameElement.prototype, 'src', {
                        configurable: true,
                        enumerable: d.enumerable,
                        get: d.get,
                        set: function (v) { d.set.call(this, self.armed ? self.hook(this, v) : v); }
                    });
                    HTMLIFrameElement.prototype.mobuiTr = true;
                }
            } catch (e) { }
            try {
                Lampa.Player.listener.follow('destroy', function () { self.drop(); self.frame = null; self.armed = 0; });
            } catch (e) { }
        }
    };

    // Трейлеры фильма: список роликов TMDB в порядке предпочтения и проверка, что ролик
    // можно показать вне YouTube (владелец мог запретить встраивание — ошибка 150/101)
    var Trailers = {
        lists: {},
        found: {},

        lang: function () {
            var v = Lampa.Storage.get('mobui_trailer_lang', 'auto');
            if (v === 'auto' || !v) v = Lampa.Storage.get('language', 'ru') || 'ru';
            return v;
        },

        // Ключи роликов YouTube: сначала на языке трейлеров, потом английские; трейлер > тизер; официальные выше
        list: function (m, cb) {
            var id = (isSeries(m) ? 'tv' : 'movie') + m.id, self = this;
            if (this.lists[id]) return cb(this.lists[id]);
            var lang = this.lang();
            // TMDB отдаёт ролики на языке запроса плюс перечисленные в include_video_language
            var url = (isSeries(m) ? 'tv/' : 'movie/') + m.id + '/videos?include_video_language=' + lang + ',en,null';
            var rank = function (v) {
                var r = 0;
                if (v.iso_639_1 === lang) r += 100;
                else if (v.iso_639_1 === 'en') r += 50;
                if (v.type === 'Trailer') r += 10;
                if (v.official) r += 5;
                return r;
            };
            var fail = function () { cb([]); };
            try {
                Lampa.Api.sources.tmdb.get(url, {}, function (json) {
                    var list = (json.results || []).filter(function (v) { return v.site === 'YouTube' && /trailer|teaser/i.test(v.type || ''); });
                    list.sort(function (a, b) { return rank(b) - rank(a); });
                    self.lists[id] = list.map(function (v) { return v.key; });
                    cb(self.lists[id]);
                }, fail);
            } catch (e) { fail(); }
        },

        // Первый ролик из списка, который можно встроить, и его длительность. YouTube без ключа
        // длительность не отдаёт — на полсекунды открываем невидимый плеер и спрашиваем его
        probe: function (keys, cb) {
            keys = (keys || []).slice();
            var k = keys.shift();
            if (!k) return cb(null, 0);
            if (this.found[k]) return cb(k, this.found[k]);
            var self = this, origin = encodeURIComponent(location.origin), fin = false;
            var f = $('<iframe referrerpolicy="strict-origin-when-cross-origin" frameborder="0" tabindex="-1" aria-hidden="true"></iframe>');
            f.css({ position: 'fixed', left: '-4000px', top: 0, width: '320px', height: '180px', opacity: 0, pointerEvents: 'none' });
            var end = function (ok, dur) {
                if (fin) return;
                fin = true;
                window.removeEventListener('message', onMsg);
                clearTimeout(timer);
                f.remove();
                if (ok) { self.found[k] = dur; cb(k, dur); }
                else self.probe(keys, cb);
            };
            var onMsg = function (e) {
                if (!f[0] || e.source !== f[0].contentWindow) return;
                var d;
                try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (er) { return; }
                if (d && d.event === 'onError') return end(false);
                var dur = d && d.info && d.info.duration;
                if (dur > 0) end(true, dur);
            };
            // молчит 12 с — считаем, что ролик не годится, пробуем следующий
            var timer = setTimeout(function () { end(false); }, 12000);
            window.addEventListener('message', onMsg);
            f.on('load', function () {
                var ping = function () { try { f[0].contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'mobui-dur' }), '*'); } catch (e) { } };
                ping(); setTimeout(ping, 600); setTimeout(ping, 1800);
            });
            f.attr('src', 'https://www.youtube-nocookie.com/embed/' + k + '?mute=1&playsinline=1&controls=0&enablejsapi=1&origin=' + origin);
            $('body').append(f);
        },

        // «2:36»
        time: function (sec) {
            sec = Math.round(sec || 0);
            if (!sec) return '';
            var h = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60;
            return (h ? h + ':' + pad2(mm) : mm) + ':' + pad2(ss);
        },

        // Ещё не вышел: даты нет (и статус не «вышел») или она позже сегодняшней
        upcoming: function (m, d) {
            d = d || {};
            var date = isSeries(m) ? (d.first_air_date || m.first_air_date) : (d.release_date || m.release_date);
            if (!date) return !!(d.status && d.status !== 'Released' && d.status !== 'Returning Series' && d.status !== 'Ended' && d.status !== 'Canceled');
            var t = new Date(date + 'T00:00:00').getTime();
            return !isNaN(t) && t > Date.now();
        }
    };

