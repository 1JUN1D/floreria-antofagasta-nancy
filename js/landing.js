// ===================================
// LANDING PAGE JS - Antofagasta
// Catálogo con prioridad por categoría + Conversiones Google Ads
// ===================================

// --- DATOS DEL CATÁLOGO COMPLETO (no se borra nada) ---
// Lo que se muestra se define en js/super-ofertas.js
const allProducts = [
    {"id":49,"code":"049","name":"Homenaje Eterno","price":110000,"image":"../assets/49-600.webp","description":"Rosas rojas, lirio blanco y flores blancas entre abundante follaje, presentados en atril de madera con cinta de dedicatoria.","categories":["funebres","rosas"]},
    {"id":50,"code":"050","name":"Corazón de Paz","price":103400,"image":"../assets/50-600.webp","description":"Corazón de flores blancas acompañado de rosas, lirios y margaritas, enmarcado en follaje y presentado en atril con cinta de dedicatoria.","categories":["funebres","rosas"]},
    {"id":51,"code":"051","name":"Luz Serena","price":75900,"image":"../assets/51-600.webp","description":"Arreglo de rosas y crisantemos blancos con gypsophila y follaje verde, presentado con envoltura blanca, lazo y cinta de dedicatoria.","categories":["funebres","rosas"]},
    {"id":52,"code":"052","name":"Corazón Celestial","price":106000,"image":"../assets/52-600.webp","description":"Corazón floral azul con lirios y margaritas blancas, detalles de gypsophila y follaje verde, sobre atril de madera con cinta de dedicatoria.","categories":["funebres"]},
    {"id":32,"code":"032","name":"Sinfonía Rubí","price":77000,"image":"../assets/32-600.webp","description":"Lirios fucsias y rosas rosadas entre delicadas flores blancas, con envoltura burdeos y lazo de encaje.","categories":["ramos","rosas"]},
    {"id":33,"code":"033","name":"Encanto Oriental","price":48000,"image":"../assets/33-600.webp","description":"Lirios de tonos frambuesa y bordes blancos con follaje fresco, papel rosa suave y cintas fucsias.","categories":["ramos"]},
    {"id":34,"code":"034","name":"Caricia Rosa","price":19000,"image":"../assets/34-600.webp","description":"Gerberas rosadas acompañadas de gypsophila, en papel pastel con bordes dorados y lazo satinado.","categories":["ramos","gerberas"]},
    {"id":35,"code":"035","name":"Pasión Carmesí","price":23000,"image":"../assets/35-600.webp","description":"Gerberas rojas con flores blancas y follaje verde, envueltas en papel crema con lazo rojo.","categories":["ramos","gerberas"]},
    {"id":36,"code":"036","name":"Sol Campestre","price":20000,"image":"../assets/36-600.webp","description":"Girasoles luminosos con margaritas, flores blancas y eucalipto, en papel kraft con cinta negra.","categories":["ramos","girasoles"]},
    {"id":37,"code":"037","name":"Amanecer Pastel","price":20000,"image":"../assets/37-600.webp","description":"Girasol amarillo y rosas rosadas entre gypsophila y eucalipto, con envoltura rosa y lila.","categories":["ramos","girasoles","rosas"]},
    {"id":38,"code":"038","name":"Susurro Rosado","price":11000,"image":"../assets/38-600.webp","description":"Rosa rosada rodeada de gypsophila y delicados detalles vegetales, con papel rosa y gris y lazo satinado.","categories":["ramos","rosas"]},
    {"id":39,"code":"039","name":"Destello de Lirio","price":10000,"image":"../assets/39-600.webp","description":"Lirio blanco con matices rosados entre gypsophila, presentado en envoltura fucsia con cinta lila.","categories":["ramos"]},
    {"id":40,"code":"040","name":"Romance Natural","price":16500,"image":"../assets/40-600.webp","description":"Rosa roja y lirio blanco con gypsophila y follaje, en papel kraft con cinta tricolor.","categories":["ramos","rosas"]},
    {"id":41,"code":"041","name":"Dulce Aurora","price":52800,"image":"../assets/41-600.webp","description":"Rosas rosadas y crema junto a lirios rosados y gypsophila, con envoltura pastel y moño satinado.","categories":["ramos","rosas"]},
    {"id":42,"code":"042","name":"Corazón de Kitty","price":89100,"image":"../assets/42-600.webp","description":"Flores rosadas, blancas y amarillas con peluche de Hello Kitty, en caja corazón decorada con perlas y lazo rosa.","categories":["rosas","girasoles","especiales","premium"]},
    {"id":43,"code":"043","name":"Caja Pasión","price":61600,"image":"../assets/43-600.webp","description":"Rosas rojas con delicadas flores blancas y follaje, en caja negra con elegante lazo rojo.","categories":["rosas","especiales"]},
    {"id":44,"code":"044","name":"Jardín Lavanda","price":41800,"image":"../assets/44-600.webp","description":"Rosas lilas, crisantemos y alstroemerias moradas con flores blancas y follaje, en envoltura lavanda.","categories":["ramos","rosas"]},
    {"id":45,"code":"045","name":"Abrazo Inolvidable","price":220000,"image":"../assets/45-600.webp","description":"Oso de peluche crema junto a rosas rojas y detalle floral blanco en forma de inicial y corazón, con papel negro y lazo rosa.","categories":["ramos","rosas","especiales","premium"]},
    {"id":46,"code":"046","name":"Armonía de Rosas","price":45100,"image":"../assets/46-600.webp","description":"Rosas rojas y crema entre gypsophila, con envoltura nacarada de bordes metalizados y lazo dorado.","categories":["ramos","rosas"]},
    {"id":47,"code":"047","name":"Elegancia Escarlata","price":38500,"image":"../assets/47-600.webp","description":"Rosas rojas con delicadas flores blancas, envueltas en papel negro de bordes dorados y lazo rojo.","categories":["ramos","rosas"]},
    {"id":48,"code":"048","name":"Caja Romance Imperial","price":110000,"image":"../assets/48-600.webp","description":"Rosas rojas y blancas entre gypsophila y follaje, presentadas en caja negra de acabado elegante.","categories":["rosas","especiales","premium"]},
    {"id": 1, "code": "001", "name": "Ramo de rosas rosadas en tul", "price": 34375, "image": "../assets/1-600.webp", "description": "Seis rosas rosadas con gypsophila, envueltas en papel y tul rosado con moño de cinta. Un ramo suave para decir te quiero sin ocasión especial.", "categories": ["ramos", "rosas", "precio-medio"]},
    {"id": 2, "code": "002", "name": "Tres rosas rojas", "price": 20625, "image": "../assets/2-600.webp", "description": "Ramo de tres rosas rojas con gypsophila en papel blanco, cerrado con cordón natural. Un detalle sencillo para cumpleaños y aniversarios.", "categories": ["ramos", "rosas", "precio-bajo"]},
    {"id": 3, "code": "003", "name": "Cartera de rosas rojas con globo corazón", "price": 52250, "image": "../assets/3-600.webp", "description": "Cartera blanca acolchada con rosas rojas, follaje y un globo metálico en forma de corazón, rematada con moño rojo. Llega lista para entregar en la mano.", "categories": ["rosas", "especiales", "precio-medio"]},
    {"id": 4, "code": "004", "name": "Rosas rojas con Ferrero y dedicatoria", "price": 61875, "image": "../assets/4-600.webp", "description": "Ramo de rosas rojas con nueve bombones Ferrero Rocher al centro, gypsophila y papel negro, con tarjeta para tu dedicatoria.", "categories": ["ramos", "rosas", "especiales", "premium", "precio-medio"]},
    {"id": 5, "code": "005", "name": "Rosas rojas y Ferrero en papel negro", "price": 48125, "image": "../assets/5-600.webp", "description": "Rosas rojas con bombones Ferrero Rocher y gypsophila en papel negro, cerrado con cinta dorada y roja. Elegante para aniversarios.", "categories": ["ramos", "rosas", "especiales", "precio-medio"]},
    {"id": 6, "code": "006", "name": "Rosas rojas con margaritas blancas", "price": 38500, "image": "../assets/6-600.webp", "description": "Ramo de rosas rojas entre margaritas blancas, envuelto en papel azul petróleo con cinta blanca. Fresco y alegre.", "categories": ["ramos", "rosas", "precio-medio"]},
    {"id": 7, "code": "007", "name": "Seis rosas rojas en nube de gypsophila", "price": 33000, "image": "../assets/7-600.webp", "description": "Seis rosas rojas rodeadas de gypsophila, en papel rosado con sello de Afrodita. El clásico romántico en tamaño justo.", "categories": ["ramos", "rosas", "precio-bajo"]},
    {"id": 8, "code": "008", "name": "Girasoles y rosas rojas en arpillera", "price": 48125, "image": "../assets/8-600.webp", "description": "Dos girasoles con rosas rojas y gypsophila, envueltos en arpillera con moño de cinta natural. Un detalle cálido y luminoso.", "categories": ["ramos", "girasoles", "rosas", "precio-medio"]},
    {"id": 9, "code": "009", "name": "Tres girasoles en papel negro", "price": 43750, "image": "../assets/9-600.webp", "description": "Tres girasoles con gypsophila y follaje, en papel negro con moño a cuadros. Contraste fuerte y mucha luz.", "categories": ["ramos", "girasoles", "precio-medio"]},
    {"id": 10, "code": "010", "name": "Girasoles con Ferrero en papel dorado", "price": 60000, "image": "../assets/10-600.webp", "description": "Ramo abundante de girasoles con caja de bombones Ferrero Rocher, en papel dorado con moño amarillo. Para felicitar en grande.", "categories": ["ramos", "girasoles", "especiales", "premium", "precio-medio"]},
    {"id": 11, "code": "011", "name": "Canasta de flores con peluche", "price": 81250, "image": "../assets/11-600.webp", "description": "Canasta de mimbre con claveles, alstroemerias y statice morado, un peluche azul y mariposa decorativa. Ideal para cumpleaños y nacimientos.", "categories": ["especiales", "premium", "precio-alto"]},
    {"id": 12, "code": "012", "name": "Caja redonda de rosas rosadas", "price": 57750, "image": "../assets/12-600.webp", "description": "Caja sombrerera blanca con rosas rosadas a ras, moño de cinta salmón y tarjeta. Se ve ordenada y dura bonita en la mesa.", "categories": ["rosas", "especiales", "precio-medio"]},
    {"id": 13, "code": "013", "name": "Ramo de rosas rojas compacto", "price": 82500, "image": "../assets/13-600.webp", "description": "Ramo compacto y abundante de rosas rojas en papel blanco con cinta roja. Para cuando el mensaje tiene que ser claro.", "categories": ["ramos", "rosas", "premium", "precio-medio"]},
    {"id": 14, "code": "014", "name": "Lirios rosados", "price": 35000, "image": "../assets/14-600.webp", "description": "Ramo de lirios rosados con follaje en papel rosado. Perfumado y vistoso; los botones siguen abriendo en casa.", "categories": ["ramos", "precio-medio"]},
    {"id": 15, "code": "015", "name": "Gerberas y rosas rosadas con eucalipto", "price": 48125, "image": "../assets/15-600.webp", "description": "Gerberas rosadas, rosas y eucalipto en papel rosado con moño crema. Dulce y luminoso.", "categories": ["ramos", "rosas", "precio-medio"]},
    {"id": 16, "code": "016", "name": "Alstroemerias y claveles rosados", "price": 52500, "image": "../assets/16-600.webp", "description": "Ramo generoso de alstroemerias y claveles en tonos rosados, papel blanco y cinta lila. Duran muchos días en florero.", "categories": ["ramos", "precio-medio"]},
    {"id": 17, "code": "017", "name": "Rosas rojas y lirios blancos", "price": 49500, "image": "../assets/17-600.webp", "description": "Rosas rojas con lirios blancos y gypsophila en papel blanco. Un ramo con presencia para aniversarios y disculpas.", "categories": ["ramos", "rosas", "precio-medio"]},
    {"id": 18, "code": "018", "name": "Arreglo de condolencias de gerberas blancas", "price": 68750, "image": "../assets/18-600.webp", "description": "Arreglo en forma de cono con gerberas y margaritas blancas, gladiolos y gypsophila. Sobrio, para velorio o misa.", "categories": ["funebres", "precio-medio"]},
    {"id": 19, "code": "019", "name": "Arreglo fúnebre de rosas blancas y gerberas", "price": 86625, "image": "../assets/19-600.webp", "description": "Arreglo bajo de rosas blancas, gerberas rosadas y lirio con cinta de dedicatoria impresa con el nombre de la familia.", "categories": ["funebres", "rosas", "precio-medio"]},
    {"id": 20, "code": "020", "name": "Arreglo fúnebre de rosas y lirios blancos", "price": 89375, "image": "../assets/20-600.webp", "description": "Arreglo amplio de rosas y lirios blancos con follaje y tarjeta de condolencias. Para despedir con respeto.", "categories": ["funebres", "rosas", "precio-alto"]},
    {"id": 21, "code": "021", "name": "Corazón fúnebre en atril", "price": 93500, "image": "../assets/21-600.webp", "description": "Corazón de claveles blancos con rosas en atril de madera y cinta con dedicatoria impresa.", "categories": ["funebres", "precio-alto"]},
    {"id": 22, "code": "022", "name": "Corona fúnebre blanca en atril", "price": 85000, "image": "../assets/22-600.webp", "description": "Corona redonda de flores blancas en atril de madera con cinta de dedicatoria impresa.", "categories": ["funebres", "precio-alto"]},
    {"id": 23, "code": "023", "name": "Coronas en atril, blanca y rosada", "price": 87500, "image": "../assets/23-600.webp", "description": "Coronas de flores en atril de madera, una blanca y una rosada, cada una con su cinta de dedicatoria impresa.", "categories": ["funebres", "precio-alto"]},
    {"id": 24, "code": "024", "name": "Ramo de rosas mixtas con mariposas", "price": 185625, "image": "../assets/24-600.webp", "description": "Ramo grande de rosas rojas, rosadas y blancas en nube de gypsophila, envuelto en papel rosado con lunares negros y mariposas decorativas. Para sorprender en grande.", "categories": ["ramos", "rosas", "premium", "precio-alto"]},
    {"id": 25, "code": "025", "name": "Ramo gigante de rosas rojas y rosadas", "price": 247500, "image": "../assets/25-600.webp", "description": "Ramo abundante de rosas rojas y rosadas con borde de gypsophila y mariposas decorativas, envuelto en papel negro. El ramo más grande del catálogo, para una ocasión que no se olvida.", "categories": ["ramos", "rosas", "premium", "precio-alto"]},
    {"id": 26, "code": "026", "name": "Ramo de rosas rosadas en nube de gypsophila", "price": 189750, "image": "../assets/26-600.webp", "description": "Rosas rosadas a ras rodeadas de gypsophila, en papel rosado y blanco. Suave, abundante y muy romántico.", "categories": ["ramos", "rosas", "premium", "precio-alto"]},
    {"id": 27, "code": "027", "name": "Rosas rojas y blancas en papel perla", "price": 103125, "image": "../assets/27-600.webp", "description": "Ramo de rosas rojas y blancas con gypsophila en papel perla, cerrado con moño burdeos y tarjeta para tu dedicatoria.", "categories": ["ramos", "rosas", "premium", "precio-alto"]},
    {"id": 28, "code": "028", "name": "Rosas rojas y blancas en negro y dorado", "price": 89375, "image": "../assets/28-600.webp", "description": "Rosas rojas y blancas con follaje dorado en papel negro, tarjeta For You y moño burdeos con perlas. Elegante para aniversarios y cumpleaños.", "categories": ["ramos", "rosas", "premium", "precio-alto"]},
    {"id": 29, "code": "029", "name": "Ramo de graduación de rosas blancas", "price": 89375, "image": "../assets/29-600.webp", "description": "Rosas blancas con gypsophila y eucalipto en papel negro y dorado, con mini birrete y cintas de graduación. Para felicitar al graduado.", "categories": ["ramos", "rosas", "precio-alto"]},
    {"id": 30, "code": "030", "name": "Ramo de graduación con oso de peluche", "price": 81250, "image": "../assets/30-600.webp", "description": "Oso de peluche con birrete y toga entre claveles blancos, flores rojas y alhelíes, en papel burdeos con moño. Un regalo de graduación que se guarda.", "categories": ["ramos", "especiales", "precio-alto"]},
    {"id": 31, "code": "031", "name": "Ramo de graduación con birrete", "price": 55000, "image": "../assets/31-600.webp", "description": "Rosas crema y rosadas con eucalipto y gypsophila en papel negro, con birrete y borla dorada. Un detalle de graduación en tamaño justo.", "categories": ["ramos", "rosas", "precio-medio"]}
];

