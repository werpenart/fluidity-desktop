    /* ------------------------------------------------------------------ */
    /* Ряды: стрелки для мыши (макет, Frame 176/188)                       */
    /* ------------------------------------------------------------------ */

    // Ряды и страницу листает сама Lampa: пульт, колесо мыши, наведение — её родная механика.
    // Для мыши добавляем только стрелки: появляются, когда мышь над рядом и есть куда листать;
    // нажатие — фокус на соседнюю карточку, ряд доезжает до неё (как от пульта)
    var Rows = {
        init: function () {
            var self = this;
            setInterval(function () { self.scan(); }, 500);
            $(window).on('resize', function () { self.scan(); });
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

        // Шаг по ряду стрелкой: фокус в этот ряд (на карточку, которая сейчас активна, или первую),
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
                var comp = mainComp();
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

            // стрелка — на одну карточку: фокус на соседнюю, как пульт
            var step = function (dir) { self.step(sc, dir); };
            prev.on('click', function (e) { e.stopPropagation(); step(-1); });
            next.on('click', function (e) { e.stopPropagation(); step(1); });

            // Колесо над рядом Lampa превращает в «влево/вправо» пульта. «Влево» с первой карточки
            // у пульта открывает боковое меню — от колеса это ложное открытие. Колесо вверх
            // на первой карточке ряда ничего не делает (пульт меню открывает, как раньше)
            if (sc.Scroll && typeof sc.Scroll.onWheel === 'function' && !sc.Scroll.fdWheel) {
                var wheel = sc.Scroll.onWheel;
                sc.Scroll.fdWheel = true;
                sc.Scroll.onWheel = function (step) {
                    if (step < 0) {
                        var cards = $(sc).find('.scroll__body').first().children('.card');
                        var ln = self.line(sc);
                        var own = ln && Lampa.Controller.own(ln.item);
                        var at = cards.index(cards.filter('.focus')[0]);
                        // ряд не в фокусе: Lampa сначала переведёт фокус на его карточку — на первую
                        // (или ту, где был фокус) — и сразу «влево»; с первой это меню
                        var last = ln && ln.item.last ? cards.index(ln.item.last) : 0;
                        if ((own && at <= 0) || (!own && last <= 0)) return;
                    }
                    return wheel.apply(this, arguments);
                };
            }

            // ряд сдвинулся (пульт, колесо) — обновить стрелки
            var body = sc.querySelector('.scroll__body');
            if (body) body.addEventListener('transitionend', function () { sc.fdRows(); });
        }
    };

