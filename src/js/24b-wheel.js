    /* ------------------------------------------------------------------ */
    /* Колесо мыши                                                         */
    /* ------------------------------------------------------------------ */

    // Lampa сама крутит страницу колесом шагами по 150px поверх обычной прокрутки — прокрутка
    // дёргается. Отключаем её шаги у прокрутки под мышью; само событие колеса идёт дальше
    // (по нему код Fluidity узнаёт, что человек сам крутит страницу)
    var Wheel = {
        init: function () {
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