// Solo los productos de la Súper Oferta (los demás quedan ocultos)
const products = superOfertasAplicar(allProducts);



/* ============================================================
   PROMOCIÓN DE LA SEMANA
   Contador semanal (cierra cada domingo a las 23:59) y banner
   de sección. Todo el movimiento se hace con transform/opacity,
   así el navegador lo resuelve en la GPU y no re-calcula el layout.
   ============================================================ */
var semanaCdTimer = null;

/* La promo cierra el domingo de la semana en curso a las 23:59:59
   (hora local del visitante). Se recalcula sola: el lunes parte de nuevo,
   así que no hay que editar fechas cada semana. */
function semanaDeadline() {
    var now = new Date();
    var end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
    var dow = now.getDay(); // 0 = domingo
    end.setDate(end.getDate() + (dow === 0 ? 0 : 7 - dow));
    return end.getTime();
}

function semanaTimeLeft() {
    var diff = semanaDeadline() - Date.now();
    if (diff <= 0) return null;
    return {
        d: Math.floor(diff / 86400000),
        h: Math.floor(diff / 3600000) % 24,
        m: Math.floor(diff / 60000) % 60,
        s: Math.floor(diff / 1000) % 60
    };
}

function semanaCountdownHTML(compact) {
    var labels = { d: 'días', h: 'hrs', m: 'min', s: 'seg' };
    var units = ['d', 'h', 'm', 's'].map(function (u) {
        return '<div class="semana-cd-unit"><span class="semana-cd-num" data-cd="' + u + '">--</span>' +
               '<span class="semana-cd-lbl">' + labels[u] + '</span></div>';
    }).join('');
    return '<div class="semana-countdown' + (compact ? ' semana-cd-compact' : '') + '" data-semana-cd>' + units + '</div>';
}

