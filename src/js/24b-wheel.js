    /* ------------------------------------------------------------------ */
    /* Масштаб и колесо мыши                                               */
    /* ------------------------------------------------------------------ */

    // Lampa сама крутит страницу колесом шагами по 150px поверх обычной прокрутки — прокрутка
    // дёргается. Отключаем её шаги у прокрутки под мышью; само событие колеса идёт дальше
    // (по нему код Fluidity узнаёт, что человек сам крутит страницу)
    var Wheel = {
        // Все размеры — из макета для экрана шириной 2560 и умножаются на --dk (ширина окна / 2560)
        scale: function () {
            var k = Math.max(0.4, Math.min(1.6, window.innerWidth / 2560));
            document.documentElement.style.setProperty('--dk', k.toFixed(4));
        },

        init: function () {
            var self = this;
            this.scale();
            window.addEventListener('resize', function () { self.scale(); });
            var quiet = function (e) {
                var sc = e.target && e.target.closest && e.target.closest('.scroll');
                for (; sc; sc = sc.parentElement && sc.parentElement.closest('.scroll')) {
                    var inst = sc.Scroll;
                    if (!inst || inst.fldeskQuiet) continue;
                    inst.fldeskQuiet = true;
                    inst.wheel = function () { };
                    try { Object.defineProperty(inst, 'onWheel', { configurable: true, get: function () { return null; }, set: function () { } }); } catch (x) { }
                }
            };
            document.addEventListener('wheel', quiet, { capture: true, passive: true });
            document.addEventListener('mousewheel', quiet, { capture: true, passive: true });
        }
    };

