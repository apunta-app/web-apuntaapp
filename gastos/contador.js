// EL CONTADOR DE VISITAS DE LA WEB (decidido por Javier, 14 y 15/12/2026).
//
// Cloudflare Web Analytics: sin cookies, sin guardar la dirección IP y sin
// identificar a nadie. Cuenta las visitas por día, por país, por página y de
// dónde vienen (las marcas utm_source de los anuncios incluidas).
//
// QUÉ PÁGINAS LO LLEVAN:
//   - Todas las de /gastos/ (las de cada idioma y sus legales); lo ponen allí
//     tool/web/plantilla.html y tool/web/hacer_web.py del repositorio de
//     Apunta Gastos.
//   - Las de Apunta App para el móvil, desde el 15/12/2026, puesto a mano en
//     cada una: index.html, autonomos.html, politica-privacidad.html,
//     aviso-legal.html y terminos-condiciones.html.
// NO LO LLEVAN las del escritorio (gestorias.html y sus tres textos legales),
// ni los manuales, ni la hoja de venta.
//
// APAGADO MIENTRAS TOKEN ESTÉ VACÍO: sin token no se carga nada ni se manda
// nada a nadie. Para encenderlo basta con poner aquí el «token» del sitio que
// da Cloudflare (Web Analytics → Add a site → apuntaapp.com → el valor de
// "token" del fragmento que enseña) y publicar.
(function () {
    var TOKEN = '63485003d4e44c23850ecd0badf45aeb';
    if (!TOKEN) return;
    var s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
    document.head.appendChild(s);
})();