function startSemanaCountdown() {
    if (semanaCdTimer) { clearInterval(semanaCdTimer); semanaCdTimer = null; }
    function tick() {
        var t = semanaTimeLeft();
        var boxes = document.querySelectorAll('[data-semana-cd]');
        if (!boxes.length) return;
        for (var i = 0; i < boxes.length; i++) {
            if (!t) { boxes[i].innerHTML = '<div class="semana-cd-unit"><span class="semana-cd-num">¡HOY!</span><span class="semana-cd-lbl">último día</span></div>'; continue; }
            var nums = boxes[i].querySelectorAll('[data-cd]');
            for (var j = 0; j < nums.length; j++) {
                var v = t[nums[j].getAttribute('data-cd')];
                var txt = v < 10 ? '0' + v : '' + v;
                if (nums[j].textContent !== txt) nums[j].textContent = txt;
            }
        }
    }
    tick();
    semanaCdTimer = setInterval(tick, 1000);
}

function semanaBannerHTML(count) {
    return '<div class="semana-banner">' +
             '<div class="semana-banner-text">' +
               '<h2><span class="semana-crown"></span>Promoción de la <span class="semana-gold">Semana</span></h2>' +
               '<p>' + count + ' arreglos seleccionados con hasta <strong>22% de descuento</strong> · Solo hasta el domingo</p>' +
             '</div>' +
             semanaCountdownHTML(false) +
           '</div>';
}

