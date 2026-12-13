    /* ------------------------------------------------------------------ */
    /* Ряды: стрелки для мыши (макет, Frame 176/188)                       */
    /* ------------------------------------------------------------------ */

    // Ряд листает сама Lampa (пульт, наведение мышью). Для мыши добавляем колесо по карточке
    // и стрелки: появляются, когда мышь над рядом и есть куда листать;
    // нажатие — фокус на соседнюю карточку, ряд доезжает до неё (как от пульта)
    var Rows = {
        init: function () {
            var self = this;
            setInterval(function () { self.scan(); }, 500);
            $(window).on('resize', function () { self.scan(); });
            this.wheel();
        },

        // Колесо мыши на главной: над рядом — листает этот ряд вбок (щелчок — одна карточка),
        // над слайдером, заголовками и промежутками — плавно крутит страницу, как на сайте.
        // Ничего не «прилипает» и фокус не прыгает. Пульт и клавиши — как раньше, через фокус
        wheel: function () {
            var self = this;
            var mainOf = function (t) {
                var a = t && t.closest ? t.closest('.activity--active') : null;
                if (!a) return null;
                var act = Lampa.Activity.active();
                if (!act || act.component !== 'main') return null;
                return a.querySelector('.activity__body > div > .scroll');
            };
            // Lampa ловит колесо старым событием mousewheel — на главной не пускаем
            document.addEventListener('mousewheel', function (e) {
                if (mainOf(e.target)) e.stopPropagation();
            }, true);
            document.addEventListener('wheel', function (e) {
                var main = mainOf(e.target);
                if (!main) return;
                e.preventDefault();
                e.stopPropagation();
                var k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
                var dx = e.deltaX * k, dy = e.deltaY * k;
                if (e.shiftKey && !dx) { dx = dy; dy = 0; }
                var row = e.target.closest('.items-line .scroll--horizontal');
                if (row) {
                    // над рядом колесо листает ряд: щелчок колеса — одна карточка, тачпад — плавно
                    var d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
                    if (!d) return;
                    if (Math.abs(d) >= 50 && e.deltaMode !== 0 || Math.abs(d) >= 50 && Math.abs(d) % 1 === 0 && !dx) {
                        var c = $(row).find('.scroll__body').first().children('.card');
                        var w = c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : 300;
                        self.glide(row, (d > 0 ? 1 : -1) * w * Math.max(1, Math.round(Math.abs(d) / 100)), true);
                    }
                    else self.glide(row, d * 1.5, true);
                }
                else if (dy) self.glide(main, dy, false);
            }, { capture: true, passive: false });
        },

        // Плавная прокрутка Lampa-прокрутки (она двигает содержимое сдвигом transform).
        // Цель копится от каждого щелчка, движение догоняет её с мягким торможением
        glide: function (sc, delta, horiz) {
            var self = this;
            var body = sc.querySelector('.scroll__body');
            if (!body) return;
            var st = sc.fdGlide || (sc.fdGlide = { pos: 0, target: 0, raf: 0 });
            // текущий сдвиг — из стиля, который ставят и Lampa, и мы
            var now = function () {
                var m = (body.style.transform || body.style.webkitTransform || '').match(/translate3d\(\s*(-?[\d.]+)px,\s*(-?[\d.]+)px/);
                if (m) return parseFloat(horiz ? m[1] : m[2]);
                var t = getComputedStyle(body).transform;
                if (!t || t === 'none') return 0;
                var mm = new DOMMatrix(t);
                return horiz ? mm.m41 : mm.m42;
            };
            var max = function () {
                var size = horiz ? body.scrollWidth : body.scrollHeight;
                var view = horiz ? sc.offsetWidth : sc.offsetHeight;
                return Math.max(0, size - view);
            };
            if (!st.raf) { st.pos = now(); st.want = st.pos; }
            // ряд: сначала просим Lampa дорисовать карточки, иначе упрёмся в край нарисованных
            if (horiz) self.feed(sc, true);
            st.want = Math.max(-max() - 4000, Math.min(0, st.want - delta));
            st.target = Math.max(-max(), st.want);
            var set = function (v) {
                body.style.transition = 'none';
                body.style.transform = horiz ? 'translate3d(' + Math.round(v) + 'px, 0px, 0px)' : 'translate3d(0px, ' + Math.round(v) + 'px, 0px)';
            };
            // кадр анимации; если браузер кадры не даёт (свёрнутая вкладка, слабый ТВ) — по таймеру
            var frame = function (fn) {
                var done = false;
                var id = requestAnimationFrame(function () { if (!done) { done = true; fn(); } });
                setTimeout(function () { if (!done) { done = true; cancelAnimationFrame(id); fn(); } }, 34);
                return 1;
            };
            var tick = function () {
                st.target = Math.max(-max(), Math.min(0, st.want));
                var d = st.target - st.pos;
                if (Math.abs(d) < 0.5) {
                    st.pos = st.target;
                    st.want = st.target;
                    set(st.pos);
                    st.raf = 0;
                    body.style.transition = '';
                    // показать карточки, которые Lampa рисует по мере прокрутки, и догрузить ряды
                    try { Lampa.Layer.visible(sc); } catch (e) { }
                    try { if (sc.Scroll && sc.Scroll.onAnimateEnd) sc.Scroll.onAnimateEnd(); } catch (e) { }
                    try { if (sc.Scroll && sc.Scroll.onEnd && -st.pos >= max() - 400) sc.Scroll.onEnd(); } catch (e) { }
                    if (horiz) { self.feed(sc); if (sc.fdRows) sc.fdRows(); }
                    return;
                }
                // по времени, а не по кадрам: при редких кадрах движение не замедляется
                var t = Date.now(), dt = Math.min(100, t - (st.t || t));
                st.t = t;
                st.pos += d * (1 - Math.exp(-(dt || 16) / 90));
                set(st.pos);
                if (Date.now() - (st.vis || 0) > 120) { st.vis = Date.now(); try { Lampa.Layer.visible(sc); } catch (e) { } if (horiz) self.feed(sc); }
                st.raf = frame(tick);
            };
            if (!st.raf) { st.t = Date.now(); st.raf = frame(tick); }
        },

        // Lampa дорисовывает карточки ряда по мере того, как по нему идёт фокус. При прокрутке
        // мышью фокус стоит на месте — просим её дорисовать карточки до видимой части
        feed: function (sc, force) {
            var ln = this.line(sc);
            if (!ln || !sc.Scroll || !sc.Scroll.onScroll) return;
            var cards = $(sc).find('.scroll__body').first().children('.card');
            var right = sc.getBoundingClientRect().right, vis = 0;
            cards.each(function (i) { if (this.getBoundingClientRect().left < right) vis = i; });
            var it = ln.item, keep = it.active;
            if (!force && vis + 2 < cards.length) return;
            try { it.active = Math.max(keep || 0, vis + (force ? 6 : 1)); sc.Scroll.onScroll(); } catch (e) { }
            it.active = keep;
        },

        // Шаг по ряду: фокус в этот ряд, затем на соседнюю карточку — как кнопка пульта.
        // edge: на краю ряда — переход на соседний ряд
        step: function (sc, dir, edge) {
            var ln = this.line(sc);
            if (!ln) return;
            if (!Lampa.Controller.own(ln.item)) { ln.comp.active = ln.index; ln.item.toggle(); }
            var cards = $(sc).find('.scroll__body').first().children('.card');
            var at = cards.index(cards.filter('.focus'));
            if (edge && ((dir > 0 && at >= cards.length - 1) || (dir < 0 && at <= 0))) {
                ln.comp.emit(dir > 0 ? 'down' : 'up');
                return;
            }
            Lampa.Controller.move(dir > 0 ? 'right' : 'left');
            setTimeout(sc.fdRows, 50);
            setTimeout(sc.fdRows, 600);
        },

        scan: function () {
            var self = this;
            $('.items-line .scroll--horizontal').each(function () {
                if (!this.fdRows) self.bind(this);
                this.fdRows();
            });
        },

        // Строка главной (Lampa), в которой лежит этот ряд
        line: function (sc) {
            try {
                var a = Lampa.Activity.active(), comp = a && a.activity && a.activity.component;
                if (!comp || !comp.items) return null;
                for (var i = 0; i < comp.items.length; i++) {
                    var el = comp.items[i].render(true);
                    if (el && el.contains && el.contains(sc)) return { comp: comp, index: i, item: comp.items[i] };
                }
            } catch (e) { }
            return null;
        },

        bind: function (sc) {
            var self = this;
            var box = $(sc).parent();
            box.addClass('fd-shelf').css('position', 'relative');
            var prev = $('<div class="fd-rarr fd-rarr--prev">' + icon('fd-arrow') + '</div>');
            var next = $('<div class="fd-rarr fd-rarr--next">' + icon('fd-arrow') + '</div>');
            box.append(prev).append(next);

            sc.fdRows = function () {
                var cards = $(sc).find('.scroll__body').first().children('.card');
                if (!cards.length) return;
                var b = sc.getBoundingClientRect();
                var f = cards[0].getBoundingClientRect(), l = cards[cards.length - 1].getBoundingClientRect();
                prev.toggleClass('on', f.left < b.left - 8);
                next.toggleClass('on', l.right > b.right + 8);
                // по центру карточки, без учёта увеличения карточки в фокусе
                var v = cards[0].querySelector('.card__view');
                if (v) {
                    var top = Math.round(cards[0].getBoundingClientRect().top - box[0].getBoundingClientRect().top + v.offsetTop + v.offsetHeight / 2);
                    if (top !== sc.fdArrTop) { sc.fdArrTop = top; prev.add(next).css('top', top + 'px'); }
                }
            };

            // стрелка — на одну карточку (ширина карточки с промежутком), как колесо: фокус не трогаем
            var step = function (dir) {
                var c = $(sc).find('.scroll__body').first().children('.card');
                var w = c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : (c[0] ? c[0].offsetWidth : 300);
                self.glide(sc, dir * w, true);
            };
            prev.on('click', function (e) { e.stopPropagation(); step(-1); });
            next.on('click', function (e) { e.stopPropagation(); step(1); });

            // ряд сдвинулся (пульт, колесо) — обновить стрелки
            var body = sc.querySelector('.scroll__body');
            if (body) body.addEventListener('transitionend', function () { sc.fdRows(); });
        }
    };

