    /* ------------------------------------------------------------------ */
    /* Ряды: стрелки для мыши (макет, Frame 176/188)                       */
    /* ------------------------------------------------------------------ */

    // Ряд листает сама Lampa: пульт, колесо мыши над рядом (по карточке), наведение мышью.
    // Для мыши добавляем стрелки: появляются, когда мышь над рядом и есть куда листать;
    // нажатие — фокус на соседнюю карточку, ряд доезжает до неё (как от пульта)
    var Rows = {
        init: function () {
            var self = this;
            setInterval(function () { self.scan(); }, 500);
            $(window).on('resize', function () { self.scan(); });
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

            var step = function (dir) {
                var ln = self.line(sc);
                if (!ln) return;
                // фокус в этот ряд (на его последнюю карточку), затем на соседнюю — как кнопка пульта
                if (!Lampa.Controller.own(ln.item)) { ln.comp.active = ln.index; ln.item.toggle(); }
                Lampa.Controller.move(dir > 0 ? 'right' : 'left');
                setTimeout(sc.fdRows, 50);
                setTimeout(sc.fdRows, 600);
            };
            prev.on('click', function (e) { e.stopPropagation(); step(-1); });
            next.on('click', function (e) { e.stopPropagation(); step(1); });

            // ряд сдвинулся (пульт, колесо) — обновить стрелки
            var body = sc.querySelector('.scroll__body');
            if (body) body.addEventListener('transitionend', function () { sc.fdRows(); });
        }
    };