function semanaCardOverlay(product) {
    if (!product.semana) return '';
    var badge = '';
    if (product.originalPrice && product.originalPrice > product.price) {
        var off = Math.round((1 - product.price / product.originalPrice) * 100);
        badge = '<div class="semana-savings">-' + off + '%<small>DCTO</small></div>';
    }
    return '<div class="semana-ribbon"><span class="semana-spark"></span> PROMO DE LA SEMANA <span class="semana-spark"></span></div>' + badge;
}

// --- VARIABLES GLOBALES ---
let currentLandingFilter = 'todos';
let currentSearchQuery = '';
let LANDING_PRIORITY_TAG = '';

// --- QUITAR TILDES para búsqueda ---
function removeAccents(str) {
    return str.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// --- FORMATEO DE PRECIO (CLP) ---
function formatCLP(price) {
    if (price === 0) return 'Cotización';
    return new Intl.NumberFormat('es-CL', {
        style: 'currency', currency: 'CLP', minimumFractionDigits: 0, maximumFractionDigits: 0
    }).format(price);
}
// Alias por compatibilidad
function formatCOP(price) { return formatCLP(price); }

/* ============================================================
   PROMOCIÓN ARREGLOS FÚNEBRES
   Los productos con funebrePromo: true se muestran justo debajo
   de la Promoción de la Semana, con su propio banner, y en un
   flyer flotante que se cierra solo a los 5 segundos.
   ============================================================ */
function funebreBannerHTML(list) {
    var maxOff = 0;
    list.forEach(function (p) {
        if (p.originalPrice > p.price) maxOff = Math.max(maxOff, Math.round((1 - p.price / p.originalPrice) * 100));
    });
    return '<div class="funebre-banner" id="promo-funebre">' +
             '<div class="funebre-banner-text">' +
               '<h2>Promoción <span class="funebre-silver">Arreglos Fúnebres</span></h2>' +
               '<p>Acompaña con respeto y cariño en los momentos difíciles · Despacho a domicilio en Antofagasta</p>' +
             '</div>' +
             '<div class="funebre-banner-tag">Hasta ' + maxOff + '% de descuento</div>' +
           '</div>';
}

function funebreCardOverlay(product) {
    if (!product.funebrePromo || product.semana) return '';
    var badge = '';
    if (product.originalPrice && product.originalPrice > product.price) {
        var off = Math.round((1 - product.price / product.originalPrice) * 100);
        badge = '<div class="funebre-savings">-' + off + '%<small>DCTO</small></div>';
    }
    return '<div class="funebre-ribbon"><span></span> PROMO FÚNEBRE <span></span></div>' + badge;
}

function showFunebreFlyer() {
    var list = products.filter(function (p) { return p.funebrePromo; }).sort(function (a, b) { return a.price - b.price; });
    if (!list.length || document.getElementById('ff-overlay')) return;
    var items = list.map(function (p) {
        var off = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
        return '<button type="button" class="ff-item" data-code="' + p.code + '">' +
                 (off ? '<span class="ff-off">-' + off + '%</span>' : '') +
                 '<img src="' + p.image + '" alt="' + p.name + '">' +
                 '<div class="ff-info">' +
                   '<p class="ff-name">' + p.name + '</p>' +
                   (p.originalPrice ? '<span class="ff-old">Antes ' + formatCLP(p.originalPrice) + '</span>' : '') +
                   '<span class="ff-new">' + formatCLP(p.price) + '</span>' +
                 '</div>' +
               '</button>';
    }).join('');

    var overlay = document.createElement('div');
    overlay.className = 'ff-overlay';
    overlay.id = 'ff-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Promoción de arreglos fúnebres');
    overlay.innerHTML =
        '<div class="ff-card">' +
          '<button class="ff-close" type="button" aria-label="Cerrar">&times;</button>' +
          '<div class="ff-head">' +
            '<h3>Arreglos Fúnebres</h3>' +
            '<p>Acompaña con respeto a quienes más quieres</p>' +
          '</div>' +
          '<div class="ff-progress"><span></span></div>' +
          '<div class="ff-items">' + items + '</div>' +
          '<div class="ff-foot"><button class="ff-cta" type="button">Ver promoción</button></div>' +
        '</div>';
    document.body.appendChild(overlay);

    var timer = null;
    function close() {
        if (!overlay.parentNode) return;
        clearTimeout(timer);
        overlay.classList.remove('ff-show');
        document.removeEventListener('keydown', onKey);
        setTimeout(function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 380);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    overlay.querySelector('.ff-close').addEventListener('click', close);
    overlay.querySelectorAll('.ff-item').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var p = list.find(function (x) { return x.code === btn.getAttribute('data-code'); });
            close();
            if (p) orderWA(p.name, p.price, p.code);
        });
    });
    overlay.querySelector('.ff-cta').addEventListener('click', function () {
        close();
        var target = document.getElementById('promo-funebre');
        if (!target) {
            currentSearchQuery = '';
            var si = document.getElementById('search-input'); if (si) si.value = '';
            filterProducts('todos');
            target = document.getElementById('promo-funebre');
        }
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    document.addEventListener('keydown', onKey);

    requestAnimationFrame(function () {
        requestAnimationFrame(function () { overlay.classList.add('ff-show', 'ff-run'); });
    });
    timer = setTimeout(close, 5000); // se cierra solo a los 5 segundos
}

// Flyer flotante al cargar la landing
window.addEventListener('load', function () { setTimeout(showFunebreFlyer, 700); });

// --- ORDENAR PRODUCTOS: primero los de la categoría de la landing ---
function getSortedProducts(priorityTag) {
    const priority = [];
    const rest = [];
    products.forEach(p => {
        if (p.categories && p.categories.includes(priorityTag)) {
            priority.push(p);
        } else {
            rest.push(p);
        }
    });
    priority.sort((a, b) => a.price - b.price);
    rest.sort((a, b) => a.price - b.price);
    return [...priority, ...rest];
}

// --- ACTUALIZAR CONTADOR DE RESULTADOS ---
function updateResultsCount(count) {
    const counter = document.getElementById('results-count');
    if (counter) counter.textContent = count;
    const emptyState = document.getElementById('empty-state');
    if (emptyState) emptyState.style.display = count === 0 ? 'block' : 'none';
}

// --- FUNCIÓN PARA RENDERIZAR PRODUCTOS ---
function renderProducts(filters = [], limit = null) {
    const container = document.querySelector('.products-container');
    if (!container) return;

    let productsToDisplay = products;

    if (LANDING_PRIORITY_TAG) {
        productsToDisplay = getSortedProducts(LANDING_PRIORITY_TAG);
    }

    // Filtrar por categoría
    if (filters.length > 0 && filters[0] !== 'todos') {
        productsToDisplay = productsToDisplay.filter(p =>
            filters.some(f => p.categories && p.categories.includes(f))
        );
    }

    // Filtrar por búsqueda (sin tildes) - incluye código
    if (currentSearchQuery) {
        const query = removeAccents(currentSearchQuery);
        productsToDisplay = productsToDisplay.filter(p => {
            const name = removeAccents(p.name);
            const desc = removeAccents(p.description);
            const code = (p.code || '').toLowerCase();
            const cats = p.categories ? p.categories.map(c => removeAccents(c)).join(' ') : '';
            return name.includes(query) || desc.includes(query) || cats.includes(query) || code.includes(query);
        });
    }

    // Promoción de la Semana primero, después el resto de promociones
    const semanaProducts = productsToDisplay.filter(p => p.semana && !p.peluche).sort((a, b) => a.id - b.id);
    // Promoción Arreglos Fúnebres justo debajo de la Promo de la Semana
    const funebrePromo = productsToDisplay.filter(p => p.funebrePromo && !p.semana && !p.peluche).sort((a, b) => a.price - b.price);
    const promoProducts = productsToDisplay.filter(p => p.promo && !p.semana && !p.funebrePromo && !p.peluche);
    const nonPromoProducts = productsToDisplay.filter(p => !p.promo && !p.semana && !p.funebrePromo && !p.peluche);
    // Los peluches van siempre al final del catálogo
    const pelucheProducts = productsToDisplay.filter(p => p.peluche).sort((a, b) => a.id - b.id);
    productsToDisplay = [...semanaProducts, ...funebrePromo, ...promoProducts, ...nonPromoProducts, ...pelucheProducts];

    if (limit) {
        productsToDisplay = productsToDisplay.slice(0, limit);
    }

    updateResultsCount(productsToDisplay.length);

    const htmlParts = [];
    if (semanaProducts.length) htmlParts.push(semanaBannerHTML(semanaProducts.length));
    let funebreBannerDone = false;
    productsToDisplay.forEach(product => {
        if (!funebreBannerDone && product.funebrePromo && !product.semana && !product.peluche) {
            htmlParts.push(funebreBannerHTML(funebrePromo));
            funebreBannerDone = true;
        }
        const escapedName = product.name.replace(/'/g, "\\'");
        const hasVariations = Array.isArray(product.variations) && product.variations.length > 1;
        const imageHTML = hasVariations
            ? `<div class="product-image has-carousel" data-code="${product.code}">
                  ${product.variations.map((src, i) => `<img src="${src}" alt="${product.name} variante ${i+1}" class="carousel-img${i===0?' active':''}" data-index="${i}" loading="lazy">`).join('')}
                  <div class="carousel-dots">
                      ${product.variations.map((_, i) => `<span class="carousel-dot${i===0?' active':''}" data-index="${i}"></span>`).join('')}
                  </div>
                  <span class="carousel-counter"><span class="carousel-current">1</span>/${product.variations.length}</span>
              </div>`
            : `<div class="product-image">
                  <img src="${product.image}" alt="${product.name} - Flores a domicilio Antofagasta" width="600" height="600" loading="lazy">
              </div>`;
        const promoOverlay = product.semana ? semanaCardOverlay(product) : product.funebrePromo ? funebreCardOverlay(product) : (product.promo ? `
            <div class="promo-ribbon"><span class="promo-spark"></span> SÚPER OFERTA <span class="promo-spark"></span></div>
            <div class="promo-savings">-${Math.round((1 - product.price/product.originalPrice)*100)}%</div>
        ` : '');
        const peluchePriceHTML = `<div class="price-block">
                   <span class="peluche-note">Precio a consultar</span>
                   <span class="peluche-quote">Cotizar peluche</span>
               </div>`;
        const priceHTML = product.peluche ? peluchePriceHTML : product.originalPrice
            ? `<div class="price-block">
                   <span class="old-price">${formatCLP(product.originalPrice)}</span>
                   <span class="price promo-price">${formatCLP(product.price)}</span>
               </div>`
            : `<span class="price">${formatCLP(product.price)}</span>`;
        const productHTML = `
            <div class="product-item ${product.semana ? 'semana-card' : (product.peluche ? 'peluche-card' : (product.funebrePromo ? 'funebre-promo-card' : (product.promo ? 'promo-card' : '')))}" data-code="${product.code}">
                ${promoOverlay}
                ${product.peluche ? `<div class="peluche-ribbon">PELUCHE</div>` : ''}
                ${imageHTML}
                <div class="product-info">
                    <span class="product-code">Cód. ${product.code}</span>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-footer">
                        ${priceHTML}
                        <button class="btn-order" onclick="orderWA('${escapedName}', '${product.price}', '${product.code}')">
                            ${product.peluche ? 'Cotizar peluche' : 'Pedir por WhatsApp'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        htmlParts.push(productHTML);
    });
    container.innerHTML = htmlParts.join('');

    if (semanaProducts.length) startSemanaCountdown();
    initLandingCarousels();
}

// --- CAROUSEL para variaciones de producto ---
let landingCarouselTimers = [];
function initLandingCarousels() {
    landingCarouselTimers.forEach(t => clearInterval(t));
    landingCarouselTimers = [];
    document.querySelectorAll('.product-image.has-carousel').forEach(carousel => {
        const imgs = carousel.querySelectorAll('.carousel-img');
        const dots = carousel.querySelectorAll('.carousel-dot');
        const counter = carousel.querySelector('.carousel-current');
        if (imgs.length <= 1) return;
        let current = 0;
        const setActive = (idx) => {
            imgs[current].classList.remove('active');
            if (dots[current]) dots[current].classList.remove('active');
            current = (idx + imgs.length) % imgs.length;
            imgs[current].classList.add('active');
            if (dots[current]) dots[current].classList.add('active');
            if (counter) counter.textContent = current + 1;
        };
        const timer = setInterval(() => setActive(current + 1), 3000);
        landingCarouselTimers.push(timer);
        dots.forEach((dot, i) => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                setActive(i);
            });
        });
    });
}

// --- FUNCIONES DE WHATSAPP CON GOOGLE ADS CONVERSION ---
function contactWA() {
    const url = 'https://wa.me/56950163949?text=Hola,%20me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20flores.%20%C2%BFPodr%C3%ADan%20ayudarme%3F';
    afroditaConversion();
    window.open(url, '_blank');
}

// Registra la conversión de Google Ads sin esperar respuesta: WhatsApp se abre
// siempre, aunque la etiqueta no cargue o un bloqueador la impida.
function afroditaConversion() {
    try {
        gtag('event', 'conversion', {
            'send_to': 'AW-18558557619/rUFFCIeA5bwdELO7tJFF',
            'value': 1.0,
            'currency': 'CLP',
            'transport_type': 'beacon'
        });
    } catch (e) {}
}

function orderWA(productName, price, code) {
    const prefix = code ? `Cód. ${code} - ` : '';
    const value = parseFloat(price);
    const message = (!value || value === 0)
        ? `Hola, quiero cotizar el peluche ${prefix}${productName}. ¿Me das precio y disponibilidad?`
        : `Hola, me interesa ${prefix}${productName} (${formatCLP(value)}). ¿Podrías darme más información?`;
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/56950163949?text=${encodedMessage}`;
    afroditaConversion();
    window.open(url, '_blank');
}

// --- FILTRADO DE PRODUCTOS ---
function filterProducts(tag) {
    currentLandingFilter = tag;
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('data-filter') === tag) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    if (tag === 'todos') {
        renderProducts();
    } else {
        renderProducts([tag]);
    }
}

// --- INICIALIZAR CATÁLOGO COMPLETO ---
function injectSemanaFilterChip() {
    const bar = document.querySelector('.filters-container');
    if (!bar || bar.querySelector('[data-filter="semana"]')) return;
    if (!products.some(p => p.semana)) return;
    const chip = document.createElement('button');
    chip.className = 'filter-btn semana-filter';
    chip.setAttribute('data-filter', 'semana');
    chip.textContent = ' Promo de la Semana';
    const todos = bar.querySelector('[data-filter="todos"]');
    if (todos && todos.nextSibling) bar.insertBefore(chip, todos.nextSibling);
    else bar.appendChild(chip);
}

function injectPeluchesFilterChip() {
    const bar = document.querySelector('.filters-container');
    if (!bar || bar.querySelector('[data-filter="peluches"]')) return;
    if (!products.some(p => p.peluche)) return;
    const chip = document.createElement('button');
    chip.className = 'filter-btn peluche-filter';
    chip.setAttribute('data-filter', 'peluches');
    chip.textContent = 'Peluches';
    bar.appendChild(chip); // siempre al final de la barra de filtros
}

function initCatalog() {
    window._catalogInitialized = true;
    superOfertasAjustarFiltros(products);
    injectSemanaFilterChip();
    injectPeluchesFilterChip();
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            filterProducts(this.getAttribute('data-filter'));
        });
    });

    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentSearchQuery = this.value.trim();
            if (searchClear) searchClear.style.display = currentSearchQuery ? 'block' : 'none';
            if (currentLandingFilter === 'todos') {
                renderProducts();
            } else {
                renderProducts([currentLandingFilter]);
            }
        });
    }
    if (searchClear) {
        searchClear.addEventListener('click', function() {
            searchInput.value = '';
            currentSearchQuery = '';
            this.style.display = 'none';
            if (currentLandingFilter === 'todos') {
                renderProducts();
            } else {
                renderProducts([currentLandingFilter]);
            }
        });
    }

    renderProducts();
}

// Inicializar automáticamente
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        if (!window._catalogInitialized) {
            initCatalog();
        }
    }, 50);
});

// --- ENTRADAS POR SECCIÓN (sin JS o con movimiento reducido todo queda visible) ---
document.addEventListener('DOMContentLoaded', function () {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var sel = '.hero-content > *, .final-cta .container > *, .footer-info > *, .so-banner > *';
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
        });
    }, { threshold: 0.12 });
    setTimeout(function () {
        document.querySelectorAll('section, footer').forEach(function (g) {
            g.querySelectorAll(sel).forEach(function (el, i) {
                el.style.setProperty('--rv-d', Math.min(i, 6) * 70 + 'ms');
                el.classList.add('rv');
                io.observe(el);
            });
        });
    }, 60);
});
