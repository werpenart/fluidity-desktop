    /* ------------------------------------------------------------------ */
    /* Пульт: телевизионная навигация Lampa по нашей главной               */
    /* ------------------------------------------------------------------ */

    // Lampa работает в своём обычном режиме (телевизор/компьютер): фокус ведёт пульт, ряды
    // и страница едут сами. Здесь — то, чего Lampa о нашем интерфейсе не знает:
    //  • слайдер — первая «строка» главной: вниз — ряды, вверх — шапка, влево/вправо — кнопки,
    //    за краем кнопок — соседний слайд;
    //  • шапка — свои кнопки вместо кнопок Lampa;
    //  • пока фокус на первом ряду, слайдер остаётся на экране (страница не уезжает вверх);
    //  • увеличена одна карточка — в активном ряду (фокус пульта или мышь).
    var TV = {
        init: function () {
            var self = this;
            this.head();
            this.cards();
            // Главная: каждые 300 мс проверяем, что порядок строк для пульта совпадает с экраном
            setInterval(function () { self.sync(); }, 300);
        },

        main: function () {
            var a = Lampa.Activity.active();
            if (!a || a.component !== 'main' || !a.activity) return null;
            return a.activity.component || null;
        },

        // --- Строка «слайдер» для пульта
        heroItem: function (comp, hero) {
            var self = this;
            return {
                fdHero: true,
                hero: hero,
                render: function (js) { return js ? hero[0] : hero; },
                toggle: function () { self.heroToggle(comp, hero); },
                destroy: function () { }
            };
        },

        heroButtons: function (hero) {
            return hero.find('.mobui-hero__slide.on .fd-hero__btns > .selector').filter(function () {
                return this.offsetWidth > 0;
            });
        },

        heroToggle: function (comp, hero) {
            var self = this;
            var slideOf = function () { return hero.find('.mobui-hero__slide.on'); };
            var pick = function (i) {
                var b = self.heroButtons(hero);
                if (!b.length) return;
                i = Math.max(0, Math.min(b.length - 1, i));
                hero.data('fdBtn', i);
                Lampa.Controller.collectionSet(slideOf());
                Lampa.Controller.collectionFocus(b[i], slideOf());
            };
            Lampa.Controller.add('fd_hero', {
                toggle: function () {
                    pick(hero.data('fdBtn') || 0);
                    // страница — в самый верх, слайдер целиком на экране
                    try { comp.scroll.update(hero[0]); } catch (e) { }
                },
                left: function () {
                    var i = hero.data('fdBtn') || 0;
                    if (i > 0) pick(i - 1);
                    else { Hero.go(hero, (hero.data('index') || 0) - 1); setTimeout(function () { pick(0); }, 30); }
                },
                right: function () {
                    var i = hero.data('fdBtn') || 0, n = self.heroButtons(hero).length;
                    if (i < n - 1) pick(i + 1);
                    else { Hero.go(hero, (hero.data('index') || 0) + 1); setTimeout(function () { pick(i); }, 30); }
                },
                up: function () { Lampa.Controller.toggle('head'); },
                down: function () { window.fdVert = Date.now(); comp.emit('down'); },
                back: function () { comp.emit('back'); }
            });
            Lampa.Controller.toggle('fd_hero');
        },

        // Слайд сменился сам (автопрокрутка), а фокус на слайдере — переносим на ту же кнопку
        heroSlide: function (hero) {
            try {
                var en = Lampa.Controller.enabled();
                if (!en || en.name !== 'fd_hero') return;
                var b = this.heroButtons(hero), i = Math.min(hero.data('fdBtn') || 0, b.length - 1);
                if (i < 0) return;
                Lampa.Controller.collectionSet(hero.find('.mobui-hero__slide.on'));
                Lampa.Controller.collectionFocus(b[i], hero.find('.mobui-hero__slide.on'));
            } catch (e) { }
        },

        // Порядок строк для пульта = порядок на экране: слайдер, «Продолжить просмотр», ряды.
        // Скрытый ряд-источник слайдера — пропускаем
        // Пульт: при переходе в ряд вверх/вниз фокус — на его первую карточку (ряд едет в начало).
        // После возврата со страницы фильма фокус остаётся там, где был
        firstCard: function (comp) {
            if (!window.fdVertBound) {
                window.fdVertBound = true;
                document.addEventListener('keydown', function (e) {
                    var c = e.keyCode;
                    if (c === 38 || c === 40) window.fdVert = Date.now();
                }, true);
            }
            (comp.items || []).forEach(function (it) {
                if (it.fdHero || it.fdFirst) return;
                it.fdFirst = true;
                var orig = it.toggle;
                it.toggle = function () {
                    if (Date.now() - (window.fdVert || 0) < 400) it.last = null;
                    return orig.apply(this, arguments);
                };
            });
        },

        sync: function () {
            var comp = this.main();
            if (!comp || !comp.items || !comp.scroll) return;
            var hero = $(comp.scroll.render(true)).find('.mobui-hero:not(.mobui-hero--wait)').first();
            var items = comp.items;
            var cur = items[comp.active];

            var list = items.filter(function (it) { return !it.fdHero; });
            var vis = list.filter(function (it) {
                var el = it.render(true);
                return el && !$(el).hasClass('mobui-hero-source') && el.isConnected;
            });
            vis.sort(function (a, b) {
                var x = a.render(true), y = b.render(true);
                return x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
            });
            var hidden = list.filter(function (it) { return vis.indexOf(it) < 0; });

            var head = [];
            if (hero.length) {
                var hi = items.filter(function (it) { return it.fdHero && it.hero[0] === hero[0]; })[0];
                head.push(hi || this.heroItem(comp, hero));
            }
            // скрытые строки — в конец, до них пульт не доходит (вниз упирается в последний видимый)
            var next = head.concat(vis);
            var same = next.length === items.length - hidden.length && next.every(function (it, i) { return items[i] === it; });
            this.firstCard(comp);
            if (same && !hidden.length) return;

            var keep = hidden.filter(function (it) { return !it.fdHero; });
            comp.items.length = 0;
            Array.prototype.push.apply(comp.items, next);
            // Строки, которые нельзя выбрать, держим вне списка, но не теряем — Lampa их удалит сама
            comp.fdHidden = keep;
            var ni = comp.items.indexOf(cur);
            comp.active = ni >= 0 ? ni : 0;

            // Только открыли главную и ещё ничего не нажимали — фокус на слайдер
            if (hero.length && !comp.fdStarted) {
                comp.fdStarted = true;
                this.wrapScroll(comp, hero);
                var en = Lampa.Controller.enabled();
                if (en && (en.name === 'items_line' || en.name === 'content')) { comp.active = 0; comp.items[0].toggle(); }
            }
        },

        // Пока фокус на первом ряду под слайдером и они вместе помещаются на экран —
        // страница остаётся вверху, слайдер виден
        wrapScroll: function (comp, hero) {
            var sc = comp.scroll;
            if (sc.fdWrapped) return;
            sc.fdWrapped = true;
            var orig = sc.update;
            sc.update = function (elem, tocenter) {
                if (Date.now() - (comp.fdMouse || 0) < 400) return;
                try {
                    var el = elem instanceof jQuery ? elem[0] : elem;
                    var first = comp.items[1] && comp.items[1].render(true);
                    if (el && first && el === first && hero[0].isConnected) {
                        var bottom = first.offsetTop + first.offsetHeight - hero[0].offsetTop;
                        var h = sc.render(true).offsetHeight;
                        if (bottom <= h) return orig.call(sc, hero[0]);
                    }
                    // Остальные строки Lampa ставит к самому верху — под шапку; сдвигаем на её высоту
                    if (el && !tocenter && el.getBoundingClientRect) {
                        var hb = $('.fd-head')[0];
                        var hh = hb ? hb.getBoundingClientRect().bottom + hb.getBoundingClientRect().height * 0.3 : 0;
                        var proxy = {
                            getBoundingClientRect: function () { var r = el.getBoundingClientRect(); return { top: r.top - hh, left: r.left, bottom: r.bottom - hh, right: r.right, width: r.width, height: r.height }; },
                            offsetHeight: el.offsetHeight,
                            offsetWidth: el.offsetWidth
                        };
                        return orig.call(sc, proxy);
                    }
                } catch (e) { }
                return orig.call(sc, elem, tocenter);
            };
        },

        // --- Шапка: свой контроллер на наши кнопки (кнопки Lampa в шапке спрятаны)
        head: function () {
            var list = function () {
                return $('.fd-head .selector').filter(function () { return this.offsetWidth > 0; });
            };
            var at = 0;
            var pick = function (i) {
                var b = list();
                if (!b.length) return;
                at = Math.max(0, Math.min(b.length - 1, i));
                Lampa.Controller.collectionSet($('.fd-head'));
                Lampa.Controller.collectionFocus(b[at], $('.fd-head'));
            };
            Lampa.Controller.add('head', {
                toggle: function () { pick(at); },
                left: function () { if (at > 0) pick(at - 1); },
                right: function () { if (at < list().length - 1) pick(at + 1); },
                down: function () { Lampa.Controller.toggle('content'); },
                up: function () { },
                back: function () { Lampa.Controller.toggle('content'); }
            });
        },

        // --- Увеличенная карточка: одна на экране — в активном ряду, где сейчас фокус пульта
        // или мышь. Мышь ушла из ряда — в нём ничего не увеличено
        cards: function () {
            var mark = function (card) {
                $('.items-line .card.fd-cur').not(card).removeClass('fd-cur');
                $(card).addClass('fd-cur');
            };
            // Lampa ставит фокус классом focus (пульт, колесо, мышь) — следим за классом
            try {
                new MutationObserver(function (list) {
                    for (var i = 0; i < list.length; i++) {
                        var el = list[i].target;
                        if (el.classList && el.classList.contains('focus') && el.classList.contains('card') && !el.classList.contains('fd-cur') && el.closest('.items-line')) mark(el);
                    }
                }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
            } catch (e) { }
            // фокус ушёл из рядов (на слайдер, в шапку) — увеличенных карточек нет
            try {
                Lampa.Controller.listener.follow('toggle', function (e) {
                    if (e.name !== 'items_line') $('.items-line .card.fd-cur').removeClass('fd-cur');
                });
            } catch (e) { }
            // Эффект Apple TV для мыши: карточка под курсором наклоняется к нему (до 8°),
            // по ней скользит блик. С пульта — просто увеличение
            var tilt = function (view, e) {
                var r = view.getBoundingClientRect();
                var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                x = Math.max(0, Math.min(1, x)); y = Math.max(0, Math.min(1, y));
                view.style.setProperty('--fd-ry', ((x - 0.5) * 16).toFixed(2) + 'deg');
                view.style.setProperty('--fd-rx', ((0.5 - y) * 16).toFixed(2) + 'deg');
                view.style.setProperty('--fd-gx', (x * 100).toFixed(1) + '%');
                view.style.setProperty('--fd-gy', (y * 100).toFixed(1) + '%');
                var dist = Math.min(1, Math.sqrt((x - 0.5) * (x - 0.5) + (y - 0.5) * (y - 0.5)) * 1.6);
                view.style.setProperty('--fd-go', (0.12 + dist * 0.28).toFixed(2));
                if (!view.querySelector('.fd-glare')) $(view).append('<div class="fd-glare"></div>');
                view.classList.add('fd-tilt');
            };
            var flat = function (view) {
                view.classList.remove('fd-tilt');
                view.style.removeProperty('--fd-rx');
                view.style.removeProperty('--fd-ry');
            };
            var pending = null;
            // слушаем в фазе захвата: Lampa сама может остановить mousemove
            var lastView = null;
            document.addEventListener('mousemove', function (ev) {
                var view = ev.target && ev.target.closest ? ev.target.closest('.items-line .card .card__view') : null;
                if (lastView && lastView !== view) { flat(lastView); lastView = null; }
                if (!view) return;
                lastView = view;
                if (pending) { pending.view = view; pending.ev = ev; return; }
                pending = { view: view, ev: ev };
                requestAnimationFrame(function () { var p = pending; pending = null; if (p) tilt(p.view, p.ev); });
                setTimeout(function () { var p = pending; pending = null; if (p) tilt(p.view, p.ev); }, 40);
            }, true);

            $(document).on('mouseleave', '.items-line .fd-shelf', function () {
                var en = Lampa.Controller.enabled();
                if (!en || en.name !== 'items_line') $(this).find('.card.fd-cur').removeClass('fd-cur');
                else $(this).find('.card.fd-cur').not('.focus').removeClass('fd-cur');
            });
        }
    };

