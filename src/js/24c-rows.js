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

        // Колесо мыши на главной.
        //  • Страница — пока крутишь колесо, оно «держится» за то, что начало крутить: начал
        //    листать страницу — она и листается, даже когда под курсор приезжают ряды.
        //  • Ряд — если курсор спокойно стоит над рядом (≥ 0,35 с) и колесо начинают крутить,
        //    ряд листается по одной карточке за щелчок, фокус переходит на следующую карточку
        //    (как кнопка пульта). На краю ряда колесо дальше листает страницу.
        wheel: function () {
            var self = this;
            var mainOf = function (t) {
                var a = t && t.closest ? t.closest('.activity--active') : null;
                if (!a) return null;
                var act = Lampa.Activity.active();
                if (!act || act.component !== 'main') return null;
                return a.querySelector('.activity__body > div > .scroll');
            };
            // ряд под курсором и с какого момента курсор над ним
            var hoverRow = null, hoverSince = 0;
            document.addEventListener('mousemove', function (e) {
                var r = e.target && e.target.closest ? e.target.closest('.items-line .scroll--horizontal') : null;
                if (r !== hoverRow) { hoverRow = r; hoverSince = Date.now(); }
            }, true);
            // Lampa ловит колесо старым событием mousewheel — на главной не пускаем
            document.addEventListener('mousewheel', function (e) {
                if (mainOf(e.target)) e.stopPropagation();
            }, true);

            var latch = null, latchAt = 0, acc = 0, stepAt = 0;
            document.addEventListener('wheel', function (e) {
                var main = mainOf(e.target);
                if (!main) return;
                e.preventDefault();
                e.stopPropagation();
                var k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
                var dx = e.deltaX * k, dy = e.deltaY * k;
                var now = Date.now();
                var row = e.target.closest('.items-line .scroll--horizontal');

                // новое движение колеса (пауза > 0,4 с) — решаем заново, что листать
                if (!latch || now - latchAt > 400) {
                    acc = 0;
                    var steady = row && row === hoverRow && now - hoverSince >= 350;
                    latch = (steady || (row && (e.shiftKey || Math.abs(dx) > Math.abs(dy)))) ? row : main;
                }
                latchAt = now;

                if (latch === main) { if (dy || dx) self.glide(main, dy || 0, false); return; }

                // ряд: по одной карточке, не чаще чем раз в 0,18 с
                var d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
                if (!d) return;
                if (acc && (acc > 0) !== (d > 0)) acc = 0;
                acc += d;
                if (Math.abs(acc) < 40 || now - stepAt < 180) return;
                var dir = acc > 0 ? 1 : -1;
                acc = 0;
                stepAt = now;
                // край ряда — дальше листаем страницу
                if (!self.step(latch, dir)) { latch = main; self.glide(main, dir * 160, false); }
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
                    if (!horiz) self.autoFocus();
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

        // Как на телевизоре: после прокрутки страницы мышью фокус сам встаёт на ряд, который
        // оказался вверху под шапкой (на его первую карточку), а если вверху слайдер — на слайдер.
        // Страница при этом не сдвигается
        autoFocus: function () {
            try {
                var act = Lampa.Activity.active();
                var comp = act && act.component === 'main' && act.activity && act.activity.component;
                if (!comp || !comp.items || !comp.items.length) return;
                var hb = $('.fd-head')[0];
                var top = hb ? hb.getBoundingClientRect().bottom : 0;
                var h = window.innerHeight;
                var pick = -1;
                for (var i = 0; i < comp.items.length; i++) {
                    var el = comp.items[i].render(true);
                    if (!el || !el.getBoundingClientRect) continue;
                    var r = el.getBoundingClientRect();
                    if (comp.items[i].fdHero) {
                        // слайдер занимает больше половины экрана — фокус на нём
                        if (r.bottom - top > (h - top) * 0.5) { pick = i; break; }
                        continue;
                    }
                    // ряд, у которого карточки целиком под шапкой и начинаются в верхней части экрана
                    var v = el.querySelector('.card__view') || el;
                    var vr = v.getBoundingClientRect();
                    if (vr.top >= top - 10 && vr.top < h * 0.6) { pick = i; break; }
                }
                if (pick < 0) return;
                var it = comp.items[pick];
                if (Lampa.Controller.own(it) || (it.fdHero && Lampa.Controller.enabled().name === 'fd_hero')) return;
                comp.fdMouse = Date.now();
                comp.active = pick;
                if (!it.fdHero) it.last = null;
                it.toggle();
            } catch (e) { }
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

        // Шаг по ряду мышью: фокус в этот ряд (на карточку, которая сейчас активна, или первую),
        // затем на соседнюю — как кнопка пульта. false — дальше идти некуда (край ряда)
        step: function (sc, dir) {
            var ln = this.line(sc);
            if (!ln) return false;
            // Lampa рисует только первые карточки ряда — сначала просим дорисовать следующие,
            // иначе на последней нарисованной карточке ряд казался законченным
            if (dir > 0) this.feed(sc, true);
            var cards = $(sc).find('.scroll__body').first().children('.card');
            if (!cards.length) return false;
            var cur = cards.filter('.fd-cur')[0] || cards.filter('.focus')[0];
            var at = cur ? cards.index(cur) : -1;
            if (!Lampa.Controller.own(ln.item)) {
                ln.item.last = cur || cards[0];
                ln.comp.active = ln.index;
                // фокус в ряд перевела мышь — страницу к ряду не двигаем, он и так под курсором
                ln.comp.fdMouse = Date.now();
                ln.item.toggle();
                // ряд только что получил фокус — первым шагом активируем саму карточку
                if (at < 0) return true;
            }
            if ((dir > 0 && at >= cards.length - 1) || (dir < 0 && at <= 0)) return false;
            Lampa.Controller.move(dir > 0 ? 'right' : 'left');
            setTimeout(sc.fdRows, 50);
            setTimeout(sc.fdRows, 600);
            return true;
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

            // стрелка — на одну карточку: фокус на соседнюю, как колесо и пульт
            var step = function (dir) { self.step(sc, dir); };
            prev.on('click', function (e) { e.stopPropagation(); step(-1); });
            next.on('click', function (e) { e.stopPropagation(); step(1); });

            // ряд сдвинулся (пульт, колесо) — обновить стрелки
            var body = sc.querySelector('.scroll__body');
            if (body) body.addEventListener('transitionend', function () { sc.fdRows(); });
        }
    };

