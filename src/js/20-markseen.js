    /* ------------------------------------------------------------------ */
    /* Ручная отметка «просмотрено» в онлайне Lampac                       */
    /* ------------------------------------------------------------------ */

    // Lampac ставит один и тот же значок и при запуске серии, и по пункту меню «Отметить»,
    // поэтому значок мы не учитываем (epState). Чтобы ручная отметка всё же работала,
    // переносим её на шкалу Lampa: «Отметить» — 100%, «Снять отметку» — 0%
    var MarkSeen = {
        last: null,
        init: function () {
            var self = this;
            var remember = function (e) {
                var el = e.target && e.target.closest ? e.target.closest('.online-prestige') : null;
                if (el) self.last = el;
            };
            ['touchstart', 'mousedown', 'hover:long', 'hover:focus'].forEach(function (n) {
                document.addEventListener(n, remember, true);
            });

            var show = Lampa.Select.show;
            Lampa.Select.show = function (params) {
                try {
                    var items = (params && params.items) || [];
                    var lampac = items.some(function (a) { return a && a.mark; }) && items.some(function (a) { return a && a.unmark; });
                    if (lampac && typeof params.onSelect === 'function' && self.last) {
                        var target = self.last, orig = params.onSelect;
                        params.onSelect = function (a) {
                            var r = orig.apply(this, arguments);
                            try { if (a && (a.mark || a.unmark)) self.apply(target, !!a.mark); } catch (e) { }
                            return r;
                        };
                    }
                } catch (e) { }
                return show.apply(this, arguments);
            };
        },

        apply: function (el, on) {
            var hash = $(el).find('.time-line').first().attr('data-hash');
            if (!hash) return;
            var v = Lampa.Timeline.view(hash) || {};
            var dur = v.duration || 0;
            Lampa.Timeline.update({ hash: hash, percent: on ? 100 : 0, time: on ? dur : 0, duration: dur });
        }
    };

