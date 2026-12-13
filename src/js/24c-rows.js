    /* ------------------------------------------------------------------ */
    /* Прокрутка рядов мышью: стрелки (макет, Frame 176/188) и перетаскивание */
    /* ------------------------------------------------------------------ */

    // Ряд листается колесом мыши над ним (по карточке), стрелками справа и слева,
    // перетаскиванием с зажатой кнопкой и тачпадом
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
            box.css('position', 'relative');
            var prev = $('<div class="fd-rarr fd-rarr--prev">' + icon('fd-arrow') + '</div>');
            var next = $('<div class="fd-rarr fd-rarr--next">' + icon('fd-arrow') + '</div>');
            box.append(prev).append(next);

            // Стрелки — по центру карточек (не подписей под ними)
            var upd = function () {
                var max = sc.scrollWidth - sc.clientWidth;
                prev.toggleClass('on', sc.scrollLeft > 4);
                next.toggleClass('on', sc.scrollLeft < max - 4);
                var v = sc.querySelector('.card__view');
                if (v) {
                    var top = v.getBoundingClientRect().top - box[0].getBoundingClientRect().top + v.offsetHeight / 2;
                    prev.add(next).css('top', top + 'px');
                }
            };
            sc.fdRows = upd;

            // На ширину видимой части без одной карточки — край предыдущего «экрана» остаётся видно
            var step = function (dir) {
                var card = sc.querySelector('.card');
                var cw = card ? card.getBoundingClientRect().width : 0;
                sc.scrollBy({ left: dir * Math.max(200, sc.clientWidth - cw * 1.5), behavior: 'smooth' });
            };
            onTap(prev, function () { step(-1); });
            onTap(next, function () { step(1); });

            sc.addEventListener('scroll', upd, { passive: true });

            var target = null, raf = 0;

            // --- Карточка в фокусе: в каждом ряду одна увеличена (сначала первая), как в Lampa.
            // Наведение мышью переводит фокус на карточку, он остаётся на ней и после ухода мыши
            var cards = function () { return $(sc).find('.scroll__body').first().children('.card'); };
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
            // Только настоящее движение мыши: когда ряд едет от колеса, карточки сами «наезжают»
            // под неподвижный курсор — это не наведение, фокус не перескакивает
            var wheelAt = 0;
            $(sc).on('mousemove', '.card', function (e) {
                var oe = e.originalEvent || e;
                if (!(oe.movementX || oe.movementY)) return;
                if (sc.classList.contains('fd-dragging') || target !== null || Date.now() - wheelAt < 300) return;
                if (!this.classList.contains('fd-cur')) setCur(cards().index(this));
            });

            // --- Колесо мыши над рядом листает его по одной карточке: фокус переходит на
            // соседнюю, ряд плавно доезжает так, чтобы она стояла у левого края (как в Lampa).
            // На первой карточке колесо вверх и на последней вниз листают уже страницу
            // Цель пересчитывается каждый кадр: если Lampa на ходу дорисовывает карточки в конце
            // ряда (она догружает их, когда ряд дошёл до края), ряд доезжает до нужной
            var want = -1, until = 0;
            var glide = function () {
                raf = 0;
                var c = cards().eq(want)[0];
                if (!c) { target = null; return; }
                var pad = parseFloat(getComputedStyle(sc.querySelector('.scroll__body')).paddingLeft) || 0;
                var max = sc.scrollWidth - sc.clientWidth;
                var desired = Math.max(0, c.offsetLeft - pad);
                target = Math.min(max, desired);
                var d = target - sc.scrollLeft;
                if (Math.abs(d) < 1) {
                    sc.scrollLeft = target;
                    // ряд ещё короче, чем нужно, — ждём догрузки карточек до 1,5 с
                    if (desired > max + 1 && Date.now() < until) { raf = requestAnimationFrame(glide); return; }
                    target = null;
                    return;
                }
                sc.scrollLeft += d * 0.22;
                raf = requestAnimationFrame(glide);
            };
            var bring = function (i) {
                want = i;
                until = Date.now() + 1500;
                target = sc.scrollLeft;
                if (!raf) raf = requestAnimationFrame(glide);
            };
            var acc = 0, last = 0;
            sc.addEventListener('wheel', function (e) {
                // Тачпад вбок и колесо с Shift — обычная прокрутка браузера
                if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
                var dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
                var i = cur(), n = cards().length;
                var dir = dy > 0 ? 1 : -1;
                if ((dir < 0 && i <= 0) || (dir > 0 && i >= n - 1)) { acc = 0; return; }
                e.preventDefault();
                e.stopPropagation();
                wheelAt = Date.now();
                // Один щелчок колеса — одна карточка; тачпад и «свободное» колесо копят движение
                var now = Date.now();
                if (now - last > 250 || (acc && (acc > 0) !== (dy > 0))) acc = 0;
                last = now;
                acc += dy;
                if (Math.abs(acc) < 40) return;
                // щелчок колеса ≈ 100: одна карточка за щелчок, даже если браузер прислал несколько разом
                var steps = Math.max(1, Math.min(4, Math.round(Math.abs(acc) / 100)));
                acc = 0;
                var to = Math.max(0, Math.min(n - 1, i + dir * steps));
                setCur(to);
                bring(to);
            }, { passive: false });

            // После стрелок, перетаскивания или тачпада фокус — на первую видимую карточку,
            // если прежняя ушла за край
            var idle = 0;
            sc.addEventListener('scroll', function () {
                if (target !== null) return;
                clearTimeout(idle);
                idle = setTimeout(function () {
                    var c = cards(), box = sc.getBoundingClientRect();
                    var on = c.filter('.fd-cur')[0];
                    var vis = function (el) { var r = el.getBoundingClientRect(); return r.left >= box.left - 2 && r.right <= box.right + 2; };
                    if (on && vis(on)) return;
                    for (var k = 0; k < c.length; k++) if (vis(c[k])) { setCur(k); break; }
                }, 150);
            }, { passive: true });

            // Перетаскивание мышью
            var down = false, moved = false, sx = 0, sl = 0;
            sc.addEventListener('mousedown', function (e) {
                if (e.button !== 0) return;
                down = true; moved = false; sx = e.clientX; sl = sc.scrollLeft;
            });
            window.addEventListener('mousemove', function (e) {
                if (!down) return;
                var dx = e.clientX - sx;
                if (!moved && Math.abs(dx) < 6) return;
                if (!moved) { moved = true; sc.classList.add('fd-dragging'); }
                sc.scrollLeft = sl - dx;
            });
            window.addEventListener('mouseup', function () {
                if (!down) return;
                down = false;
                if (moved) setTimeout(function () { sc.classList.remove('fd-dragging'); }, 0);
            });
            // После перетаскивания карточка не открывается
            sc.addEventListener('click', function (e) {
                if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
            }, true);
            sc.addEventListener('dragstart', function (e) { e.preventDefault(); });

            upd();
            setTimeout(upd, 300);
            setTimeout(upd, 1200);
        }
    };

