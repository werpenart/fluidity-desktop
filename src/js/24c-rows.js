    /* ------------------------------------------------------------------ */
    /* Прокрутка рядов мышью: стрелки (макет, Frame 176/188) и перетаскивание */
    /* ------------------------------------------------------------------ */

    // Колесо мыши крутит страницу вниз-вверх. Ряд вбок — стрелками справа и слева,
    // перетаскиванием с зажатой кнопкой, колесом с Shift и тачпадом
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
                if (sc.fdRows) { if (all) sc.fdRows(); return; }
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

