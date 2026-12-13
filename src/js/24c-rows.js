    /* ------------------------------------------------------------------ */
    /* Ряды: фокус, колесо, стрелки, перетаскивание                         */
    /* ------------------------------------------------------------------ */

    // Как полки в Apple Store и на Apple TV:
    //  • в каждом ряду одна карточка в фокусе (увеличена), сначала первая; мышь переводит фокус;
    //  • колесо над рядом — на одну карточку за щелчок, на краях ряда колесо листает страницу;
    //  • стрелки (макет, Frame 176/188) появляются при наведении на ряд и листают по одной карточке;
    //  • перетаскивание мышью и тачпад; когда ряд отпустили — он мягко доезжает до ближайшей карточки.
    // Все движения — одной плавной анимацией, которая знает, к какой карточке едет: если Lampa
    // на ходу дорисовывает карточки в конце ряда, ряд доезжает куда нужно
    var Rows = {
        init: function () {
            var self = this;
            setInterval(function () { self.scan(); }, 700);
            Lampa.Listener.follow('activity', function (e) {
                if (e.type === 'start') setTimeout(function () { self.scan(); }, 100);
            });
            $(window).on('resize', function () { self.scan(true); });
        },

        scan: function (all) {
            var self = this;
            $('.items-line .scroll--horizontal').each(function () {
                var sc = this;
                if (sc.fdRows) { if (all) sc.fdRows(); sc.fdFocus(); return; }
                self.bind(sc);
            });
        },

        bind: function (sc) {
            var box = $(sc).parent();
            box.addClass('fd-shelf').css('position', 'relative');
            var prev = $('<div class="fd-rarr fd-rarr--prev">' + icon('fd-arrow') + '</div>');
            var next = $('<div class="fd-rarr fd-rarr--next">' + icon('fd-arrow') + '</div>');
            box.append(prev).append(next);

            var body = function () { return sc.querySelector('.scroll__body'); };
            var cards = function () { return $(body()).children('.card'); };
            var pad = function () { var b = body(); return b ? (parseFloat(getComputedStyle(b).paddingLeft) || 0) : 0; };
            var maxLeft = function () { return Math.max(0, sc.scrollWidth - sc.clientWidth); };

            // --- Стрелки: видны, когда есть куда листать; по центру карточек
            var upd = function () {
                prev.toggleClass('on', sc.scrollLeft > 4);
                next.toggleClass('on', sc.scrollLeft < maxLeft() - 4);
                // Центр карточки считаем по самой карточке, а не по её увеличенной картинке:
                // у увеличенной (в фокусе) рамка выше — стрелки прыгали вверх-вниз
                var card = sc.querySelector('.scroll__body > .card'), v = card && card.querySelector('.card__view');
                if (v) {
                    var top = card.getBoundingClientRect().top - box[0].getBoundingClientRect().top + v.offsetTop + v.offsetHeight / 2;
                    top = Math.round(top);
                    if (top !== sc.fdArrTop) { sc.fdArrTop = top; prev.add(next).css('top', top + 'px'); }
                }
            };
            sc.fdRows = upd;
            sc.addEventListener('scroll', upd, { passive: true });

            // --- Фокус
            var cur = function () { var c = cards(), i = c.index(c.filter('.fd-cur')); return i < 0 ? 0 : i; };
            var setCur = function (i) {
                var c = cards();
                if (!c.length) return;
                i = Math.max(0, Math.min(c.length - 1, i));
                c.filter('.fd-cur').not(c.eq(i)).removeClass('fd-cur');
                c.eq(i).addClass('fd-cur');
            };
            sc.fdFocus = function () { if (!cards().filter('.fd-cur').length) setCur(0); };
            sc.fdFocus();

            // --- Плавное движение к карточке want (она встаёт к левому краю ряда)
            var want = -1, until = 0, raf = 0, moving = false, stopAt = 0;
            var glide = function () {
                raf = 0;
                var c = cards().eq(want)[0];
                if (!c) { moving = false; stopAt = Date.now(); return; }
                var desired = Math.max(0, c.offsetLeft - pad());
                var max = maxLeft();
                var t = Math.min(max, desired);
                var d = t - sc.scrollLeft;
                if (Math.abs(d) < 0.5) {
                    sc.scrollLeft = t;
                    // ряд пока короче, чем нужно, — ждём, пока Lampa дорисует карточки (до 1,5 с)
                    if (desired > max + 1 && Date.now() < until) { raf = requestAnimationFrame(glide); return; }
                    moving = false;
                    stopAt = Date.now();
                    return;
                }
                // мягкое торможение: быстро в начале, плавно в конце
                sc.scrollLeft += d * 0.18 + (d > 0 ? 0.5 : -0.5);
                raf = requestAnimationFrame(glide);
            };
            var go = function (i, focus) {
                var n = cards().length;
                if (!n) return;
                want = Math.max(0, Math.min(n - 1, i));
                if (focus) setCur(want);
                until = Date.now() + 1500;
                moving = true;
                if (!raf) raf = requestAnimationFrame(glide);
            };

            // первая карточка, которая видна целиком слева
            var firstVisible = function () {
                var c = cards(), left = sc.scrollLeft + pad() - 2;
                for (var k = 0; k < c.length; k++) if (c[k].offsetLeft >= left) return k;
                return 0;
            };
            // сколько карточек помещается на экране
            var perPage = function () {
                var c = cards();
                if (c.length < 2) return 1;
                var stepW = c[1].offsetLeft - c[0].offsetLeft;
                return Math.max(1, Math.floor((sc.clientWidth - pad()) / stepW));
            };

            // --- Наведение: карточка под мышью получает фокус. Пока ряд едет сам (колесо,
            // стрелка), карточки «наезжают» под неподвижный курсор — это не наведение
            $(sc).on('mouseover', '.card', function () {
                if (moving || dragging || Date.now() - stopAt < 120) return;
                if (!this.classList.contains('fd-cur')) setCur(cards().index(this));
            });

            // --- Стрелки: «страница» карточек
            // по одной карточке: фокус на соседнюю, она встаёт к левому краю
            onTap(next, function () { go((moving ? want : cur()) + 1, true); });
            onTap(prev, function () { go((moving ? want : cur()) - 1, true); });

            // Пульт и клавиатура: Lampa сама переводит фокус (hover:focus) — ряд едет за ним
            $(sc).on('hover:focus', '.card', function () {
                var i = cards().index(this);
                if (i >= 0 && i !== cur()) go(i, true);
            });

            // --- Колесо: одна карточка за щелчок
            var acc = 0, last = 0;
            sc.addEventListener('wheel', function (e) {
                // тачпад вбок и колесо с Shift — обычная прокрутка браузера
                if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
                var dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
                var base = moving ? want : cur();
                var n = cards().length;
                var dir = dy > 0 ? 1 : -1;
                if ((dir < 0 && base <= 0) || (dir > 0 && base >= n - 1)) { acc = 0; return; }
                e.preventDefault();
                e.stopPropagation();
                var now = Date.now();
                if (now - last > 250 || (acc && (acc > 0) !== (dy > 0))) acc = 0;
                last = now;
                acc += dy;
                if (Math.abs(acc) < 40) return;
                var steps = Math.max(1, Math.min(4, Math.round(Math.abs(acc) / 100)));
                acc = 0;
                go(base + dir * steps, true);
            }, { passive: false });

            // --- Перетаскивание мышью
            var down = false, dragging = false, sx = 0, sl = 0, vx = 0, lx = 0, lt = 0;
            sc.addEventListener('mousedown', function (e) {
                if (e.button !== 0) return;
                down = true; dragging = false; sx = lx = e.clientX; sl = sc.scrollLeft; lt = Date.now(); vx = 0;
            });
            window.addEventListener('mousemove', function (e) {
                if (!down) return;
                var dx = e.clientX - sx;
                if (!dragging && Math.abs(dx) < 6) return;
                if (!dragging) { dragging = true; moving = false; if (raf) { cancelAnimationFrame(raf); raf = 0; } sc.classList.add('fd-dragging'); }
                var now = Date.now();
                vx = (e.clientX - lx) / Math.max(1, now - lt);
                lx = e.clientX; lt = now;
                sc.scrollLeft = sl - dx;
            });
            window.addEventListener('mouseup', function () {
                if (!down) return;
                down = false;
                if (!dragging) return;
                setTimeout(function () { sc.classList.remove('fd-dragging'); dragging = false; }, 0);
                // отпустили — доезжаем до ближайшей карточки с учётом броска
                var c = cards(), stepW = c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : 1;
                var aim = sc.scrollLeft - vx * 250;
                go(Math.round((aim + pad() - (c[0] ? c[0].offsetLeft : 0)) / stepW), false);
                var keep = cards().filter('.fd-cur')[0];
                var r = keep && keep.getBoundingClientRect(), b = sc.getBoundingClientRect();
                if (!keep || r.right < b.left || r.left > b.right) setCur(want);
            });
            // после перетаскивания карточка не открывается
            sc.addEventListener('click', function (e) {
                if (sc.classList.contains('fd-dragging')) { e.preventDefault(); e.stopPropagation(); }
            }, true);
            sc.addEventListener('dragstart', function (e) { e.preventDefault(); });

            // --- Тачпад и Shift+колесо: когда прокрутка затихла — доезжаем до ближайшей карточки
            var idle = 0;
            sc.addEventListener('scroll', function () {
                if (moving || dragging || down) return;
                clearTimeout(idle);
                idle = setTimeout(function () {
                    if (moving || dragging) return;
                    var k = firstVisible(), c = cards()[k];
                    if (!c) return;
                    // ближе к предыдущей — к ней
                    var prevC = cards()[k - 1];
                    if (prevC && (sc.scrollLeft + pad()) - prevC.offsetLeft < c.offsetLeft - (sc.scrollLeft + pad())) k = k - 1;
                    go(k, false);
                    var keep = cards().filter('.fd-cur')[0];
                    var r = keep && keep.getBoundingClientRect(), b = sc.getBoundingClientRect();
                    if (!keep || r.right < b.left || r.left > b.right) setCur(k);
                }, 180);
            }, { passive: true });

            upd();
            setTimeout(upd, 300);
            setTimeout(upd, 1200);
        }
    };

