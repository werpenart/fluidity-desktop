    /* ------------------------------------------------------------------ */
    /* Масштаб                                                             */
    /* ------------------------------------------------------------------ */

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
        }
    };

