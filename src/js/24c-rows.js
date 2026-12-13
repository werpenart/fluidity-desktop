    /* ------------------------------------------------------------------ */
    /* Ряды: колесо мыши и стрелки (макет, Frame 176/188)                  */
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

        // Колесо мыши на главной — как у самой Lampa (заточено под телевизор), только ровнее:
        //  • курсор над активным рядом (где фокус): щелчок — соседняя карточка этого ряда;
        //  • в любом другом месте: щелчок — следующий/предыдущий ряд, в нём выбрана первая
        //    карточка, страница доезжает до ряда;
        //  • тачпад вбок или колесо с Shift над рядом — соседняя карточка.
        // Один щелчок — ровно один шаг (быстрая прокрутка не перескакивает через ряды).
        // Колесо не уводит в шапку и меню: со слайдера вверх ничего не происходит
        wheel: function () {
            var self = this;
            // колесо над открытой главной → её компонент
            var compOf = function (t) {
                return t && t.closest && t.closest('.activity--active') ? mainComp() : null;
            };
            // Lampa ловит колесо старым событием mousewheel — на главной обрабатываем сами
            document.addEventListener('mousewheel', function (e) {
                if (compOf(e.target)) e.stopPropagation();
            }, true);

            // Когда страница едет от колеса, под неподвижный курсор подъезжают другие карточки,
            // и браузер считает это наведением — Lampa переставляла фокус на карточку под курсором,
            // и первая карточка ряда не оставалась выбранной. Наведение засчитываем только
            // при настоящем движении мыши
            var moveAt = 0, wheelAt = 0;
            document.addEventListener('mousemove', function (e) {
                if (e.movementX || e.movementY) moveAt = Date.now();
            }, true);
            var guard = function (e) {
                var now = Date.now();
                if (now - wheelAt < 700 || now - moveAt > 150) {
                    if (e.target && e.target.closest && e.target.closest('.activity--active')) e.stopPropagation();
                }
            };
            document.addEventListener('mouseenter', guard, true);
            document.addEventListener('mouseover', guard, true);
            document.addEventListener('mouseleave', guard, true);
            document.addEventListener('mouseout', guard, true);

            var acc = 0, last = 0, stepAt = 0;
            document.addEventListener('wheel', function (e) {
                var comp = compOf(e.target);
                if (!comp) return;
                e.preventDefault();
                e.stopPropagation();
                wheelAt = Date.now();
                var k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;
                var dx = e.deltaX * k, dy = e.deltaY * k;
                if (e.shiftKey && !dx) { dx = dy; dy = 0; }
                var horizontal = Math.abs(dx) > Math.abs(dy);
                var d = horizontal ? dx : dy;
                if (!d) return;
                var now = Date.now();
                if (now - last > 250 || (acc && (acc > 0) !== (d > 0))) acc = 0;
                last = now;
                acc += d;
                if (Math.abs(acc) < 40 || now - stepAt < 220) return;
                var dir = acc > 0 ? 1 : -1;
                acc = 0;
                stepAt = now;

                var row = e.target.closest('.items-line .scroll--horizontal');
                // над активным рядом (где сейчас фокус) — листаем его карточки, как в Lampa;
                // над любым другим местом — следующий/предыдущий ряд
                var en = Lampa.Controller.enabled();
                var activeEl = en && en.name === 'items_line' && comp.items[comp.active] ? comp.items[comp.active].render(true) : null;
                if (row && (horizontal || (activeEl && activeEl.contains(row)))) { self.step(row, dir); return; }
                self.vert(comp, dir);
            }, { capture: true, passive: false });
        },

        // Следующий/предыдущий ряд (как кнопки вниз/вверх пульта), с первой карточкой
        vert: function (comp, dir) {
            var en = Lampa.Controller.enabled();
            var name = en && en.name;
            if (name !== 'items_line' && name !== 'fd_hero') {
                // фокус не на главной (шапка, ничего) — сначала на текущую строку главной
                Lampa.Controller.toggle('content');
                return;
            }
            if (dir < 0 && comp.active <= 0) return;   // выше слайдера — не уходим
            if (dir > 0 && comp.active >= comp.items.length - 1) return;
            window.fdVert = Date.now();
            Lampa.Controller.move(dir > 0 ? 'down' : 'up');
            // в конце уже загруженной страницы Lampa дорисовывает новые ряды после прокрутки —
            // тогда доводим страницу, чтобы выбранный ряд встал под шапку
            var fix = function () {
                var it = comp.items[comp.active];
                if (!it || it.fdHero) return;
                var el = it.render(true), hb = $('.fd-head')[0];
                if (!el || !hb) return;
                var top = el.getBoundingClientRect().top, want = hb.getBoundingClientRect().bottom * 1.3;
                if (Math.abs(top - want) > 40 && comp.active > 1) { try { comp.scroll.update(el); } catch (e) { } }
            };
            setTimeout(fix, 700);
            setTimeout(fix, 1400);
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

            // стрелка — на одну карточку: фокус на соседнюю, как колесо и пульт
            var step = function (dir) { self.step(sc, dir); };
            prev.on('click', function (e) { e.stopPropagation(); step(-1); });
            next.on('click', function (e) { e.stopPropagation(); step(1); });

            // ряд сдвинулся (пульт, колесо) — обновить стрелки
            var body = sc.querySelector('.scroll__body');
            if (body) body.addEventListener('transitionend', function () { sc.fdRows(); });
        }
    };

