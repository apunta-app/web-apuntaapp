// El desplegable de idiomas del pie (hecho con tool/web/hacer_web.py): al
// elegir un idioma, a su página; y se recuerda para la próxima vez.
(function () {
    var s = document.querySelectorAll('select[data-idiomas]');
    for (var i = 0; i < s.length; i++) {
        s[i].addEventListener('change', function (ev) {
            var o = ev.target.options[ev.target.selectedIndex];
            try { localStorage.setItem('idiomaGastos', o.getAttribute('data-idioma')); } catch (e) {}
            location.href = o.value;
        });
    }
})();
