/* Deutschway — lógica de la página.
   WhatsApp, productos y consumos viven en js/config.js. */

let selectedHours = DEFAULT_HOURS;
let fridgeWatts = 80;
let selectedRoom = "sala";
let currentLang = "es";
let introApi = null;

const ROOMS = [
  { id: "sala", devices: ["tv", "router", "ventilador", "luces"] },
  { id: "oficina", devices: ["laptop", "pc", "router", "luces"] },
  { id: "cocina", devices: ["nevera", "luces", "ventilador"] },
  { id: "cuarto", devices: ["cpap", "ventilador", "tv", "luces"] },
];

const CALC_PRESETS = [
  { id: "basico", devices: ["router", "luces"] },
  { id: "trabajo", devices: ["laptop", "router", "luces"] },
  { id: "nevera", devices: ["nevera", "router", "luces"] },
];

const DEVICE_ICON_PATHS = {
  tv: '<rect x="3" y="5" width="18" height="12" rx="1.6"/><path d="M8 21h8M12 17v4"/>',
  router: '<rect x="3" y="11" width="18" height="7" rx="2"/><path d="M7 11V8M12 11V6M17 11V8"/><circle cx="7.5" cy="14.5" r="0.7" fill="currentColor" stroke="none"/>',
  ventilador: '<circle cx="12" cy="11" r="2.2"/><path d="M12 8.8c1.8-3.6 5.4-2.6 5.2.2M12 13.2c-1.8 3.6-5.4 2.6-5.2-.2M14.2 11c3.6 1.8 2.6 5.4-.2 5.2M9.8 11c-3.6-1.8-2.6-5.4.2-5.2"/><path d="M12 13.4V20M9 20h6"/>',
  luces: '<path d="M9 18h6M10.2 21h3.6"/><path d="M12 3.2a5.6 5.6 0 0 1 3.3 10.1c-.6.5-.9 1.2-.9 2.1H9.6c0-.9-.3-1.6-.9-2.1A5.6 5.6 0 0 1 12 3.2z"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2.5 18.5h19"/>',
  pc: '<rect x="5" y="3.5" width="14" height="11" rx="1.5"/><path d="M8 19.5h8M12 14.5v5"/>',
  nevera: '<rect x="6.5" y="2.5" width="11" height="19" rx="1.6"/><path d="M6.5 10h11M9.2 6.2v2.2M9.2 13v3.2"/>',
  cpap: '<rect x="3" y="8" width="10" height="8" rx="2"/><path d="M13 12h3.4c1.8 0 3 1.1 3 2.8V18"/><circle cx="8" cy="12" r="1.4"/>',
};

const I18N = {
  es: {
    docTitle: "Deutschway — Tu casa nunca se apaga",
    metaDesc: "Deutschway: estaciones de energía de respaldo en Venezuela. Calcula tu consumo, elige el modelo exacto y cotiza por WhatsApp.",
    ogTitle: "Deutschway — Energía de respaldo exacta para tu casa",
    ogDesc: "Calcula qué estación necesitas, cuántas horas reales te rinde y cotiza por WhatsApp. Envíos a toda Venezuela.",
    skipContent: "Saltar al contenido",
    introSkip: "Saltar →",
    introPause: "Pausa",
    introResume: "Reanudar",
    introNext: "Siguiente →",
    introCalc: "Ir a la calculadora ↓",
    introAria: "Historia visual: una estación portátil Deutschway recorre la casa y mantiene cada habitación encendida",
    introPresent: "Una estación de energía portátil.",
    introPresentSub: "Sin gasolina, sin ruido y con asa para llevarla a cualquier sitio.",
    introOffice: "Llévatela a tu estudio.",
    introOfficeSub: "Sigue trabajando con Wi-Fi y laptop aunque se vaya la luz.",
    introKitchen: "Muévela a la cocina.",
    introKitchenSub: "Mantén tu nevera encendida sin que se dañe tu comida.",
    introLiving: "Úsala en la sala.",
    introLivingSub: "TV, luces y ventilador encendidos en silencio total.",
    introBedroom: "Duerme tranquilo en tu cuarto.",
    introBedroomSub: "0 ruido y 0 humo: ideal para habitaciones y apartamentos.",
    introClose: "Un solo equipo para toda tu casa.",
    introCloseSub: "Elige abajo qué quieres encender y te recomendamos el modelo.",
    logoAria: "Deutschway, inicio",
    navAria: "Principal",
    navCalc: "Calculadora",
    navCatalog: "Catálogo",
    navCompare: "Comparar",
    navPay: "Pagos y envíos",
    navFaq: "Preguntas",
    navStory: "▶ Esto somos",
    navWa: "WhatsApp",
    langAria: "Idioma",
    menuOpen: "Abrir menú",
    calcEyebrow: "Calculadora",
    calcTitle: "¿Qué estación necesitas?",
    calcLede: "Elige una habitación, enciende los equipos y te recomendamos el modelo.",
    roomsAria: "Habitaciones de la casa",
    roomSala: "Sala",
    roomOficina: "Oficina",
    roomCocina: "Cocina",
    roomCuarto: "Cuarto",
    houseHint: "Toca un equipo o usa la lista de abajo. Lo que marques se suma aunque cambies de habitación.",
    deviceRouter: "Router + módem",
    deviceLuces: "3 Bombillos LED",
    deviceFan: "Ventilador",
    deviceTv: "TV 50\"",
    deviceLaptop: "Laptop",
    devicePc: "PC de escritorio",
    deviceFridge: "Nevera eficiente",
    deviceCpap: "CPAP",
    ariaRouter: "Router + módem, 15 W",
    ariaLuces: "3 Bombillos LED, 27 W",
    ariaFan: "Ventilador, 60 W",
    ariaTv: "TV 50 pulgadas, 90 W",
    ariaLaptop: "Laptop, 50 W",
    ariaPc: "PC de escritorio, 150 W",
    ariaFridge: "Nevera eficiente, 80 o 150 W",
    ariaCpap: "CPAP, 40 W",
    liveTitle: "Encendido ahora",
    calcClear: "Limpiar",
    presetLights: "Internet y luces",
    presetWork: "Teletrabajo",
    presetFridge: "Nevera + básico",
    liveTotal: "W en total",
    liveEmpty: "Ningún equipo encendido",
    hoursTitle: "¿Por cuántas horas?",
    hourShort: "h",
    wattUnit: "W",
    resultEmpty: "Enciende al menos un equipo para ver tu recomendación",
    resultKicker: "Te recomendamos",
    recDetails: "Ver detalles de este modelo ↓",
    recForYou: "Recomendado para ti",
    loadOf: "{w} W de {max} W",
    removeDevice: "Quitar {name}",
    calcWa: "Cotizar por WhatsApp",
    picksMore: "Ver horas de los 5 modelos",
    hoursFine: "Horas = (Wh × 0,85) ÷ watts. Estimado técnico: el consumo real cambia con el equipo y la temperatura.",
    picked: "Vas a alimentar: {list}.",
    durationUnknown: "Sin dato de duración",
    durationLong: "Te dura más de 99 horas",
    durationOne: "Te dura unas {n} hora",
    durationMany: "Te dura unas {n} horas",
    recNone: "Ningún modelo cubre esta carga",
    recNoneHint: "Prueba quitando un equipo grande",
    recNoneMeta: "El consumo de {w} W supera lo que estos equipos pueden sostener.",
    recBadge: "Recomendado",
    noFit: "No entra",
    fridge150: "No recomendada para nevera de 150 W",
    noCover: "No cubre {w} W",
    shortFor: "Corto para {h} h",
    verdictFullSmall: "Para {h} h te recomendamos el {name}. Un modelo más pequeño no llega con este consumo.",
    verdictFull: "Para {h} h te basta el {name}. Es el más compacto que cubre tu carga.",
    verdictShort: "Ningún equipo cubre las {h} h con este consumo. El que más rinde es el {name}: cerca de {hours}.",
    verdictOver: "Este consumo ({w} W) no entra en el catálogo actual. Quita un aparato grande o escríbenos y lo revisamos.",
    fridgeNote: "La nevera eficiente se calcula a 80 W o 150 W de promedio, según lo que elijas. El compresor pide un pico al arrancar: las RIVER no se recomiendan para nevera de 150 W. Si tienes la etiqueta, mándanos una foto.",
    waDefault: "Hola Deutschway, quiero cotizar una estación de energía de respaldo. ¿Me ayudan a elegir el modelo según mi consumo?",
    waIntro: "Hola Deutschway, armé este cálculo en la página:",
    waHours: "Quiero cubrir: {h} h",
    waWatts: "Consumo estimado: {w} W",
    waDevices: "Equipos:",
    waNoDevices: "Todavía no marqué equipos.",
    waNoFit: "{name} ({wh} Wh): no entra",
    waRec: "Recomendación de la página: {name}",
    waRecNone: "Recomendación de la página: ninguno cubre esta carga.",
    waClose: "¿Me confirman disponibilidad, precio y envío a mi ciudad?",
    waProduct: "Hola Deutschway, quiero cotizar el {name} ({wh} Wh, {w} W). ¿Me confirman precio, disponibilidad y envío?",
    waSolar: "Hola Deutschway, quiero consultar paneles solares portátiles (160W / 220W / 400W) para cargar mi estación.",
    waUps: "Hola Deutschway, quiero consultar un mini UPS para router.",
    waProtect: "Hola Deutschway, quiero consultar protectores de voltaje para mi estación y electrodomésticos.",
    waCombo: "Hola Deutschway, quiero consultar un combo con instalación para dejar listos nevera, internet y luces.",
    waEurope: "Hola Deutschway, vivo en Europa y quiero coordinar el envío de respaldo a mi familia en Venezuela. ¿Me cotizan en euros o dólares?",
    consult: "Consultar",
    consultWa: "Consultar por WhatsApp",
    priceAsk: "Consultar",
    priceNoteAsk: "Precio a confirmar por WhatsApp.",
    priceNoteRef: "Precio de referencia, sin envío.",
    specBattery: "Batería",
    specOutput: "Salida",
    specSolar: "Panel ideal",
    specOutCont: "Salida continua",
    specSolarMax: "Panel máximo",
    specSolarCharge: "Carga solar aprox.",
    specPrice: "Precio",
    specData: "Dato",
    runtimeLight: "Internet y luces (40 W)",
    runtimeFan: "+ Ventilador (90 W)",
    runtimeFridge: "Nevera (150 W)",
    solarLine: "Panel máx. {max} · Carga solar aprox. {charge}",
    notRecommended: "No recomendada",
    tagEsencial: "Esencial",
    tagDaily: "Uso diario",
    tagFridge: "Nevera",
    tagHome: "Casa completa",
    tagMax: "Máximo respaldo",
    purposeRiverPlus: "Internet, luces, laptop, teléfonos",
    purposeRiverMax: "Lo anterior más ventilador o TV",
    purposeDeltaClassic: "Nevera eficiente, internet y luces",
    purposeDeltaMax: "Nevera, ventilador, TV y luces",
    purposeDeltaPro: "Casa o negocio pequeño",
    altRiverPlus: "Estación EcoFlow RIVER 3 Plus",
    altRiverMax: "Estación EcoFlow RIVER 3 Max",
    altDeltaClassic: "Estación EcoFlow DELTA 3 Classic",
    altDeltaMax: "Estación EcoFlow DELTA 3 Max",
    altDeltaPro: "Estación EcoFlow DELTA Pro 3",
    trustAria: "Estándar Deutschway",
    trust1Title: "Equipos originales",
    trust1Text: "Línea EcoFlow con garantía.",
    trust2Title: "Prueba real",
    trust2Text: "Verificamos cada equipo antes de entregar.",
    trust3Title: "Asesoría directa",
    trust3Text: "Te calculamos tu consumo real sin venderte de más.",
    trust4Title: "Envío asegurado",
    trust4Text: "Entregas y despachos a nivel nacional.",
    catalogEyebrow: "Catálogo",
    catalogTitle: "Cinco estaciones, una para cada carga",
    catalogLede: "Cada ficha muestra batería, salida, panel solar y horas de referencia. Eliges con números, no con promesas.",
    catalogNote: "Los precios se confirman al cotizar, junto con el envío a tu ciudad.",
    addonEyebrow: "Accesorios",
    addonTitle: "Completa tu respaldo",
    addonLede: "Accesorios útiles y de bajo costo para cargar, proteger y dejar lista tu casa.",
    addon1Title: "Paneles Solares Portátiles",
    addon1Text: "Carga tu estación con el sol en apagones largos.",
    addon2Title: "Mini UPS para Router",
    addon2Text: "Mantén el Wi-Fi encendido al instante desde un presupuesto accesible.",
    addon3Title: "Protectores de Voltaje",
    addon3Text: "Cuida tu estación y tus electrodomésticos de bajones y picos.",
    addon4Title: "Combos con Instalación",
    addon4Text: "Asesoría personalizada para dejar tu nevera, internet y luces listos.",
    tableEyebrow: "Comparativa técnica",
    tableTitle: "Horas de autonomía y paneles, lado a lado",
    tableLede: "Referencias de catálogo a 40 W, 90 W y 150 W, más el panel solar recomendado para cada modelo.",
    stepsEyebrow: "Cómo trabajamos",
    stepsTitle: "Tres pasos simples",
    step1Title: "Calcula tu consumo",
    step1Text: "Marca los equipos y las horas. La calculadora te muestra el modelo que cubre esa carga.",
    step2Title: "Confirma disponibilidad por WhatsApp",
    step2Text: "Te respondemos con el precio, el stock y el tiempo real de envío a tu ciudad.",
    step3Title: "Envío asegurado y respaldo",
    step3Text: "El equipo sale asegurado a toda Venezuela. Si algo no cuadra, hablas directo con nosotros.",
    vsEyebrow: "Comparativa rápida",
    vsTitle: "Estación silenciosa Deutschway vs. planta a gasolina",
    vsLede: "La planta sigue sirviendo afuera, para una obra o una carga muy grande. Dentro de casa, la estación se queda en la sala.",
    vsGas: "Planta a gasolina",
    vsUs: "Estación Deutschway",
    vsUse: "Uso dentro de casa",
    vsUseNo: "No. El humo y el monóxido no pueden quedarse en la sala.",
    vsUseYes: "Sí. La pones junto a la nevera, sin humo.",
    vsNoise: "Ruido",
    vsNoiseNo: "Fuerte. Se escucha en toda la cuadra.",
    vsNoiseYes: "Silenciosa. Puedes tenerla encendida mientras descansas.",
    vsFuel: "Combustible",
    vsFuelNo: "Gasolina. Hay que buscarla, guardarla y a veces hacer cola.",
    vsFuelYes: "Batería. Se recarga con la corriente de la casa o con sol.",
    vsStart: "Arranque",
    vsStartNo: "Hay que salir, jalar el cordón y esperar que prenda.",
    vsStartYes: "La dejas lista y responde enseguida, sin salir de casa.",
    vsElec: "Electrónica sensible",
    vsElecNo: "La corriente irregular puede dañar el televisor, el router o la laptop.",
    vsElecYes: "Onda pura, más segura para tus equipos.",
    vsCare: "Mantenimiento",
    vsCareNo: "Aceite, bujía, filtro y gasolina que se pone mala si la guardas.",
    vsCareYes: "Casi ninguno. La cargas y la usas.",
    payEyebrow: "Compra en Venezuela",
    payTitle: "Pagos y envíos",
    payLede: "Confirmas el monto por WhatsApp y pagas con el método que ya usas. Enviamos a todo el país con garantía.",
    shipTitle: "Envíos con garantía",
    shipLede: "El respaldo no se queda en un chat que después no contesta. Hablas con Deutschway de punta a punta.",
    ship1: "Envíos asegurados a toda Venezuela.",
    ship2: "Te escribimos cuando el equipo sale y cuando está por llegar.",
    ship3: "Antes de pagar te decimos el tiempo real a tu ciudad.",
    ship4: "Si el equipo llega con un problema, lo resolvemos contigo.",
    payHow: "Paga como te quede más fácil",
    payHowLede: "Zelle, USDT, efectivo en dólares o pago móvil. Eliges el método al confirmar la cotización.",
    payCash: "Efectivo USD",
    payMobile: "Pago Móvil",
    euKicker: "¿Estás en Europa?",
    euTitle: "¿Vives en Europa y quieres enviar respaldo a tu familia en Venezuela?",
    euText: "Nosotros coordinamos la entrega directa en Venezuela con foto de comprobación y soporte técnico para tu familia. Escríbenos y te cotizamos en euros o dólares.",
    euCta: "Coordinar envío desde Europa",
    faqEyebrow: "Dudas",
    faqTitle: "Preguntas frecuentes",
    faqLede: "Lo técnico, en claro. Si tu caso no está aquí, lo vemos por WhatsApp antes de que pagues.",
    faq1q: "¿Funciona con la corriente de Venezuela (110-120 V / 60 Hz)?",
    faq1a: "Sí. La salida es de 110–120 V y 60 Hz, la misma corriente de la casa. Conectas el router, la lámpara o la laptop como en un tomacorriente normal.",
    faq2q: "¿Cuánto tarda la carga solar?",
    faq2a: "Depende del modelo y del panel. Con el panel ideal, la carga aproximada es: RIVER 3 Plus unas 2,5 h, RIVER 3 Max y DELTA 3 Classic unas 3,5 h, DELTA 3 Max unas 6,5 h y DELTA Pro 3 unas 7 h. El sol real, la hora y la sombra cambian ese tiempo. En el catálogo ves el panel ideal y el máximo de cada equipo.",
    faq3q: "¿Puedo conectar una nevera o un aire acondicionado?",
    faq3a: "Una nevera eficiente sí, a partir del DELTA 3 Classic. El compresor pide un pico al arrancar, por eso las RIVER no se recomiendan para nevera de 150 W. Un aire acondicionado de pared casi nunca entra: consume más de lo que estas estaciones pueden sostener. Cuéntanos el equipo y te decimos con claridad, antes de que pagues.",
    faq4q: "¿Hacen envíos y dan garantía?",
    faq4a: "Sí. Enviamos a toda Venezuela, con el equipo asegurado. En las ciudades principales el envío suele tardar de 24 a 72 horas hábiles. Si estás más lejos, te pasamos el tiempo y el costo antes de cerrar la compra. La garantía la atiendes directo con nosotros.",
    ctaEyebrow: "Siguiente paso",
    ctaTitle: "Confirma el modelo que te recomendó la calculadora",
    ctaLede: "Escríbenos por WhatsApp. Te confirmamos disponibilidad, precio con envío y el tiempo de entrega a tu ciudad.",
    ctaWa: "Escribir por WhatsApp",
    footerTag: "Energía inteligente",
    footerNote: "Estaciones de respaldo para casas y negocios en Venezuela. Cálculo claro, compra con respaldo.",
    footerContact: "Contacto",
    footerWa: "WhatsApp:",
    footerMail: "Correo:",
    footerCountry: "Venezuela",
    footerHours: "Horario",
    footerDays: "Lunes a sábado",
    footerLegal: "© 2026 Deutschway. Todos los derechos reservados.",
    waFloat: "Escribir por WhatsApp",
    noscript: "Para ver el catálogo y la calculadora, activa JavaScript en el navegador."
  },
  ru: {
    docTitle: "Deutschway — Ваш дом никогда не гаснет",
    metaDesc: "Deutschway: станции резервного питания в Венесуэле. Рассчитайте потребление, выберите точную модель и запросите цену в WhatsApp.",
    ogTitle: "Deutschway — Точный резерв энергии для вашего дома",
    ogDesc: "Рассчитайте, какая станция вам нужна, сколько реальных часов она проработает, и запросите цену в WhatsApp. Доставка по всей Венесуэле.",
    skipContent: "Перейти к содержимому",
    introSkip: "Пропустить →",
    introPause: "Пауза",
    introResume: "Продолжить",
    introNext: "Далее →",
    introCalc: "К калькулятору ↓",
    introAria: "Визуальная история: портативная станция Deutschway проходит по дому и держит каждую комнату включённой",
    introPresent: "Портативная электростанция.",
    introPresentSub: "Без бензина, без шума и с ручкой — можно носить куда угодно.",
    introOffice: "Возьмите её в кабинет.",
    introOfficeSub: "Работайте за ноутбуком с Wi-Fi, даже когда нет света.",
    introKitchen: "Перенесите на кухню.",
    introKitchenSub: "Поддерживайте работу холодильника, чтобы продукты не испортились.",
    introLiving: "Используйте в гостиной.",
    introLivingSub: "Телевизор, свет и вентилятор работают в полной тишине.",
    introBedroom: "Спите спокойно в спальне.",
    introBedroomSub: "0 шума и 0 дыма: идеально для комнат и квартир.",
    introClose: "Одно устройство для всего дома.",
    introCloseSub: "Выберите ниже нужные приборы — мы подберём модель.",
    logoAria: "Deutschway, главная",
    navAria: "Основное меню",
    navCalc: "Калькулятор",
    navCatalog: "Каталог",
    navCompare: "Сравнить",
    navPay: "Оплата и доставка",
    navFaq: "Вопросы",
    navStory: "▶ О нас",
    navWa: "WhatsApp",
    langAria: "Язык",
    menuOpen: "Открыть меню",
    calcEyebrow: "Калькулятор",
    calcTitle: "Какая станция вам нужна?",
    calcLede: "Выберите комнату, включите приборы — и мы порекомендуем модель.",
    roomsAria: "Комнаты дома",
    roomSala: "Гостиная",
    roomOficina: "Кабинет",
    roomCocina: "Кухня",
    roomCuarto: "Спальня",
    houseHint: "Нажмите на прибор или используйте список ниже. Выбор сохраняется, даже если вы смените комнату.",
    deviceRouter: "Роутер + модем",
    deviceLuces: "3 LED-лампы",
    deviceFan: "Вентилятор",
    deviceTv: "ТВ 50\"",
    deviceLaptop: "Ноутбук",
    devicePc: "Настольный ПК",
    deviceFridge: "Экономичный холодильник",
    deviceCpap: "CPAP",
    ariaRouter: "Роутер + модем, 15 Вт",
    ariaLuces: "3 LED-лампы, 27 Вт",
    ariaFan: "Вентилятор, 60 Вт",
    ariaTv: "Телевизор 50 дюймов, 90 Вт",
    ariaLaptop: "Ноутбук, 50 Вт",
    ariaPc: "Настольный ПК, 150 Вт",
    ariaFridge: "Экономичный холодильник, 80 или 150 Вт",
    ariaCpap: "CPAP, 40 Вт",
    liveTitle: "Сейчас включено",
    calcClear: "Очистить",
    presetLights: "Интернет и свет",
    presetWork: "Удалённая работа",
    presetFridge: "Холодильник + базовое",
    liveTotal: "Вт всего",
    liveEmpty: "Ни один прибор не включён",
    hoursTitle: "На сколько часов?",
    hourShort: "ч",
    wattUnit: "Вт",
    resultEmpty: "Включите хотя бы один прибор, чтобы увидеть рекомендацию",
    resultKicker: "Мы рекомендуем",
    recDetails: "Смотреть эту модель ↓",
    recForYou: "Рекомендуем вам",
    loadOf: "{w} Вт из {max} Вт",
    removeDevice: "Убрать {name}",
    calcWa: "Запросить цену в WhatsApp",
    picksMore: "Смотреть часы всех 5 моделей",
    hoursFine: "Часы = (Вт·ч × 0,85) ÷ ватты. Техническая оценка: реальное потребление зависит от прибора и температуры.",
    picked: "Вы будете питать: {list}.",
    durationUnknown: "Нет данных о длительности",
    durationLong: "Хватит более чем на 99 часов",
    durationOne: "Хватит примерно на {n} час",
    durationMany: "Хватит примерно на {n} часов",
    recNone: "Ни одна модель не покрывает эту нагрузку",
    recNoneHint: "Попробуйте убрать крупный прибор",
    recNoneMeta: "Потребление {w} Вт выше того, что эти станции могут держать.",
    recBadge: "Рекомендуем",
    noFit: "Не подходит",
    fridge150: "Не рекомендуется для холодильника 150 Вт",
    noCover: "Не покрывает {w} Вт",
    shortFor: "Мало для {h} ч",
    verdictFullSmall: "На {h} ч рекомендуем {name}. Более компактная модель не выдержит это потребление.",
    verdictFull: "На {h} ч вам достаточно {name}. Это самая компактная модель, которая покрывает вашу нагрузку.",
    verdictShort: "Ни одна станция не покрывает {h} ч при этом потреблении. Дольше всех работает {name}: около {hours}.",
    verdictOver: "Это потребление ({w} Вт) не входит в текущий каталог. Уберите крупный прибор или напишите нам, и мы разберёмся.",
    fridgeNote: "Экономичный холодильник считается по средним 80 Вт или 150 Вт, в зависимости от вашего выбора. Компрессор даёт пик при запуске: модели RIVER не рекомендуются для холодильника 150 Вт. Если есть этикетка, пришлите фото.",
    waDefault: "Здравствуйте, Deutschway. Хочу узнать цену станции резервного питания. Поможете выбрать модель по моему потреблению?",
    waIntro: "Здравствуйте, Deutschway. Я собрал этот расчёт на сайте:",
    waHours: "Хочу покрыть: {h} ч",
    waWatts: "Оценка потребления: {w} Вт",
    waDevices: "Приборы:",
    waNoDevices: "Пока не отметил приборы.",
    waNoFit: "{name} ({wh} Вт·ч): не подходит",
    waRec: "Рекомендация сайта: {name}",
    waRecNone: "Рекомендация сайта: ни одна модель не покрывает эту нагрузку.",
    waClose: "Подтвердите наличие, цену и доставку в мой город?",
    waProduct: "Здравствуйте, Deutschway. Хочу узнать цену {name} ({wh} Вт·ч, {w} Вт). Подтвердите цену, наличие и доставку?",
    waSolar: "Здравствуйте, Deutschway. Хочу узнать про портативные солнечные панели (160W / 220W / 400W) для зарядки станции.",
    waUps: "Здравствуйте, Deutschway. Хочу узнать про мини-ИБП для роутера.",
    waProtect: "Здравствуйте, Deutschway. Хочу узнать про защиту от скачков напряжения для станции и бытовой техники.",
    waCombo: "Здравствуйте, Deutschway. Хочу узнать про комплект с установкой, чтобы холодильник, интернет и свет были готовы.",
    waEurope: "Здравствуйте, Deutschway. Я живу в Европе и хочу организовать доставку резервного питания семье в Венесуэле. Можете посчитать в евро или долларах?",
    consult: "Узнать",
    consultWa: "Узнать в WhatsApp",
    priceAsk: "Узнать",
    priceNoteAsk: "Цену подтвердим в WhatsApp.",
    priceNoteRef: "Ориентировочная цена, без доставки.",
    specBattery: "Батарея",
    specOutput: "Выход",
    specSolar: "Идеальная панель",
    specOutCont: "Постоянный выход",
    specSolarMax: "Макс. панель",
    specSolarCharge: "Солн. зарядка ок.",
    specPrice: "Цена",
    specData: "Параметр",
    runtimeLight: "Интернет и свет (40 Вт)",
    runtimeFan: "+ Вентилятор (90 Вт)",
    runtimeFridge: "Холодильник (150 Вт)",
    solarLine: "Панель макс. {max} · Солн. зарядка ок. {charge}",
    notRecommended: "Не рекомендуется",
    tagEsencial: "Базовая",
    tagDaily: "На каждый день",
    tagFridge: "Холодильник",
    tagHome: "Весь дом",
    tagMax: "Максимальный резерв",
    purposeRiverPlus: "Интернет, свет, ноутбук, телефоны",
    purposeRiverMax: "То же плюс вентилятор или ТВ",
    purposeDeltaClassic: "Экономичный холодильник, интернет и свет",
    purposeDeltaMax: "Холодильник, вентилятор, ТВ и свет",
    purposeDeltaPro: "Дом или небольшой бизнес",
    altRiverPlus: "Станция EcoFlow RIVER 3 Plus",
    altRiverMax: "Станция EcoFlow RIVER 3 Max",
    altDeltaClassic: "Станция EcoFlow DELTA 3 Classic",
    altDeltaMax: "Станция EcoFlow DELTA 3 Max",
    altDeltaPro: "Станция EcoFlow DELTA Pro 3",
    trustAria: "Стандарт Deutschway",
    trust1Title: "Оригинальная техника",
    trust1Text: "Линейка EcoFlow с гарантией.",
    trust2Title: "Реальная проверка",
    trust2Text: "Проверяем каждую станцию перед выдачей.",
    trust3Title: "Прямая консультация",
    trust3Text: "Считаем ваше реальное потребление и не продаём лишнего.",
    trust4Title: "Застрахованная доставка",
    trust4Text: "Доставка и отправка по всей стране.",
    catalogEyebrow: "Каталог",
    catalogTitle: "Пять станций — по одной на каждую нагрузку",
    catalogLede: "В каждой карточке батарея, выход, солнечная панель и ориентировочные часы. Вы выбираете по цифрам, а не по обещаниям.",
    catalogNote: "Цены подтверждаем при расчёте вместе с доставкой в ваш город.",
    addonEyebrow: "Аксессуары",
    addonTitle: "Дополните свой резерв",
    addonLede: "Полезные и недорогие аксессуары, чтобы заряжать, защищать и подготовить дом.",
    addon1Title: "Портативные солнечные панели",
    addon1Text: "Заряжайте станцию от солнца во время долгих отключений.",
    addon2Title: "Мини-ИБП для роутера",
    addon2Text: "Держите Wi-Fi включённым сразу и с доступным бюджетом.",
    addon3Title: "Защита от скачков напряжения",
    addon3Text: "Берегите станцию и технику от просадок и скачков.",
    addon4Title: "Комплекты с установкой",
    addon4Text: "Персональная помощь, чтобы холодильник, интернет и свет были готовы.",
    tableEyebrow: "Техническое сравнение",
    tableTitle: "Часы автономии и панели — рядом",
    tableLede: "Каталожные ориентиры при 40 Вт, 90 Вт и 150 Вт, плюс рекомендуемая солнечная панель для каждой модели.",
    stepsEyebrow: "Как мы работаем",
    stepsTitle: "Три простых шага",
    step1Title: "Рассчитайте потребление",
    step1Text: "Отметьте приборы и часы. Калькулятор покажет модель, которая покрывает эту нагрузку.",
    step2Title: "Подтвердите наличие в WhatsApp",
    step2Text: "Ответим с ценой, наличием и реальным сроком доставки в ваш город.",
    step3Title: "Застрахованная доставка и поддержка",
    step3Text: "Техника уходит застрахованной по всей Венесуэле. Если что-то не так, вы говорите напрямую с нами.",
    vsEyebrow: "Быстрое сравнение",
    vsTitle: "Бесшумная станция Deutschway и бензиновый генератор",
    vsLede: "Генератор по-прежнему полезен на улице, на стройке или для очень большой нагрузки. Дома станция остаётся в гостиной.",
    vsGas: "Бензиновый генератор",
    vsUs: "Станция Deutschway",
    vsUse: "Использование дома",
    vsUseNo: "Нет. Дым и угарный газ нельзя оставлять в гостиной.",
    vsUseYes: "Да. Ставите рядом с холодильником, без дыма.",
    vsNoise: "Шум",
    vsNoiseNo: "Громкий. Слышно на всей улице.",
    vsNoiseYes: "Бесшумная. Можно держать включённой, пока отдыхаете.",
    vsFuel: "Топливо",
    vsFuelNo: "Бензин. Его нужно искать, хранить и иногда стоять в очереди.",
    vsFuelYes: "Батарея. Заряжается от домашней сети или от солнца.",
    vsStart: "Запуск",
    vsStartNo: "Нужно выйти, дёрнуть шнур и ждать, пока заведётся.",
    vsStartYes: "Оставляете готовой, и она отвечает сразу, не выходя из дома.",
    vsElec: "Чувствительная электроника",
    vsElecNo: "Неровный ток может повредить телевизор, роутер или ноутбук.",
    vsElecYes: "Чистая синусоида, безопаснее для вашей техники.",
    vsCare: "Обслуживание",
    vsCareNo: "Масло, свеча, фильтр и бензин, который портится при хранении.",
    vsCareYes: "Почти никакого. Заряжаете и пользуетесь.",
    payEyebrow: "Покупка в Венесуэле",
    payTitle: "Оплата и доставка",
    payLede: "Сумму подтверждаете в WhatsApp и платите привычным способом. Доставляем по всей стране с гарантией.",
    shipTitle: "Доставка с гарантией",
    shipLede: "Поддержка не заканчивается в чате, который потом молчит. Вы говорите с Deutschway от начала до конца.",
    ship1: "Застрахованная доставка по всей Венесуэле.",
    ship2: "Пишем, когда техника отправлена и когда она уже близко.",
    ship3: "До оплаты сообщаем реальное время доставки в ваш город.",
    ship4: "Если техника приедет с проблемой, решаем её вместе с вами.",
    payHow: "Платите так, как вам удобнее",
    payHowLede: "Zelle, USDT, наличные в долларах или мобильный платёж. Способ выбираете при подтверждении расчёта.",
    payCash: "Наличные USD",
    payMobile: "Мобильный платёж",
    euKicker: "Вы в Европе?",
    euTitle: "Живёте в Европе и хотите отправить резерв семье в Венесуэле?",
    euText: "Мы организуем прямую доставку в Венесуэле с фото подтверждением и технической поддержкой для вашей семьи. Напишите нам — посчитаем в евро или долларах.",
    euCta: "Организовать доставку из Европы",
    faqEyebrow: "Вопросы",
    faqTitle: "Частые вопросы",
    faqLede: "Техника простыми словами. Если вашего случая здесь нет, разберём его в WhatsApp до оплаты.",
    faq1q: "Работает ли с сетью Венесуэлы (110-120 В / 60 Гц)?",
    faq1a: "Да. Выход 110–120 В и 60 Гц — та же сеть, что в доме. Роутер, лампу или ноутбук подключаете как в обычную розетку.",
    faq2q: "Сколько длится солнечная зарядка?",
    faq2a: "Зависит от модели и панели. С идеальной панелью ориентир такой: RIVER 3 Plus около 2,5 ч, RIVER 3 Max и DELTA 3 Classic около 3,5 ч, DELTA 3 Max около 6,5 ч и DELTA Pro 3 около 7 ч. Реальное солнце, время суток и тень меняют это время. В каталоге указаны идеальная и максимальная панель каждой станции.",
    faq3q: "Можно ли подключить холодильник или кондиционер?",
    faq3a: "Экономичный холодильник — да, начиная с DELTA 3 Classic. Компрессор даёт пик при запуске, поэтому модели RIVER не рекомендуются для холодильника 150 Вт. Настенный кондиционер почти никогда не подходит: он потребляет больше, чем эти станции могут держать. Расскажите про прибор — скажем прямо, до оплаты.",
    faq4q: "Есть ли доставка и гарантия?",
    faq4a: "Да. Доставляем по всей Венесуэле, техника застрахована. В крупных городах доставка обычно занимает от 24 до 72 рабочих часов. Если вы дальше, сообщим срок и стоимость до закрытия покупки. Гарантию вы оформляете напрямую с нами.",
    ctaEyebrow: "Следующий шаг",
    ctaTitle: "Подтвердите модель, которую рекомендовал калькулятор",
    ctaLede: "Напишите нам в WhatsApp. Подтвердим наличие, цену с доставкой и срок до вашего города.",
    ctaWa: "Написать в WhatsApp",
    footerTag: "Умная энергия",
    footerNote: "Станции резерва для домов и бизнеса в Венесуэле. Понятный расчёт, покупка с поддержкой.",
    footerContact: "Контакты",
    footerWa: "WhatsApp:",
    footerMail: "Почта:",
    footerCountry: "Венесуэла",
    footerHours: "Часы работы",
    footerDays: "Понедельник — суббота",
    footerLegal: "© 2026 Deutschway. Все права защищены.",
    waFloat: "Написать в WhatsApp",
    noscript: "Чтобы увидеть каталог и калькулятор, включите JavaScript в браузере."
  },
  uk: {
    docTitle: "Deutschway — Ваш дім ніколи не гасне",
    metaDesc: "Deutschway: станції резервного живлення у Венесуелі. Порахуйте споживання, оберіть точну модель і дізнайтеся ціну в WhatsApp.",
    ogTitle: "Deutschway — Точний резерв енергії для вашого дому",
    ogDesc: "Порахуйте, яка станція вам потрібна, скільки реальних годин вона пропрацює, і дізнайтеся ціну в WhatsApp. Доставка по всій Венесуелі.",
    skipContent: "Перейти до вмісту",
    introSkip: "Пропустити →",
    introPause: "Пауза",
    introResume: "Продовжити",
    introNext: "Далі →",
    introCalc: "До калькулятора ↓",
    introAria: "Візуальна історія: портативна станція Deutschway проходить домом і тримає кожну кімнату ввімкненою",
    introPresent: "Портативна електростанція.",
    introPresentSub: "Без бензину, без шуму і з ручкою — можна носити куди завгодно.",
    introOffice: "Візьміть її в кабінет.",
    introOfficeSub: "Працюйте за ноутбуком із Wi-Fi, навіть коли немає світла.",
    introKitchen: "Перенесіть на кухню.",
    introKitchenSub: "Підтримуйте роботу холодильника, щоб продукти не зіпсувалися.",
    introLiving: "Використовуйте у вітальні.",
    introLivingSub: "Телевізор, світло і вентилятор працюють у повній тиші.",
    introBedroom: "Спіть спокійно у спальні.",
    introBedroomSub: "0 шуму і 0 диму: ідеально для кімнат і квартир.",
    introClose: "Один пристрій для всього дому.",
    introCloseSub: "Оберіть нижче потрібні прилади — ми підберемо модель.",
    logoAria: "Deutschway, головна",
    navAria: "Основне меню",
    navCalc: "Калькулятор",
    navCatalog: "Каталог",
    navCompare: "Порівняти",
    navPay: "Оплата і доставка",
    navFaq: "Питання",
    navStory: "▶ Про нас",
    navWa: "WhatsApp",
    langAria: "Мова",
    menuOpen: "Відкрити меню",
    calcEyebrow: "Калькулятор",
    calcTitle: "Яка станція вам потрібна?",
    calcLede: "Оберіть кімнату, увімкніть прилади — і ми порадимо модель.",
    roomsAria: "Кімнати будинку",
    roomSala: "Вітальня",
    roomOficina: "Кабінет",
    roomCocina: "Кухня",
    roomCuarto: "Спальня",
    houseHint: "Натисніть на прилад або скористайтеся списком нижче. Вибір зберігається, навіть якщо зміните кімнату.",
    deviceRouter: "Роутер + модем",
    deviceLuces: "3 LED-лампи",
    deviceFan: "Вентилятор",
    deviceTv: "ТБ 50\"",
    deviceLaptop: "Ноутбук",
    devicePc: "Настільний ПК",
    deviceFridge: "Економний холодильник",
    deviceCpap: "CPAP",
    ariaRouter: "Роутер + модем, 15 Вт",
    ariaLuces: "3 LED-лампи, 27 Вт",
    ariaFan: "Вентилятор, 60 Вт",
    ariaTv: "Телевізор 50 дюймів, 90 Вт",
    ariaLaptop: "Ноутбук, 50 Вт",
    ariaPc: "Настільний ПК, 150 Вт",
    ariaFridge: "Економний холодильник, 80 або 150 Вт",
    ariaCpap: "CPAP, 40 Вт",
    liveTitle: "Зараз увімкнено",
    calcClear: "Очистити",
    presetLights: "Інтернет і світло",
    presetWork: "Віддалена робота",
    presetFridge: "Холодильник + базове",
    liveTotal: "Вт загалом",
    liveEmpty: "Жоден прилад не ввімкнено",
    hoursTitle: "На скільки годин?",
    hourShort: "год",
    wattUnit: "Вт",
    resultEmpty: "Увімкніть хоча б один прилад, щоб побачити рекомендацію",
    resultKicker: "Ми рекомендуємо",
    recDetails: "Переглянути цю модель ↓",
    recForYou: "Рекомендуємо вам",
    loadOf: "{w} Вт із {max} Вт",
    removeDevice: "Прибрати {name}",
    calcWa: "Дізнатися ціну в WhatsApp",
    picksMore: "Дивитися години всіх 5 моделей",
    hoursFine: "Години = (Вт·год × 0,85) ÷ вати. Технічна оцінка: реальне споживання залежить від приладу і температури.",
    picked: "Ви живитимете: {list}.",
    durationUnknown: "Немає даних про тривалість",
    durationLong: "Вистачить більш ніж на 99 годин",
    durationOne: "Вистачить приблизно на {n} годину",
    durationMany: "Вистачить приблизно на {n} годин",
    recNone: "Жодна модель не покриває це навантаження",
    recNoneHint: "Спробуйте прибрати великий прилад",
    recNoneMeta: "Споживання {w} Вт вище за те, що ці станції можуть тримати.",
    recBadge: "Рекомендуємо",
    noFit: "Не підходить",
    fridge150: "Не рекомендується для холодильника 150 Вт",
    noCover: "Не покриває {w} Вт",
    shortFor: "Мало для {h} год",
    verdictFullSmall: "На {h} год радимо {name}. Компактніша модель не витримає це споживання.",
    verdictFull: "На {h} год вам достатньо {name}. Це найкомпактніша модель, яка покриває ваше навантаження.",
    verdictShort: "Жодна станція не покриває {h} год за цього споживання. Найдовше працює {name}: близько {hours}.",
    verdictOver: "Це споживання ({w} Вт) не входить у поточний каталог. Приберіть великий прилад або напишіть нам — розберемося.",
    fridgeNote: "Економний холодильник рахується за середніми 80 Вт або 150 Вт, залежно від вашого вибору. Компресор дає пік під час запуску: моделі RIVER не рекомендуються для холодильника 150 Вт. Якщо є етикетка, надішліть фото.",
    waDefault: "Вітаю, Deutschway. Хочу дізнатися ціну станції резервного живлення. Допоможете обрати модель за моїм споживанням?",
    waIntro: "Вітаю, Deutschway. Я зібрав цей розрахунок на сайті:",
    waHours: "Хочу покрити: {h} год",
    waWatts: "Оцінка споживання: {w} Вт",
    waDevices: "Прилади:",
    waNoDevices: "Поки не позначив прилади.",
    waNoFit: "{name} ({wh} Вт·год): не підходить",
    waRec: "Рекомендація сайту: {name}",
    waRecNone: "Рекомендація сайту: жодна модель не покриває це навантаження.",
    waClose: "Підтвердите наявність, ціну і доставку в моє місто?",
    waProduct: "Вітаю, Deutschway. Хочу дізнатися ціну {name} ({wh} Вт·год, {w} Вт). Підтвердите ціну, наявність і доставку?",
    waSolar: "Вітаю, Deutschway. Хочу дізнатися про портативні сонячні панелі (160W / 220W / 400W) для заряджання станції.",
    waUps: "Вітаю, Deutschway. Хочу дізнатися про міні-ДБЖ для роутера.",
    waProtect: "Вітаю, Deutschway. Хочу дізнатися про захист від стрибків напруги для станції та побутової техніки.",
    waCombo: "Вітаю, Deutschway. Хочу дізнатися про комплект зі встановленням, щоб холодильник, інтернет і світло були готові.",
    waEurope: "Вітаю, Deutschway. Я живу в Європі і хочу організувати доставку резервного живлення родині у Венесуелі. Можете порахувати в євро чи доларах?",
    consult: "Дізнатися",
    consultWa: "Дізнатися в WhatsApp",
    priceAsk: "Дізнатися",
    priceNoteAsk: "Ціну підтвердимо в WhatsApp.",
    priceNoteRef: "Орієнтовна ціна, без доставки.",
    specBattery: "Батарея",
    specOutput: "Вихід",
    specSolar: "Ідеальна панель",
    specOutCont: "Постійний вихід",
    specSolarMax: "Макс. панель",
    specSolarCharge: "Соняч. зарядка бл.",
    specPrice: "Ціна",
    specData: "Параметр",
    runtimeLight: "Інтернет і світло (40 Вт)",
    runtimeFan: "+ Вентилятор (90 Вт)",
    runtimeFridge: "Холодильник (150 Вт)",
    solarLine: "Панель макс. {max} · Соняч. зарядка бл. {charge}",
    notRecommended: "Не рекомендується",
    tagEsencial: "Базова",
    tagDaily: "На щодень",
    tagFridge: "Холодильник",
    tagHome: "Увесь дім",
    tagMax: "Максимальний резерв",
    purposeRiverPlus: "Інтернет, світло, ноутбук, телефони",
    purposeRiverMax: "Те саме плюс вентилятор або ТБ",
    purposeDeltaClassic: "Економний холодильник, інтернет і світло",
    purposeDeltaMax: "Холодильник, вентилятор, ТБ і світло",
    purposeDeltaPro: "Дім або невеликий бізнес",
    altRiverPlus: "Станція EcoFlow RIVER 3 Plus",
    altRiverMax: "Станція EcoFlow RIVER 3 Max",
    altDeltaClassic: "Станція EcoFlow DELTA 3 Classic",
    altDeltaMax: "Станція EcoFlow DELTA 3 Max",
    altDeltaPro: "Станція EcoFlow DELTA Pro 3",
    trustAria: "Стандарт Deutschway",
    trust1Title: "Оригінальна техніка",
    trust1Text: "Лінійка EcoFlow з гарантією.",
    trust2Title: "Реальна перевірка",
    trust2Text: "Перевіряємо кожну станцію перед видачею.",
    trust3Title: "Пряма консультація",
    trust3Text: "Рахуємо ваше реальне споживання і не продаємо зайвого.",
    trust4Title: "Застрахована доставка",
    trust4Text: "Доставка і відправлення по всій країні.",
    catalogEyebrow: "Каталог",
    catalogTitle: "П’ять станцій — по одній на кожне навантаження",
    catalogLede: "У кожній картці батарея, вихід, сонячна панель і орієнтовні години. Ви обираєте за цифрами, а не за обіцянками.",
    catalogNote: "Ціни підтверджуємо під час розрахунку разом із доставкою у ваше місто.",
    addonEyebrow: "Аксесуари",
    addonTitle: "Доповніть свій резерв",
    addonLede: "Корисні й недорогі аксесуари, щоб заряджати, захищати і підготувати дім.",
    addon1Title: "Портативні сонячні панелі",
    addon1Text: "Заряджайте станцію від сонця під час довгих відключень.",
    addon2Title: "Міні-ДБЖ для роутера",
    addon2Text: "Тримайте Wi-Fi увімкненим одразу і з доступним бюджетом.",
    addon3Title: "Захист від стрибків напруги",
    addon3Text: "Бережіть станцію і техніку від просідань і стрибків.",
    addon4Title: "Комплекти зі встановленням",
    addon4Text: "Персональна допомога, щоб холодильник, інтернет і світло були готові.",
    tableEyebrow: "Технічне порівняння",
    tableTitle: "Години автономії і панелі — поруч",
    tableLede: "Каталожні орієнтири при 40 Вт, 90 Вт і 150 Вт, плюс рекомендована сонячна панель для кожної моделі.",
    stepsEyebrow: "Як ми працюємо",
    stepsTitle: "Три прості кроки",
    step1Title: "Порахуйте споживання",
    step1Text: "Позначте прилади і години. Калькулятор покаже модель, яка покриває це навантаження.",
    step2Title: "Підтвердіть наявність у WhatsApp",
    step2Text: "Відповімо з ціною, наявністю і реальним строком доставки у ваше місто.",
    step3Title: "Застрахована доставка і підтримка",
    step3Text: "Техніка їде застрахованою по всій Венесуелі. Якщо щось не так, ви говорите напряму з нами.",
    vsEyebrow: "Швидке порівняння",
    vsTitle: "Безшумна станція Deutschway і бензиновий генератор",
    vsLede: "Генератор і далі корисний надворі, на будівництві або для дуже великого навантаження. Удома станція лишається у вітальні.",
    vsGas: "Бензиновий генератор",
    vsUs: "Станція Deutschway",
    vsUse: "Використання вдома",
    vsUseNo: "Ні. Дим і чадний газ не можна залишати у вітальні.",
    vsUseYes: "Так. Ставите поруч із холодильником, без диму.",
    vsNoise: "Шум",
    vsNoiseNo: "Гучний. Чути на всій вулиці.",
    vsNoiseYes: "Безшумна. Можна тримати ввімкненою, поки відпочиваєте.",
    vsFuel: "Паливо",
    vsFuelNo: "Бензин. Його треба шукати, зберігати й іноді стояти в черзі.",
    vsFuelYes: "Батарея. Заряджається від домашньої мережі або від сонця.",
    vsStart: "Запуск",
    vsStartNo: "Треба вийти, смикнути шнур і чекати, поки заведеться.",
    vsStartYes: "Залишаєте готовою, і вона відповідає одразу, не виходячи з дому.",
    vsElec: "Чутлива електроніка",
    vsElecNo: "Нерівний струм може пошкодити телевізор, роутер або ноутбук.",
    vsElecYes: "Чиста синусоїда, безпечніша для вашої техніки.",
    vsCare: "Обслуговування",
    vsCareNo: "Олива, свічка, фільтр і бензин, який псується під час зберігання.",
    vsCareYes: "Майже жодного. Заряджаєте і користуєтеся.",
    payEyebrow: "Покупка у Венесуелі",
    payTitle: "Оплата і доставка",
    payLede: "Суму підтверджуєте в WhatsApp і платите звичним способом. Доставляємо по всій країні з гарантією.",
    shipTitle: "Доставка з гарантією",
    shipLede: "Підтримка не закінчується в чаті, який потім мовчить. Ви говорите з Deutschway від початку до кінця.",
    ship1: "Застрахована доставка по всій Венесуелі.",
    ship2: "Пишемо, коли техніку відправлено і коли вона вже близько.",
    ship3: "До оплати повідомляємо реальний час доставки у ваше місто.",
    ship4: "Якщо техніка приїде з проблемою, вирішуємо її разом із вами.",
    payHow: "Платіть так, як вам зручніше",
    payHowLede: "Zelle, USDT, готівка в доларах або мобільний платіж. Спосіб обираєте під час підтвердження розрахунку.",
    payCash: "Готівка USD",
    payMobile: "Мобільний платіж",
    euKicker: "Ви в Європі?",
    euTitle: "Живете в Європі і хочете надіслати резерв родині у Венесуелі?",
    euText: "Ми організуємо пряму доставку у Венесуелі з фотопідтвердженням і технічною підтримкою для вашої родини. Напишіть нам — порахуємо в євро чи доларах.",
    euCta: "Організувати доставку з Європи",
    faqEyebrow: "Питання",
    faqTitle: "Поширені питання",
    faqLede: "Техніка простими словами. Якщо вашого випадку тут немає, розберемо його в WhatsApp до оплати.",
    faq1q: "Чи працює з мережею Венесуели (110-120 В / 60 Гц)?",
    faq1a: "Так. Вихід 110–120 В і 60 Гц — та сама мережа, що вдома. Роутер, лампу чи ноутбук підключаєте як у звичайну розетку.",
    faq2q: "Скільки триває сонячна зарядка?",
    faq2a: "Залежить від моделі і панелі. З ідеальною панеллю орієнтир такий: RIVER 3 Plus близько 2,5 год, RIVER 3 Max і DELTA 3 Classic близько 3,5 год, DELTA 3 Max близько 6,5 год і DELTA Pro 3 близько 7 год. Реальне сонце, час доби і тінь змінюють цей час. У каталозі вказані ідеальна і максимальна панель кожної станції.",
    faq3q: "Чи можна підключити холодильник або кондиціонер?",
    faq3a: "Економний холодильник — так, починаючи з DELTA 3 Classic. Компресор дає пік під час запуску, тому моделі RIVER не рекомендуються для холодильника 150 Вт. Настінний кондиціонер майже ніколи не підходить: він споживає більше, ніж ці станції можуть тримати. Розкажіть про прилад — скажемо прямо, до оплати.",
    faq4q: "Чи є доставка і гарантія?",
    faq4a: "Так. Доставляємо по всій Венесуелі, техніка застрахована. У великих містах доставка зазвичай займає від 24 до 72 робочих годин. Якщо ви далі, повідомимо строк і вартість до закриття покупки. Гарантію ви оформлюєте напряму з нами.",
    ctaEyebrow: "Наступний крок",
    ctaTitle: "Підтвердіть модель, яку порадив калькулятор",
    ctaLede: "Напишіть нам у WhatsApp. Підтвердимо наявність, ціну з доставкою і строк до вашого міста.",
    ctaWa: "Написати в WhatsApp",
    footerTag: "Розумна енергія",
    footerNote: "Станції резерву для домів і бізнесу у Венесуелі. Зрозумілий розрахунок, покупка з підтримкою.",
    footerContact: "Контакти",
    footerWa: "WhatsApp:",
    footerMail: "Пошта:",
    footerCountry: "Венесуела",
    footerHours: "Години роботи",
    footerDays: "Понеділок — субота",
    footerLegal: "© 2026 Deutschway. Усі права захищено.",
    waFloat: "Написати в WhatsApp",
    noscript: "Щоб побачити каталог і калькулятор, увімкніть JavaScript у браузері."
  },
  en: {
    docTitle: "Deutschway — Your home never goes dark",
    metaDesc: "Deutschway: backup power stations in Venezuela. Calculate your usage, pick the exact model, and get a quote on WhatsApp.",
    ogTitle: "Deutschway — Exact backup power for your home",
    ogDesc: "See which station you need, how many real hours it lasts, and request a quote on WhatsApp. Delivery across Venezuela.",
    skipContent: "Skip to content",
    introSkip: "Skip →",
    introPause: "Pause",
    introResume: "Resume",
    introNext: "Next →",
    introCalc: "Go to the calculator ↓",
    introAria: "Visual story: a portable Deutschway station moves through the home and keeps every room powered",
    introPresent: "A portable power station.",
    introPresentSub: "No gasoline, no noise, and a handle so you can carry it anywhere.",
    introOffice: "Take it to your study.",
    introOfficeSub: "Keep working on Wi-Fi and a laptop even when the power goes out.",
    introKitchen: "Move it to the kitchen.",
    introKitchenSub: "Keep your fridge running so your food does not spoil.",
    introLiving: "Use it in the living room.",
    introLivingSub: "TV, lights, and fan stay on in complete silence.",
    introBedroom: "Sleep easy in your bedroom.",
    introBedroomSub: "Zero noise and zero fumes: ideal for bedrooms and apartments.",
    introClose: "One unit for your whole home.",
    introCloseSub: "Choose what you want to power below and we will recommend the model.",
    logoAria: "Deutschway, home",
    navAria: "Main",
    navCalc: "Calculator",
    navCatalog: "Catalog",
    navCompare: "Compare",
    navPay: "Payments and shipping",
    navFaq: "FAQ",
    navStory: "▶ Who we are",
    navWa: "WhatsApp",
    langAria: "Language",
    menuOpen: "Open menu",
    calcEyebrow: "Calculator",
    calcTitle: "Which station do you need?",
    calcLede: "Pick a room, turn on the devices, and we will recommend the model.",
    roomsAria: "Rooms in the home",
    roomSala: "Living room",
    roomOficina: "Office",
    roomCocina: "Kitchen",
    roomCuarto: "Bedroom",
    houseHint: "Tap a device or use the list below. What you select stays on even if you change rooms.",
    deviceRouter: "Router + modem",
    deviceLuces: "3 LED bulbs",
    deviceFan: "Fan",
    deviceTv: "50\" TV",
    deviceLaptop: "Laptop",
    devicePc: "Desktop PC",
    deviceFridge: "Efficient fridge",
    deviceCpap: "CPAP",
    ariaRouter: "Router + modem, 15 W",
    ariaLuces: "3 LED bulbs, 27 W",
    ariaFan: "Fan, 60 W",
    ariaTv: "50-inch TV, 90 W",
    ariaLaptop: "Laptop, 50 W",
    ariaPc: "Desktop PC, 150 W",
    ariaFridge: "Efficient fridge, 80 or 150 W",
    ariaCpap: "CPAP, 40 W",
    liveTitle: "On right now",
    calcClear: "Clear",
    presetLights: "Internet and lights",
    presetWork: "Remote work",
    presetFridge: "Fridge + basics",
    liveTotal: "W total",
    liveEmpty: "No devices on",
    hoursTitle: "For how many hours?",
    hourShort: "h",
    wattUnit: "W",
    resultEmpty: "Turn on at least one device to see your recommendation",
    resultKicker: "We recommend",
    recDetails: "See this model’s details ↓",
    recForYou: "Recommended for you",
    loadOf: "{w} W of {max} W",
    removeDevice: "Remove {name}",
    calcWa: "Quote on WhatsApp",
    picksMore: "See hours for all 5 models",
    hoursFine: "Hours = (Wh × 0.85) ÷ watts. Technical estimate: real usage changes with the device and the temperature.",
    picked: "You will power: {list}.",
    durationUnknown: "No runtime data",
    durationLong: "It lasts more than 99 hours",
    durationOne: "It lasts about {n} hour",
    durationMany: "It lasts about {n} hours",
    recNone: "No model covers this load",
    recNoneHint: "Try removing a large device",
    recNoneMeta: "Usage of {w} W is above what these stations can hold.",
    recBadge: "Recommended",
    noFit: "Does not fit",
    fridge150: "Not recommended for a 150 W fridge",
    noCover: "Does not cover {w} W",
    shortFor: "Short for {h} h",
    verdictFullSmall: "For {h} h we recommend the {name}. A smaller model cannot hold this load.",
    verdictFull: "For {h} h the {name} is enough. It is the most compact model that covers your load.",
    verdictShort: "No station covers {h} h at this usage. The longest runtime is the {name}: about {hours}.",
    verdictOver: "This usage ({w} W) is outside the current catalog. Remove a large appliance or write to us and we will review it.",
    fridgeNote: "The efficient fridge is calculated at 80 W or 150 W average, depending on what you choose. The compressor draws a spike at startup, so RIVER models are not recommended for a 150 W fridge. If you have the label, send us a photo.",
    waDefault: "Hi Deutschway, I want a quote for a backup power station. Can you help me choose the model based on my usage?",
    waIntro: "Hi Deutschway, I built this calculation on the site:",
    waHours: "I want to cover: {h} h",
    waWatts: "Estimated usage: {w} W",
    waDevices: "Devices:",
    waNoDevices: "I have not selected devices yet.",
    waNoFit: "{name} ({wh} Wh): does not fit",
    waRec: "Site recommendation: {name}",
    waRecNone: "Site recommendation: no model covers this load.",
    waClose: "Can you confirm availability, price, and shipping to my city?",
    waProduct: "Hi Deutschway, I want a quote for the {name} ({wh} Wh, {w} W). Can you confirm price, availability, and shipping?",
    waSolar: "Hi Deutschway, I want to ask about portable solar panels (160W / 220W / 400W) to charge my station.",
    waUps: "Hi Deutschway, I want to ask about a mini UPS for the router.",
    waProtect: "Hi Deutschway, I want to ask about voltage protectors for my station and appliances.",
    waCombo: "Hi Deutschway, I want to ask about a combo with installation so the fridge, internet, and lights are ready.",
    waEurope: "Hi Deutschway, I live in Europe and want to arrange backup delivery for my family in Venezuela. Can you quote in euros or dollars?",
    consult: "Ask",
    consultWa: "Ask on WhatsApp",
    priceAsk: "Ask",
    priceNoteAsk: "Price to be confirmed on WhatsApp.",
    priceNoteRef: "Reference price, shipping not included.",
    specBattery: "Battery",
    specOutput: "Output",
    specSolar: "Ideal panel",
    specOutCont: "Continuous output",
    specSolarMax: "Max panel",
    specSolarCharge: "Approx. solar charge",
    specPrice: "Price",
    specData: "Spec",
    runtimeLight: "Internet and lights (40 W)",
    runtimeFan: "+ Fan (90 W)",
    runtimeFridge: "Fridge (150 W)",
    solarLine: "Max panel {max} · Approx. solar charge {charge}",
    notRecommended: "Not recommended",
    tagEsencial: "Essential",
    tagDaily: "Daily use",
    tagFridge: "Fridge",
    tagHome: "Whole home",
    tagMax: "Maximum backup",
    purposeRiverPlus: "Internet, lights, laptop, phones",
    purposeRiverMax: "The above plus a fan or TV",
    purposeDeltaClassic: "Efficient fridge, internet, and lights",
    purposeDeltaMax: "Fridge, fan, TV, and lights",
    purposeDeltaPro: "Home or small business",
    altRiverPlus: "EcoFlow RIVER 3 Plus station",
    altRiverMax: "EcoFlow RIVER 3 Max station",
    altDeltaClassic: "EcoFlow DELTA 3 Classic station",
    altDeltaMax: "EcoFlow DELTA 3 Max station",
    altDeltaPro: "EcoFlow DELTA Pro 3 station",
    trustAria: "Deutschway standard",
    trust1Title: "Original equipment",
    trust1Text: "EcoFlow line with warranty.",
    trust2Title: "Real testing",
    trust2Text: "We check every unit before delivery.",
    trust3Title: "Direct advice",
    trust3Text: "We calculate your real usage and do not oversell.",
    trust4Title: "Insured shipping",
    trust4Text: "Deliveries and dispatches nationwide.",
    catalogEyebrow: "Catalog",
    catalogTitle: "Five stations, one for each load",
    catalogLede: "Each card shows battery, output, solar panel, and reference hours. You choose with numbers, not promises.",
    catalogNote: "Prices are confirmed when you request a quote, together with shipping to your city.",
    addonEyebrow: "Accessories",
    addonTitle: "Complete your backup",
    addonLede: "Useful, low-cost accessories to charge, protect, and get your home ready.",
    addon1Title: "Portable solar panels",
    addon1Text: "Charge your station with the sun during long outages.",
    addon2Title: "Mini UPS for the router",
    addon2Text: "Keep Wi-Fi on instantly from an accessible budget.",
    addon3Title: "Voltage protectors",
    addon3Text: "Protect your station and appliances from sags and spikes.",
    addon4Title: "Combos with installation",
    addon4Text: "Personal help to leave the fridge, internet, and lights ready.",
    tableEyebrow: "Technical comparison",
    tableTitle: "Runtime hours and panels, side by side",
    tableLede: "Catalog references at 40 W, 90 W, and 150 W, plus the recommended solar panel for each model.",
    stepsEyebrow: "How we work",
    stepsTitle: "Three simple steps",
    step1Title: "Calculate your usage",
    step1Text: "Select the devices and the hours. The calculator shows the model that covers that load.",
    step2Title: "Confirm availability on WhatsApp",
    step2Text: "We reply with the price, stock, and real shipping time to your city.",
    step3Title: "Insured shipping and support",
    step3Text: "The unit ships insured across Venezuela. If something is off, you talk directly with us.",
    vsEyebrow: "Quick comparison",
    vsTitle: "Silent Deutschway station vs. gasoline generator",
    vsLede: "A generator still helps outdoors, on a job site, or for a very large load. Inside the home, the station stays in the living room.",
    vsGas: "Gasoline generator",
    vsUs: "Deutschway station",
    vsUse: "Indoor use",
    vsUseNo: "No. Fumes and carbon monoxide cannot stay in the living room.",
    vsUseYes: "Yes. You place it next to the fridge, with no fumes.",
    vsNoise: "Noise",
    vsNoiseNo: "Loud. You can hear it down the block.",
    vsNoiseYes: "Silent. You can leave it on while you rest.",
    vsFuel: "Fuel",
    vsFuelNo: "Gasoline. You have to find it, store it, and sometimes wait in line.",
    vsFuelYes: "Battery. It recharges from household power or the sun.",
    vsStart: "Startup",
    vsStartNo: "You have to go outside, pull the cord, and wait for it to start.",
    vsStartYes: "You leave it ready and it responds right away, without leaving home.",
    vsElec: "Sensitive electronics",
    vsElecNo: "Unstable power can damage the TV, router, or laptop.",
    vsElecYes: "Pure sine wave, safer for your devices.",
    vsCare: "Maintenance",
    vsCareNo: "Oil, spark plug, filter, and gasoline that goes bad in storage.",
    vsCareYes: "Almost none. You charge it and use it.",
    payEyebrow: "Buying in Venezuela",
    payTitle: "Payments and shipping",
    payLede: "You confirm the amount on WhatsApp and pay with the method you already use. We ship nationwide with warranty.",
    shipTitle: "Shipping with warranty",
    shipLede: "Support does not end in a chat that later goes quiet. You talk with Deutschway from start to finish.",
    ship1: "Insured shipping across Venezuela.",
    ship2: "We write when the unit leaves and when it is about to arrive.",
    ship3: "Before you pay, we tell you the real time to your city.",
    ship4: "If the unit arrives with a problem, we solve it with you.",
    payHow: "Pay whichever way is easiest",
    payHowLede: "Zelle, USDT, cash in dollars, or mobile payment. You choose the method when you confirm the quote.",
    payCash: "USD cash",
    payMobile: "Mobile payment",
    euKicker: "Are you in Europe?",
    euTitle: "Do you live in Europe and want to send backup power to your family in Venezuela?",
    euText: "We coordinate direct delivery in Venezuela with a proof photo and technical support for your family. Write to us and we will quote in euros or dollars.",
    euCta: "Arrange shipping from Europe",
    faqEyebrow: "Questions",
    faqTitle: "Frequently asked questions",
    faqLede: "The technical side, made clear. If your case is not here, we review it on WhatsApp before you pay.",
    faq1q: "Does it work with Venezuela’s power (110-120 V / 60 Hz)?",
    faq1a: "Yes. The output is 110–120 V and 60 Hz, the same power as the home. You plug in the router, lamp, or laptop like a normal outlet.",
    faq2q: "How long does solar charging take?",
    faq2a: "It depends on the model and the panel. With the ideal panel, approximate charge time is: RIVER 3 Plus about 2.5 h, RIVER 3 Max and DELTA 3 Classic about 3.5 h, DELTA 3 Max about 6.5 h, and DELTA Pro 3 about 7 h. Real sun, time of day, and shade change that time. The catalog shows the ideal and maximum panel for each unit.",
    faq3q: "Can I connect a fridge or an air conditioner?",
    faq3a: "An efficient fridge, yes, starting with the DELTA 3 Classic. The compressor draws a spike at startup, so RIVER models are not recommended for a 150 W fridge. A wall air conditioner almost never fits: it uses more than these stations can hold. Tell us the appliance and we will say clearly, before you pay.",
    faq4q: "Do you ship and offer a warranty?",
    faq4a: "Yes. We ship across Venezuela, with the unit insured. In major cities shipping usually takes 24 to 72 business hours. If you are farther away, we share the time and cost before closing the purchase. You handle the warranty directly with us.",
    ctaEyebrow: "Next step",
    ctaTitle: "Confirm the model the calculator recommended",
    ctaLede: "Write to us on WhatsApp. We confirm availability, price with shipping, and delivery time to your city.",
    ctaWa: "Write on WhatsApp",
    footerTag: "Smart energy",
    footerNote: "Backup stations for homes and businesses in Venezuela. Clear calculation, purchase with support.",
    footerContact: "Contact",
    footerWa: "WhatsApp:",
    footerMail: "Email:",
    footerCountry: "Venezuela",
    footerHours: "Hours",
    footerDays: "Monday to Saturday",
    footerLegal: "© 2026 Deutschway. All rights reserved.",
    waFloat: "Write on WhatsApp",
    noscript: "To see the catalog and calculator, turn on JavaScript in your browser."
  },
  pt: {
    docTitle: "Deutschway — Sua casa nunca apaga",
    metaDesc: "Deutschway: estações de energia de reserva na Venezuela. Calcule seu consumo, escolha o modelo certo e peça o orçamento no WhatsApp.",
    ogTitle: "Deutschway — Energia de reserva exata para sua casa",
    ogDesc: "Veja qual estação você precisa, quantas horas reais ela rende e peça o orçamento no WhatsApp. Entregas em toda a Venezuela.",
    skipContent: "Pular para o conteúdo",
    introSkip: "Pular →",
    introPause: "Pausa",
    introResume: "Continuar",
    introNext: "Próximo →",
    introCalc: "Ir para a calculadora ↓",
    introAria: "História visual: uma estação portátil Deutschway percorre a casa e mantém cada cômodo ligado",
    introPresent: "Uma estação de energia portátil.",
    introPresentSub: "Sem gasolina, sem ruído e com alça para levar a qualquer lugar.",
    introOffice: "Leve para o seu escritório.",
    introOfficeSub: "Continue trabalhando com Wi-Fi e notebook mesmo se a luz acabar.",
    introKitchen: "Leve para a cozinha.",
    introKitchenSub: "Mantenha a geladeira ligada para a comida não estragar.",
    introLiving: "Use na sala.",
    introLivingSub: "TV, luzes e ventilador ligados em silêncio total.",
    introBedroom: "Durma tranquilo no quarto.",
    introBedroomSub: "0 ruído e 0 fumaça: ideal para quartos e apartamentos.",
    introClose: "Um só equipamento para a casa toda.",
    introCloseSub: "Escolha abaixo o que você quer ligar e recomendamos o modelo.",
    logoAria: "Deutschway, início",
    navAria: "Principal",
    navCalc: "Calculadora",
    navCatalog: "Catálogo",
    navCompare: "Comparar",
    navPay: "Pagamentos e envios",
    navFaq: "Perguntas",
    navStory: "▶ Quem somos",
    navWa: "WhatsApp",
    langAria: "Idioma",
    menuOpen: "Abrir menu",
    calcEyebrow: "Calculadora",
    calcTitle: "Qual estação você precisa?",
    calcLede: "Escolha um cômodo, ligue os aparelhos e recomendamos o modelo.",
    roomsAria: "Cômodos da casa",
    roomSala: "Sala",
    roomOficina: "Escritório",
    roomCocina: "Cozinha",
    roomCuarto: "Quarto",
    houseHint: "Toque em um aparelho ou use a lista abaixo. O que você marcar continua somando mesmo se mudar de cômodo.",
    deviceRouter: "Roteador + modem",
    deviceLuces: "3 lâmpadas LED",
    deviceFan: "Ventilador",
    deviceTv: "TV 50\"",
    deviceLaptop: "Notebook",
    devicePc: "PC de mesa",
    deviceFridge: "Geladeira eficiente",
    deviceCpap: "CPAP",
    ariaRouter: "Roteador + modem, 15 W",
    ariaLuces: "3 lâmpadas LED, 27 W",
    ariaFan: "Ventilador, 60 W",
    ariaTv: "TV 50 polegadas, 90 W",
    ariaLaptop: "Notebook, 50 W",
    ariaPc: "PC de mesa, 150 W",
    ariaFridge: "Geladeira eficiente, 80 ou 150 W",
    ariaCpap: "CPAP, 40 W",
    liveTitle: "Ligado agora",
    calcClear: "Limpar",
    presetLights: "Internet e luzes",
    presetWork: "Home office",
    presetFridge: "Geladeira + básico",
    liveTotal: "W no total",
    liveEmpty: "Nenhum aparelho ligado",
    hoursTitle: "Por quantas horas?",
    hourShort: "h",
    wattUnit: "W",
    resultEmpty: "Ligue pelo menos um aparelho para ver a recomendação",
    resultKicker: "Recomendamos",
    recDetails: "Ver detalhes deste modelo ↓",
    recForYou: "Recomendado para você",
    loadOf: "{w} W de {max} W",
    removeDevice: "Remover {name}",
    calcWa: "Pedir orçamento no WhatsApp",
    picksMore: "Ver horas dos 5 modelos",
    hoursFine: "Horas = (Wh × 0,85) ÷ watts. Estimativa técnica: o consumo real muda com o aparelho e a temperatura.",
    picked: "Você vai alimentar: {list}.",
    durationUnknown: "Sem dado de duração",
    durationLong: "Dura mais de 99 horas",
    durationOne: "Dura cerca de {n} hora",
    durationMany: "Dura cerca de {n} horas",
    recNone: "Nenhum modelo cobre esta carga",
    recNoneHint: "Tente tirar um aparelho grande",
    recNoneMeta: "O consumo de {w} W passa do que estas estações conseguem manter.",
    recBadge: "Recomendado",
    noFit: "Não entra",
    fridge150: "Não recomendada para geladeira de 150 W",
    noCover: "Não cobre {w} W",
    shortFor: "Curto para {h} h",
    verdictFullSmall: "Para {h} h recomendamos o {name}. Um modelo menor não aguenta este consumo.",
    verdictFull: "Para {h} h o {name} basta. É o mais compacto que cobre a sua carga.",
    verdictShort: "Nenhum equipamento cobre as {h} h com este consumo. O que mais rende é o {name}: cerca de {hours}.",
    verdictOver: "Este consumo ({w} W) não entra no catálogo atual. Tire um aparelho grande ou fale conosco e revisamos.",
    fridgeNote: "A geladeira eficiente é calculada em 80 W ou 150 W de média, conforme a sua escolha. O compressor pede um pico na partida: as RIVER não são recomendadas para geladeira de 150 W. Se tiver a etiqueta, mande uma foto.",
    waDefault: "Olá Deutschway, quero orçar uma estação de energia de reserva. Vocês me ajudam a escolher o modelo pelo meu consumo?",
    waIntro: "Olá Deutschway, montei este cálculo no site:",
    waHours: "Quero cobrir: {h} h",
    waWatts: "Consumo estimado: {w} W",
    waDevices: "Aparelhos:",
    waNoDevices: "Ainda não marquei aparelhos.",
    waNoFit: "{name} ({wh} Wh): não entra",
    waRec: "Recomendação do site: {name}",
    waRecNone: "Recomendação do site: nenhum cobre esta carga.",
    waClose: "Vocês confirmam disponibilidade, preço e envio para a minha cidade?",
    waProduct: "Olá Deutschway, quero orçar o {name} ({wh} Wh, {w} W). Vocês confirmam preço, disponibilidade e envio?",
    waSolar: "Olá Deutschway, quero consultar painéis solares portáteis (160W / 220W / 400W) para carregar minha estação.",
    waUps: "Olá Deutschway, quero consultar um mini nobreak para roteador.",
    waProtect: "Olá Deutschway, quero consultar protetores de tensão para minha estação e eletrodomésticos.",
    waCombo: "Olá Deutschway, quero consultar um combo com instalação para deixar geladeira, internet e luzes prontos.",
    waEurope: "Olá Deutschway, moro na Europa e quero coordenar o envio de reserva para minha família na Venezuela. Vocês orçam em euros ou dólares?",
    consult: "Consultar",
    consultWa: "Consultar no WhatsApp",
    priceAsk: "Consultar",
    priceNoteAsk: "Preço a confirmar no WhatsApp.",
    priceNoteRef: "Preço de referência, sem envio.",
    specBattery: "Bateria",
    specOutput: "Saída",
    specSolar: "Painel ideal",
    specOutCont: "Saída contínua",
    specSolarMax: "Painel máximo",
    specSolarCharge: "Carga solar aprox.",
    specPrice: "Preço",
    specData: "Dado",
    runtimeLight: "Internet e luzes (40 W)",
    runtimeFan: "+ Ventilador (90 W)",
    runtimeFridge: "Geladeira (150 W)",
    solarLine: "Painel máx. {max} · Carga solar aprox. {charge}",
    notRecommended: "Não recomendada",
    tagEsencial: "Essencial",
    tagDaily: "Uso diário",
    tagFridge: "Geladeira",
    tagHome: "Casa completa",
    tagMax: "Reserva máxima",
    purposeRiverPlus: "Internet, luzes, notebook, telefones",
    purposeRiverMax: "O anterior mais ventilador ou TV",
    purposeDeltaClassic: "Geladeira eficiente, internet e luzes",
    purposeDeltaMax: "Geladeira, ventilador, TV e luzes",
    purposeDeltaPro: "Casa ou pequeno negócio",
    altRiverPlus: "Estação EcoFlow RIVER 3 Plus",
    altRiverMax: "Estação EcoFlow RIVER 3 Max",
    altDeltaClassic: "Estação EcoFlow DELTA 3 Classic",
    altDeltaMax: "Estação EcoFlow DELTA 3 Max",
    altDeltaPro: "Estação EcoFlow DELTA Pro 3",
    trustAria: "Padrão Deutschway",
    trust1Title: "Equipamentos originais",
    trust1Text: "Linha EcoFlow com garantia.",
    trust2Title: "Teste real",
    trust2Text: "Verificamos cada equipamento antes de entregar.",
    trust3Title: "Assessoria direta",
    trust3Text: "Calculamos seu consumo real sem vender a mais.",
    trust4Title: "Envio segurado",
    trust4Text: "Entregas e despachos em todo o país.",
    catalogEyebrow: "Catálogo",
    catalogTitle: "Cinco estações, uma para cada carga",
    catalogLede: "Cada ficha mostra bateria, saída, painel solar e horas de referência. Você escolhe com números, não com promessas.",
    catalogNote: "Os preços são confirmados no orçamento, junto com o envio para a sua cidade.",
    addonEyebrow: "Acessórios",
    addonTitle: "Complete sua reserva",
    addonLede: "Acessórios úteis e de baixo custo para carregar, proteger e deixar a casa pronta.",
    addon1Title: "Painéis solares portáteis",
    addon1Text: "Carregue sua estação com o sol em apagões longos.",
    addon2Title: "Mini nobreak para roteador",
    addon2Text: "Mantenha o Wi-Fi ligado na hora, com um orçamento acessível.",
    addon3Title: "Protetores de tensão",
    addon3Text: "Cuide da estação e dos eletrodomésticos contra quedas e picos.",
    addon4Title: "Combos com instalação",
    addon4Text: "Assessoria personalizada para deixar geladeira, internet e luzes prontos.",
    tableEyebrow: "Comparativo técnico",
    tableTitle: "Horas de autonomia e painéis, lado a lado",
    tableLede: "Referências de catálogo a 40 W, 90 W e 150 W, mais o painel solar recomendado para cada modelo.",
    stepsEyebrow: "Como trabalhamos",
    stepsTitle: "Três passos simples",
    step1Title: "Calcule seu consumo",
    step1Text: "Marque os aparelhos e as horas. A calculadora mostra o modelo que cobre essa carga.",
    step2Title: "Confirme a disponibilidade no WhatsApp",
    step2Text: "Respondemos com o preço, o estoque e o tempo real de envio para a sua cidade.",
    step3Title: "Envio segurado e suporte",
    step3Text: "O equipamento sai segurado para toda a Venezuela. Se algo não bater, você fala direto conosco.",
    vsEyebrow: "Comparativo rápido",
    vsTitle: "Estação silenciosa Deutschway vs. gerador a gasolina",
    vsLede: "O gerador ainda serve do lado de fora, em uma obra ou para uma carga muito grande. Dentro de casa, a estação fica na sala.",
    vsGas: "Gerador a gasolina",
    vsUs: "Estação Deutschway",
    vsUse: "Uso dentro de casa",
    vsUseNo: "Não. A fumaça e o monóxido não podem ficar na sala.",
    vsUseYes: "Sim. Você coloca ao lado da geladeira, sem fumaça.",
    vsNoise: "Ruído",
    vsNoiseNo: "Forte. Dá para ouvir no quarteirão inteiro.",
    vsNoiseYes: "Silenciosa. Você pode deixá-la ligada enquanto descansa.",
    vsFuel: "Combustível",
    vsFuelNo: "Gasolina. É preciso buscar, guardar e às vezes enfrentar fila.",
    vsFuelYes: "Bateria. Recarrega na tomada de casa ou com o sol.",
    vsStart: "Partida",
    vsStartNo: "É preciso sair, puxar a corda e esperar pegar.",
    vsStartYes: "Você deixa pronta e ela responde na hora, sem sair de casa.",
    vsElec: "Eletrônica sensível",
    vsElecNo: "A corrente irregular pode danificar a TV, o roteador ou o notebook.",
    vsElecYes: "Onda pura, mais segura para os seus aparelhos.",
    vsCare: "Manutenção",
    vsCareNo: "Óleo, vela, filtro e gasolina que estraga se ficar guardada.",
    vsCareYes: "Quase nenhuma. Você carrega e usa.",
    payEyebrow: "Compra na Venezuela",
    payTitle: "Pagamentos e envios",
    payLede: "Você confirma o valor no WhatsApp e paga com o método que já usa. Enviamos para todo o país com garantia.",
    shipTitle: "Envios com garantia",
    shipLede: "O suporte não termina em um chat que depois não responde. Você fala com a Deutschway do começo ao fim.",
    ship1: "Envios segurados para toda a Venezuela.",
    ship2: "Avisamos quando o equipamento sai e quando está para chegar.",
    ship3: "Antes de pagar, dizemos o tempo real até a sua cidade.",
    ship4: "Se o equipamento chegar com um problema, resolvemos com você.",
    payHow: "Pague do jeito mais fácil",
    payHowLede: "Zelle, USDT, dinheiro em dólares ou pagamento móvel. Você escolhe o método ao confirmar o orçamento.",
    payCash: "Dinheiro USD",
    payMobile: "Pagamento móvel",
    euKicker: "Você está na Europa?",
    euTitle: "Mora na Europa e quer enviar reserva para sua família na Venezuela?",
    euText: "Nós coordenamos a entrega direta na Venezuela com foto de comprovação e suporte técnico para sua família. Escreva e orçamos em euros ou dólares.",
    euCta: "Coordenar envio da Europa",
    faqEyebrow: "Dúvidas",
    faqTitle: "Perguntas frequentes",
    faqLede: "O técnico, com clareza. Se o seu caso não estiver aqui, vemos no WhatsApp antes de você pagar.",
    faq1q: "Funciona com a corrente da Venezuela (110-120 V / 60 Hz)?",
    faq1a: "Sim. A saída é de 110–120 V e 60 Hz, a mesma corrente da casa. Você liga o roteador, a lâmpada ou o notebook como em uma tomada normal.",
    faq2q: "Quanto tempo leva a carga solar?",
    faq2a: "Depende do modelo e do painel. Com o painel ideal, a carga aproximada é: RIVER 3 Plus umas 2,5 h, RIVER 3 Max e DELTA 3 Classic umas 3,5 h, DELTA 3 Max umas 6,5 h e DELTA Pro 3 umas 7 h. O sol real, a hora e a sombra mudam esse tempo. No catálogo você vê o painel ideal e o máximo de cada equipamento.",
    faq3q: "Posso ligar uma geladeira ou um ar-condicionado?",
    faq3a: "Uma geladeira eficiente, sim, a partir do DELTA 3 Classic. O compressor pede um pico na partida, por isso as RIVER não são recomendadas para geladeira de 150 W. Um ar-condicionado de parede quase nunca entra: consome mais do que estas estações conseguem manter. Conte o aparelho e dizemos com clareza, antes de você pagar.",
    faq4q: "Vocês fazem envios e dão garantia?",
    faq4a: "Sim. Enviamos para toda a Venezuela, com o equipamento segurado. Nas cidades principais o envio costuma levar de 24 a 72 horas úteis. Se você estiver mais longe, passamos o tempo e o custo antes de fechar a compra. A garantia você trata direto conosco.",
    ctaEyebrow: "Próximo passo",
    ctaTitle: "Confirme o modelo que a calculadora recomendou",
    ctaLede: "Escreva no WhatsApp. Confirmamos disponibilidade, preço com envio e o tempo de entrega até a sua cidade.",
    ctaWa: "Escrever no WhatsApp",
    footerTag: "Energia inteligente",
    footerNote: "Estações de reserva para casas e negócios na Venezuela. Cálculo claro, compra com suporte.",
    footerContact: "Contato",
    footerWa: "WhatsApp:",
    footerMail: "E-mail:",
    footerCountry: "Venezuela",
    footerHours: "Horário",
    footerDays: "Segunda a sábado",
    footerLegal: "© 2026 Deutschway. Todos os direitos reservados.",
    waFloat: "Escrever no WhatsApp",
    noscript: "Para ver o catálogo e a calculadora, ative o JavaScript no navegador."
  },
  de: {
    docTitle: "Deutschway — Ihr Zuhause bleibt nie dunkel",
    metaDesc: "Deutschway: Notstromstationen in Venezuela. Berechnen Sie Ihren Verbrauch, wählen Sie das passende Modell und holen Sie ein Angebot per WhatsApp.",
    ogTitle: "Deutschway — Passende Notstromversorgung für Ihr Zuhause",
    ogDesc: "Sehen Sie, welche Station Sie brauchen, wie viele echte Stunden sie hält, und fragen Sie per WhatsApp an. Lieferung in ganz Venezuela.",
    skipContent: "Zum Inhalt springen",
    introSkip: "Überspringen →",
    introPause: "Pause",
    introResume: "Weiter",
    introNext: "Weiter →",
    introCalc: "Zum Rechner ↓",
    introAria: "Visuelle Geschichte: eine tragbare Deutschway-Station geht durchs Haus und hält jeden Raum am Laufen",
    introPresent: "Eine tragbare Powerstation.",
    introPresentSub: "Ohne Benzin, ohne Lärm und mit Griff — überallhin mitnehmbar.",
    introOffice: "Nehmen Sie sie ins Arbeitszimmer.",
    introOfficeSub: "Arbeiten Sie mit WLAN und Laptop weiter, auch wenn der Strom ausfällt.",
    introKitchen: "Stellen Sie sie in die Küche.",
    introKitchenSub: "Halten Sie den Kühlschrank am Laufen, damit Lebensmittel nicht verderben.",
    introLiving: "Nutzen Sie sie im Wohnzimmer.",
    introLivingSub: "Fernseher, Licht und Ventilator laufen in völliger Stille.",
    introBedroom: "Schlafen Sie ruhig im Schlafzimmer.",
    introBedroomSub: "0 Lärm und 0 Abgase: ideal für Zimmer und Wohnungen.",
    introClose: "Ein Gerät für das ganze Haus.",
    introCloseSub: "Wählen Sie unten, was Sie einschalten möchten — wir empfehlen das Modell.",
    logoAria: "Deutschway, Startseite",
    navAria: "Hauptmenü",
    navCalc: "Rechner",
    navCatalog: "Katalog",
    navCompare: "Vergleichen",
    navPay: "Zahlung und Versand",
    navFaq: "Fragen",
    navStory: "▶ Wer wir sind",
    navWa: "WhatsApp",
    langAria: "Sprache",
    menuOpen: "Menü öffnen",
    calcEyebrow: "Rechner",
    calcTitle: "Welche Station brauchen Sie?",
    calcLede: "Wählen Sie einen Raum, schalten Sie Geräte ein, und wir empfehlen das Modell.",
    roomsAria: "Räume im Haus",
    roomSala: "Wohnzimmer",
    roomOficina: "Büro",
    roomCocina: "Küche",
    roomCuarto: "Schlafzimmer",
    houseHint: "Tippen Sie auf ein Gerät oder nutzen Sie die Liste unten. Die Auswahl bleibt, auch wenn Sie den Raum wechseln.",
    deviceRouter: "Router + Modem",
    deviceLuces: "3 LED-Lampen",
    deviceFan: "Ventilator",
    deviceTv: "TV 50\"",
    deviceLaptop: "Laptop",
    devicePc: "Desktop-PC",
    deviceFridge: "Sparsamer Kühlschrank",
    deviceCpap: "CPAP",
    ariaRouter: "Router + Modem, 15 W",
    ariaLuces: "3 LED-Lampen, 27 W",
    ariaFan: "Ventilator, 60 W",
    ariaTv: "Fernseher 50 Zoll, 90 W",
    ariaLaptop: "Laptop, 50 W",
    ariaPc: "Desktop-PC, 150 W",
    ariaFridge: "Sparsamer Kühlschrank, 80 oder 150 W",
    ariaCpap: "CPAP, 40 W",
    liveTitle: "Gerade eingeschaltet",
    calcClear: "Leeren",
    presetLights: "Internet und Licht",
    presetWork: "Homeoffice",
    presetFridge: "Kühlschrank + Basis",
    liveTotal: "W insgesamt",
    liveEmpty: "Kein Gerät eingeschaltet",
    hoursTitle: "Für wie viele Stunden?",
    hourShort: "Std.",
    wattUnit: "W",
    resultEmpty: "Schalten Sie mindestens ein Gerät ein, um die Empfehlung zu sehen",
    resultKicker: "Wir empfehlen",
    recDetails: "Details zu diesem Modell ↓",
    recForYou: "Für Sie empfohlen",
    loadOf: "{w} W von {max} W",
    removeDevice: "{name} entfernen",
    calcWa: "Per WhatsApp anfragen",
    picksMore: "Stunden aller 5 Modelle ansehen",
    hoursFine: "Stunden = (Wh × 0,85) ÷ Watt. Technische Schätzung: der echte Verbrauch ändert sich mit Gerät und Temperatur.",
    picked: "Sie versorgen: {list}.",
    durationUnknown: "Keine Laufzeitangabe",
    durationLong: "Hält länger als 99 Stunden",
    durationOne: "Hält etwa {n} Stunde",
    durationMany: "Hält etwa {n} Stunden",
    recNone: "Kein Modell deckt diese Last",
    recNoneHint: "Versuchen Sie, ein großes Gerät wegzulassen",
    recNoneMeta: "Der Verbrauch von {w} W liegt über dem, was diese Stationen halten können.",
    recBadge: "Empfohlen",
    noFit: "Passt nicht",
    fridge150: "Nicht empfohlen für einen 150-W-Kühlschrank",
    noCover: "Deckt {w} W nicht",
    shortFor: "Zu knapp für {h} Std.",
    verdictFullSmall: "Für {h} Std. empfehlen wir das {name}. Ein kleineres Modell hält diesen Verbrauch nicht.",
    verdictFull: "Für {h} Std. reicht das {name}. Es ist das kompakteste Modell, das Ihre Last deckt.",
    verdictShort: "Keine Station deckt {h} Std. bei diesem Verbrauch. Am längsten hält das {name}: etwa {hours}.",
    verdictOver: "Dieser Verbrauch ({w} W) liegt außerhalb des aktuellen Katalogs. Lassen Sie ein großes Gerät weg oder schreiben Sie uns, wir prüfen das.",
    fridgeNote: "Der sparsame Kühlschrank wird mit durchschnittlich 80 W oder 150 W gerechnet, je nach Ihrer Wahl. Der Kompressor zieht beim Start eine Spitze: RIVER-Modelle sind für einen 150-W-Kühlschrank nicht empfohlen. Wenn Sie das Typenschild haben, senden Sie uns ein Foto.",
    waDefault: "Hallo Deutschway, ich möchte ein Angebot für eine Notstromstation. Helfen Sie mir, das Modell nach meinem Verbrauch zu wählen?",
    waIntro: "Hallo Deutschway, ich habe diese Berechnung auf der Seite erstellt:",
    waHours: "Ich möchte abdecken: {h} Std.",
    waWatts: "Geschätzter Verbrauch: {w} W",
    waDevices: "Geräte:",
    waNoDevices: "Ich habe noch keine Geräte markiert.",
    waNoFit: "{name} ({wh} Wh): passt nicht",
    waRec: "Empfehlung der Seite: {name}",
    waRecNone: "Empfehlung der Seite: kein Modell deckt diese Last.",
    waClose: "Können Sie Verfügbarkeit, Preis und Versand in meine Stadt bestätigen?",
    waProduct: "Hallo Deutschway, ich möchte ein Angebot für das {name} ({wh} Wh, {w} W). Können Sie Preis, Verfügbarkeit und Versand bestätigen?",
    waSolar: "Hallo Deutschway, ich möchte nach tragbaren Solarmodulen (160W / 220W / 400W) zum Laden meiner Station fragen.",
    waUps: "Hallo Deutschway, ich möchte nach einer Mini-USV für den Router fragen.",
    waProtect: "Hallo Deutschway, ich möchte nach Spannungsschutz für meine Station und Haushaltsgeräte fragen.",
    waCombo: "Hallo Deutschway, ich möchte nach einem Paket mit Installation fragen, damit Kühlschrank, Internet und Licht bereit sind.",
    waEurope: "Hallo Deutschway, ich lebe in Europa und möchte Notstrom für meine Familie in Venezuela organisieren. Können Sie in Euro oder Dollar anbieten?",
    consult: "Anfragen",
    consultWa: "Per WhatsApp anfragen",
    priceAsk: "Anfragen",
    priceNoteAsk: "Preis wird per WhatsApp bestätigt.",
    priceNoteRef: "Richtpreis, ohne Versand.",
    specBattery: "Akku",
    specOutput: "Ausgang",
    specSolar: "Ideales Modul",
    specOutCont: "Dauerleistung",
    specSolarMax: "Max. Modul",
    specSolarCharge: "Solarladung ca.",
    specPrice: "Preis",
    specData: "Angabe",
    runtimeLight: "Internet und Licht (40 W)",
    runtimeFan: "+ Ventilator (90 W)",
    runtimeFridge: "Kühlschrank (150 W)",
    solarLine: "Modul max. {max} · Solarladung ca. {charge}",
    notRecommended: "Nicht empfohlen",
    tagEsencial: "Basis",
    tagDaily: "Alltag",
    tagFridge: "Kühlschrank",
    tagHome: "Ganzes Haus",
    tagMax: "Maximale Reserve",
    purposeRiverPlus: "Internet, Licht, Laptop, Telefone",
    purposeRiverMax: "Das Obige plus Ventilator oder TV",
    purposeDeltaClassic: "Sparsamer Kühlschrank, Internet und Licht",
    purposeDeltaMax: "Kühlschrank, Ventilator, TV und Licht",
    purposeDeltaPro: "Haus oder kleines Geschäft",
    altRiverPlus: "EcoFlow RIVER 3 Plus Station",
    altRiverMax: "EcoFlow RIVER 3 Max Station",
    altDeltaClassic: "EcoFlow DELTA 3 Classic Station",
    altDeltaMax: "EcoFlow DELTA 3 Max Station",
    altDeltaPro: "EcoFlow DELTA Pro 3 Station",
    trustAria: "Deutschway-Standard",
    trust1Title: "Originalgeräte",
    trust1Text: "EcoFlow-Linie mit Garantie.",
    trust2Title: "Echte Prüfung",
    trust2Text: "Wir prüfen jedes Gerät vor der Übergabe.",
    trust3Title: "Direkte Beratung",
    trust3Text: "Wir rechnen Ihren echten Verbrauch und verkaufen nichts Überflüssiges.",
    trust4Title: "Versicherter Versand",
    trust4Text: "Lieferungen und Versand im ganzen Land.",
    catalogEyebrow: "Katalog",
    catalogTitle: "Fünf Stationen, eine für jede Last",
    catalogLede: "Jede Karte zeigt Akku, Ausgang, Solarmodul und Richtstunden. Sie wählen mit Zahlen, nicht mit Versprechen.",
    catalogNote: "Preise bestätigen wir beim Angebot, zusammen mit dem Versand in Ihre Stadt.",
    addonEyebrow: "Zubehör",
    addonTitle: "Ergänzen Sie Ihre Reserve",
    addonLede: "Nützliches, günstiges Zubehör zum Laden, Schützen und Vorbereiten Ihres Hauses.",
    addon1Title: "Tragbare Solarmodule",
    addon1Text: "Laden Sie Ihre Station bei langen Ausfällen mit der Sonne.",
    addon2Title: "Mini-USV für den Router",
    addon2Text: "Halten Sie WLAN sofort am Laufen, mit überschaubarem Budget.",
    addon3Title: "Spannungsschutz",
    addon3Text: "Schützen Sie Station und Geräte vor Einbrüchen und Spitzen.",
    addon4Title: "Pakete mit Installation",
    addon4Text: "Persönliche Hilfe, damit Kühlschrank, Internet und Licht bereit sind.",
    tableEyebrow: "Technischer Vergleich",
    tableTitle: "Laufzeiten und Module, nebeneinander",
    tableLede: "Katalogwerte bei 40 W, 90 W und 150 W, plus das empfohlene Solarmodul für jedes Modell.",
    stepsEyebrow: "So arbeiten wir",
    stepsTitle: "Drei einfache Schritte",
    step1Title: "Berechnen Sie Ihren Verbrauch",
    step1Text: "Markieren Sie Geräte und Stunden. Der Rechner zeigt das Modell, das diese Last deckt.",
    step2Title: "Bestätigen Sie die Verfügbarkeit per WhatsApp",
    step2Text: "Wir antworten mit Preis, Bestand und echter Lieferzeit in Ihre Stadt.",
    step3Title: "Versicherter Versand und Support",
    step3Text: "Das Gerät geht versichert durch ganz Venezuela. Wenn etwas nicht stimmt, sprechen Sie direkt mit uns.",
    vsEyebrow: "Schneller Vergleich",
    vsTitle: "Leise Deutschway-Station vs. Benzingenerator",
    vsLede: "Ein Generator hilft weiter draußen, auf der Baustelle oder bei sehr großer Last. Im Haus bleibt die Station im Wohnzimmer.",
    vsGas: "Benzingenerator",
    vsUs: "Deutschway-Station",
    vsUse: "Nutzung im Haus",
    vsUseNo: "Nein. Abgase und Kohlenmonoxid dürfen nicht im Wohnzimmer bleiben.",
    vsUseYes: "Ja. Sie stellen sie neben den Kühlschrank, ohne Abgase.",
    vsNoise: "Lärm",
    vsNoiseNo: "Laut. Man hört ihn in der ganzen Straße.",
    vsNoiseYes: "Leise. Sie kann laufen, während Sie ruhen.",
    vsFuel: "Kraftstoff",
    vsFuelNo: "Benzin. Man muss es suchen, lagern und manchmal anstehen.",
    vsFuelYes: "Akku. Lädt am Hausstrom oder mit der Sonne.",
    vsStart: "Start",
    vsStartNo: "Man muss rausgehen, die Schnur ziehen und warten, bis er anspringt.",
    vsStartYes: "Sie lassen sie bereit, und sie antwortet sofort, ohne das Haus zu verlassen.",
    vsElec: "Empfindliche Elektronik",
    vsElecNo: "Unruhiger Strom kann Fernseher, Router oder Laptop beschädigen.",
    vsElecYes: "Reine Sinuswelle, sicherer für Ihre Geräte.",
    vsCare: "Wartung",
    vsCareNo: "Öl, Zündkerze, Filter und Benzin, das bei Lagerung schlecht wird.",
    vsCareYes: "Fast keine. Laden und nutzen.",
    payEyebrow: "Kauf in Venezuela",
    payTitle: "Zahlung und Versand",
    payLede: "Sie bestätigen den Betrag per WhatsApp und zahlen mit der Methode, die Sie schon nutzen. Wir liefern landesweit mit Garantie.",
    shipTitle: "Versand mit Garantie",
    shipLede: "Der Support endet nicht in einem Chat, der später schweigt. Sie sprechen von Anfang bis Ende mit Deutschway.",
    ship1: "Versicherter Versand in ganz Venezuela.",
    ship2: "Wir schreiben, wenn das Gerät losgeht und wenn es bald ankommt.",
    ship3: "Vor der Zahlung nennen wir die echte Zeit in Ihre Stadt.",
    ship4: "Wenn das Gerät mit einem Problem ankommt, lösen wir es mit Ihnen.",
    payHow: "Zahlen Sie, wie es Ihnen am leichtesten fällt",
    payHowLede: "Zelle, USDT, Bargeld in Dollar oder mobile Zahlung. Die Methode wählen Sie bei der Angebotsbestätigung.",
    payCash: "Bargeld USD",
    payMobile: "Mobile Zahlung",
    euKicker: "Sind Sie in Europa?",
    euTitle: "Leben Sie in Europa und möchten Ihrer Familie in Venezuela Notstrom schicken?",
    euText: "Wir organisieren die direkte Lieferung in Venezuela mit Nachweisfoto und technischem Support für Ihre Familie. Schreiben Sie uns, wir rechnen in Euro oder Dollar.",
    euCta: "Versand aus Europa organisieren",
    faqEyebrow: "Fragen",
    faqTitle: "Häufige Fragen",
    faqLede: "Technik, klar gesagt. Wenn Ihr Fall hier fehlt, klären wir ihn per WhatsApp, bevor Sie zahlen.",
    faq1q: "Funktioniert das mit dem Stromnetz Venezuelas (110-120 V / 60 Hz)?",
    faq1a: "Ja. Der Ausgang ist 110–120 V und 60 Hz, derselbe Strom wie im Haus. Router, Lampe oder Laptop stecken Sie wie in eine normale Steckdose.",
    faq2q: "Wie lange dauert die Solarladung?",
    faq2a: "Das hängt von Modell und Modul ab. Mit dem idealen Modul gilt ungefähr: RIVER 3 Plus etwa 2,5 Std., RIVER 3 Max und DELTA 3 Classic etwa 3,5 Std., DELTA 3 Max etwa 6,5 Std. und DELTA Pro 3 etwa 7 Std. Echte Sonne, Tageszeit und Schatten ändern diese Zeit. Im Katalog sehen Sie das ideale und das maximale Modul jedes Geräts.",
    faq3q: "Kann ich einen Kühlschrank oder eine Klimaanlage anschließen?",
    faq3a: "Ein sparsamer Kühlschrank ja, ab dem DELTA 3 Classic. Der Kompressor zieht beim Start eine Spitze, deshalb sind RIVER-Modelle für einen 150-W-Kühlschrank nicht empfohlen. Eine Wandklimaanlage passt fast nie: sie verbraucht mehr, als diese Stationen halten können. Nennen Sie uns das Gerät, und wir sagen es klar, bevor Sie zahlen.",
    faq4q: "Gibt es Versand und Garantie?",
    faq4a: "Ja. Wir liefern in ganz Venezuela, das Gerät ist versichert. In den großen Städten dauert der Versand meist 24 bis 72 Werktagsstunden. Wenn Sie weiter weg sind, nennen wir Zeit und Kosten vor dem Kaufabschluss. Die Garantie klären Sie direkt mit uns.",
    ctaEyebrow: "Nächster Schritt",
    ctaTitle: "Bestätigen Sie das Modell, das der Rechner empfohlen hat",
    ctaLede: "Schreiben Sie uns per WhatsApp. Wir bestätigen Verfügbarkeit, Preis mit Versand und die Lieferzeit in Ihre Stadt.",
    ctaWa: "Per WhatsApp schreiben",
    footerTag: "Intelligente Energie",
    footerNote: "Notstromstationen für Häuser und Betriebe in Venezuela. Klare Rechnung, Kauf mit Support.",
    footerContact: "Kontakt",
    footerWa: "WhatsApp:",
    footerMail: "E-Mail:",
    footerCountry: "Venezuela",
    footerHours: "Öffnungszeiten",
    footerDays: "Montag bis Samstag",
    footerLegal: "© 2026 Deutschway. Alle Rechte vorbehalten.",
    waFloat: "Per WhatsApp schreiben",
    noscript: "Um Katalog und Rechner zu sehen, aktivieren Sie JavaScript im Browser."
  }
};

const PRODUCT_I18N = {
  "river-3-plus": { tag: "tagEsencial", purpose: "purposeRiverPlus", alt: "altRiverPlus" },
  "river-3-max": { tag: "tagDaily", purpose: "purposeRiverMax", alt: "altRiverMax" },
  "delta-3-classic": { tag: "tagFridge", purpose: "purposeDeltaClassic", alt: "altDeltaClassic" },
  "delta-3-max": { tag: "tagHome", purpose: "purposeDeltaMax", alt: "altDeltaMax" },
  "delta-pro-3": { tag: "tagMax", purpose: "purposeDeltaPro", alt: "altDeltaPro" },
};

const DEVICE_I18N = {
  router: "deviceRouter",
  luces: "deviceLuces",
  ventilador: "deviceFan",
  tv: "deviceTv",
  laptop: "deviceLaptop",
  pc: "devicePc",
  nevera: "deviceFridge",
  cpap: "deviceCpap",
};

function t(key, vars) {
  const table = I18N[currentLang] || I18N.es;
  let text = table[key] ?? I18N.es[key] ?? key;
  if (vars) {
    Object.entries(vars).forEach(([name, value]) => {
      text = text.replaceAll(`{${name}}`, String(value));
    });
  }
  return text;
}

function deviceName(item) {
  return t(DEVICE_I18N[item.id] || item.name);
}

const SUPPORTED_LANGS = ["es", "ru", "uk", "en", "pt", "de"];
const LANG_META = {
  es: { code: "ES", html: "es", locale: "es-VE", og: "es_VE", decimal: ",", wh: "Wh" },
  ru: { code: "RU", html: "ru", locale: "ru-RU", og: "ru_RU", decimal: ",", wh: "Вт·ч" },
  uk: { code: "UK", html: "uk", locale: "uk-UA", og: "uk_UA", decimal: ",", wh: "Вт·год" },
  en: { code: "EN", html: "en", locale: "en-US", og: "en_US", decimal: ".", wh: "Wh" },
  pt: { code: "PT", html: "pt-BR", locale: "pt-BR", og: "pt_BR", decimal: ",", wh: "Wh" },
  de: { code: "DE", html: "de", locale: "de-DE", og: "de_DE", decimal: ",", wh: "Wh" },
};

function langMeta() {
  return LANG_META[currentLang] || LANG_META.es;
}

function localeCode() {
  return langMeta().locale;
}

function wattLabel(value) {
  return `${value} ${t("wattUnit")}`;
}

function formatDecimal(value) {
  const rounded = Math.round(value * 10) / 10;
  if (Number.isInteger(rounded)) return String(rounded);
  return rounded.toFixed(1).replace(".", langMeta().decimal);
}

function compactHours(value) {
  const unit = t("hourShort");
  return currentLang === "de" || currentLang === "uk" ? `${value} ${unit}` : `${value}${unit}`;
}

function localizeCatalogText(value) {
  let text = String(value)
    .replaceAll("No recomendada", t("notRecommended"))
    .replaceAll(" h", ` ${t("hourShort")}`)
    .replaceAll(" W", ` ${t("wattUnit")}`);
  if (currentLang === "en") text = text.replace(/(\d),(\d)/g, "$1.$2");
  return text;
}

function mapBrowserLang(value) {
  const code = String(value || "").toLowerCase();
  if (code === "uk" || code.startsWith("uk-")) return "uk";
  if (code === "ru" || code.startsWith("ru-")) return "ru";
  if (code === "en" || code.startsWith("en-")) return "en";
  if (code === "pt" || code.startsWith("pt-")) return "pt";
  if (code === "de" || code.startsWith("de-")) return "de";
  if (code === "es" || code.startsWith("es-")) return "es";
  return null;
}

function detectLang() {
  try {
    const saved = localStorage.getItem("dw_lang");
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch (e) {}
  const list = [...(navigator.languages || []), navigator.language].filter(Boolean);
  for (const item of list) {
    const mapped = mapBrowserLang(item);
    if (mapped) return mapped;
  }
  return "es";
}

function closeLangMenu() {
  const toggle = document.querySelector("#lang-toggle");
  const menu = document.querySelector("#lang-menu");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  if (menu) menu.hidden = true;
}

function applyI18n(lang) {
  currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "es";
  document.documentElement.lang = langMeta().html;
  document.title = t("docTitle");
  document.querySelector('meta[name="description"]')?.setAttribute("content", t("metaDesc"));
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", t("ogTitle"));
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", t("ogDesc"));
  document.querySelector('meta[property="og:locale"]')?.setAttribute("content", langMeta().og);

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((node) => {
    node.setAttribute("title", t(node.getAttribute("data-i18n-title")));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria")));
  });
  document.querySelectorAll("[data-i18n-wa]").forEach((node) => {
    node.setAttribute("data-wa-message", t(node.getAttribute("data-i18n-wa")));
  });
  document.querySelectorAll(".compare-cell.is-no").forEach((node) => {
    node.setAttribute("data-col", t("vsGas"));
  });
  document.querySelectorAll(".compare-cell.is-yes").forEach((node) => {
    node.setAttribute("data-col", t("vsUs"));
  });
  document.querySelectorAll(".lang-switch [data-lang]").forEach((button) => {
    button.setAttribute("aria-selected", button.dataset.lang === currentLang ? "true" : "false");
  });
  const code = document.querySelector("#lang-code");
  if (code) code.textContent = langMeta().code;
  introApi?.syncCopy();
}

function refreshLocalizedUi() {
  bindWhatsappLinks();
  renderProducts();
  renderCompareTable();
  document.querySelectorAll("#hours [data-hours]").forEach((button) => {
    button.textContent = compactHours(button.dataset.hours);
  });
  document.querySelectorAll("#devices .device-name").forEach((node) => {
    const id = node.closest(".device-wrap")?.querySelector("input")?.value;
    if (id) node.textContent = t(DEVICE_I18N[id]);
  });
  document.querySelectorAll("#devices .device-w").forEach((node) => {
    const id = node.dataset.wattsFor;
    const item = APPLIANCES.find((entry) => entry.id === id);
    if (!item) return;
    node.textContent = item.wattsOptions
      ? `${item.wattsOptions.join(" / ")} ${t("wattUnit")}`
      : wattLabel(item.watts);
  });
  document.querySelectorAll(".iso-device .iso-watts").forEach((node) => {
    if (node.dataset.houseWatts === "nevera") return;
    const raw = node.textContent.replace(/[^\d]/g, "");
    if (raw) node.textContent = wattLabel(raw);
  });
  document.querySelectorAll("[data-fridge-watts]").forEach((button) => {
    button.textContent = wattLabel(button.dataset.fridgeWatts);
  });
  updateCalculator();
}

function setLang(lang) {
  const next = SUPPORTED_LANGS.includes(lang) ? lang : "es";
  try {
    localStorage.setItem("dw_lang", next);
  } catch (e) {}
  applyI18n(next);
  refreshLocalizedUi();
  closeLangMenu();
}

function initLang() {
  applyI18n(detectLang());
  const toggle = document.querySelector("#lang-toggle");
  const menu = document.querySelector("#lang-menu");
  toggle?.addEventListener("click", (event) => {
    event.stopPropagation();
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", open ? "false" : "true");
    if (menu) menu.hidden = open;
  });
  menu?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (!button) return;
    setLang(button.dataset.lang);
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".lang-switch")) closeLangMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLangMenu();
  });
}

function waUrl(message) {
  const text = message || t("waDefault");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function formatPhone(raw) {
  const value = String(raw).trim();
  if (/^58\d{10}$/.test(value)) {
    return `+58 ${value.slice(2, 5)} ${value.slice(5, 8)} ${value.slice(8)}`;
  }
  return value.startsWith("+") ? value : `+${value}`;
}

function formatPrice(product) {
  if (product.priceUsd == null || product.priceUsd === "") return t("priceAsk");
  const amount = Number(product.priceUsd);
  if (!Number.isFinite(amount)) return t("priceAsk");
  const digits = Number.isInteger(amount) ? 0 : 2;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
}

function formatHours(hours) {
  if (!Number.isFinite(hours)) return "—";
  if (hours >= 99) return `99+ ${t("hourShort")}`;
  const rounded = Math.round(hours * 10) / 10;
  return `${formatDecimal(rounded)} ${t("hourShort")}`;
}

function formatDuration(hours) {
  if (!Number.isFinite(hours)) return t("durationUnknown");
  if (hours >= 99) return t("durationLong");
  const rounded = Math.round(hours * 10) / 10;
  return t(rounded === 1 ? "durationOne" : "durationMany", { n: formatDecimal(rounded) });
}

function formatWh(value) {
  return `${new Intl.NumberFormat(localeCode()).format(value)} ${langMeta().wh}`;
}

function runtimeHours(product, watts) {
  if (watts <= 0) return Infinity;
  return (product.capacityWh * EFFICIENCY) / watts;
}

function applianceWatts(item) {
  if (item.id === "nevera") return fridgeWatts;
  return item.watts;
}

function waIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("fill", "currentColor");
  path.setAttribute(
    "d",
    "M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a9.9 9.9 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.77 14.05c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.14-.95-.31-1.64-.61-2.88-1.25-4.76-4.16-4.9-4.35-.15-.2-1.17-1.55-1.17-2.96 0-1.4.74-2.09 1-2.37.26-.28.57-.35.76-.35h.55c.17 0 .4-.07.63.48.24.57.81 1.97.88 2.11.07.15.12.32.02.51-.09.19-.14.31-.28.48-.14.16-.3.37-.42.49-.14.14-.29.29-.12.56.16.28.73 1.2 1.57 1.95 1.08.96 1.98 1.26 2.26 1.4.28.15.45.12.61-.07.17-.19.7-.81.88-1.09.19-.28.37-.23.63-.14.26.1 1.65.78 1.93.92.29.14.48.21.55.33.07.11.07.67-.17 1.35z"
  );
  svg.appendChild(path);
  return svg;
}

function bindWhatsappLinks() {
  document.querySelectorAll("[data-wa]").forEach((link) => {
    const message = link.getAttribute("data-wa-message") || t("waDefault");
    link.href = waUrl(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  const footerNumber = document.querySelector("#footer-number");
  if (footerNumber) footerNumber.textContent = formatPhone(WHATSAPP_NUMBER);
}

function renderProducts() {
  const grid = document.querySelector("#catalog");
  if (!grid) return;
  grid.replaceChildren();

  PRODUCTS.forEach((product) => {
    const copy = PRODUCT_I18N[product.id] || {};
    const card = document.createElement("article");
    card.className = "product-card";
    card.id = `modelo-${product.id}`;

    const media = document.createElement("div");
    media.className = "product-media";

    const tag = document.createElement("span");
    tag.className = product.tone === "accent" ? "tag tag-accent" : "tag";
    tag.textContent = t(copy.tag) || product.tag;

    const image = document.createElement("img");
    image.src = `${product.image}?v=ambar2`;
    image.alt = t(copy.alt) || product.imageAlt || product.name;
    image.width = 640;
    image.height = 400;

    media.append(tag, image);

    const body = document.createElement("div");
    body.className = "product-body";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const stats = document.createElement("dl");
    stats.className = "stats";
    [
      [t("specBattery"), formatWh(product.capacityWh)],
      [t("specOutput"), wattLabel(product.outputW)],
      [t("specSolar"), localizeCatalogText(product.solarIdeal)],
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      item.append(dt, dd);
      stats.append(item);
    });

    const purpose = document.createElement("p");
    purpose.className = "product-purpose";
    purpose.textContent = t(copy.purpose) || product.purpose;

    const solar = document.createElement("p");
    solar.className = "product-details";
    solar.textContent = t("solarLine", {
      max: localizeCatalogText(product.solarMax),
      charge: localizeCatalogText(product.solarCharge),
    });

    const runtime = document.createElement("ul");
    runtime.className = "runtime";
    [
      [t("runtimeLight"), product.runtimeRef.light],
      [t("runtimeFan"), product.runtimeRef.fan],
      [t("runtimeFridge"), product.runtimeRef.fridge],
    ].forEach(([label, value]) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      const hours = document.createElement("strong");
      name.textContent = label;
      hours.textContent = localizeCatalogText(value);
      li.append(name, hours);
      runtime.append(li);
    });

    const foot = document.createElement("div");
    foot.className = "product-foot";

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(product);

    const note = document.createElement("p");
    note.className = "price-note";
    note.textContent = product.priceUsd == null ? t("priceNoteAsk") : t("priceNoteRef");

    const link = document.createElement("a");
    link.className = "btn btn-wa";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.href = waUrl(
      t("waProduct", { name: product.name, wh: product.capacityWh, w: product.outputW })
    );
    link.append(waIcon(), document.createTextNode(t("consultWa")));

    foot.append(price, note, link);
    body.append(title, stats, purpose, solar, runtime, foot);
    card.append(media, body);
    grid.append(card);
  });
}

function renderCompareTable() {
  const table = document.querySelector("#compare-table");
  if (!table) return;
  table.replaceChildren();

  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  const first = document.createElement("th");
  first.scope = "col";
  first.textContent = t("specData");
  headRow.append(first);
  PRODUCTS.forEach((product) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = product.name;
    headRow.append(th);
  });
  head.append(headRow);

  const body = document.createElement("tbody");
  const rows = [
    [t("specBattery"), (product) => formatWh(product.capacityWh)],
    [t("specOutCont"), (product) => wattLabel(product.outputW)],
    [t("runtimeLight"), (product) => localizeCatalogText(product.runtimeRef.light)],
    [t("runtimeFan"), (product) => localizeCatalogText(product.runtimeRef.fan)],
    [t("runtimeFridge"), (product) => localizeCatalogText(product.runtimeRef.fridge)],
    [t("specSolar"), (product) => localizeCatalogText(product.solarIdeal)],
    [t("specSolarMax"), (product) => localizeCatalogText(product.solarMax)],
    [t("specSolarCharge"), (product) => localizeCatalogText(product.solarCharge)],
    [t("specPrice"), (product) => formatPrice(product)],
  ];

  rows.forEach(([label, getter]) => {
    const row = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = label;
    row.append(th);
    PRODUCTS.forEach((product) => {
      const td = document.createElement("td");
      td.textContent = getter(product);
      row.append(td);
    });
    body.append(row);
  });

  table.append(head, body);
}

function selectedAppliances() {
  return [...document.querySelectorAll("#devices input:checked")]
    .map((input) => APPLIANCES.find((item) => item.id === input.value))
    .filter(Boolean)
    .map((item) => ({ ...item, watts: applianceWatts(item), name: deviceName(item) }));
}

function applianceLabelWatts(item, on) {
  if (item.id === "nevera") return on ? wattLabel(fridgeWatts) : `80 / 150 ${t("wattUnit")}`;
  return wattLabel(item.watts);
}

function deviceIcon(id) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = DEVICE_ICON_PATHS[id] || "";
  return svg;
}

function selectedDeviceIds() {
  return [...document.querySelectorAll("#devices input:checked")].map((input) => input.value).sort();
}

function syncPresetButtons() {
  const current = selectedDeviceIds().join(",");
  document.querySelectorAll("#calc-presets [data-preset]").forEach((button) => {
    const preset = CALC_PRESETS.find((item) => item.id === button.dataset.preset);
    const match = Boolean(preset) && [...preset.devices].sort().join(",") === current;
    button.classList.toggle("is-on", match);
  });
}

function applyDeviceSet(ids) {
  const wanted = new Set(ids);
  document.querySelectorAll("#devices input").forEach((input) => {
    input.checked = wanted.has(input.value);
  });
  updateCalculator();
}

function renderRoomDevices() {
  const list = document.querySelector("#room-devices");
  const room = ROOMS.find((item) => item.id === selectedRoom);
  if (!list || !room) return;

  list.replaceChildren();
  room.devices.forEach((id) => {
    const item = APPLIANCES.find((entry) => entry.id === id);
    if (!item) return;
    const input = document.querySelector(`#devices input[value="${id}"]`);
    const on = Boolean(input?.checked);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `room-device${on ? " is-on" : ""}`;
    button.dataset.device = id;
    button.setAttribute("aria-pressed", on ? "true" : "false");
    const icon = document.createElement("span");
    icon.className = "room-device-icon";
    icon.append(deviceIcon(id));
    const copy = document.createElement("span");
    copy.className = "room-device-copy";
    const name = document.createElement("span");
    name.className = "room-device-name";
    name.textContent = deviceName(item);
    const watts = document.createElement("span");
    watts.className = "room-device-watts";
    watts.textContent = applianceLabelWatts(item, on);
    copy.append(name, watts);
    const check = document.createElement("span");
    check.className = "room-device-check";
    check.setAttribute("aria-hidden", "true");
    button.append(icon, copy, check);
    list.append(button);
  });
}

function setRoom(roomId) {
  selectedRoom = roomId;
  document.querySelectorAll("#room-tabs [data-room]").forEach((button) => {
    button.setAttribute("aria-selected", button.dataset.room === roomId ? "true" : "false");
  });
  document.querySelectorAll(".room-scene").forEach((scene) => {
    scene.classList.toggle("is-active", scene.dataset.room === roomId);
  });
  const fridgeControls = document.querySelector("#fridge-controls");
  if (fridgeControls) fridgeControls.hidden = roomId !== "cocina";
  renderRoomDevices();
}

function renderCalculator() {
  const devices = document.querySelector("#devices");
  const hours = document.querySelector("#hours");
  if (!devices || !hours) return;

  APPLIANCES.forEach((item) => {
    const wrap = document.createElement("div");
    wrap.className = "device-wrap";

    const label = document.createElement("label");
    label.className = "device";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = item.id;

    const box = document.createElement("span");
    box.className = "box";
    box.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.className = "device-name";
    name.textContent = deviceName(item);

    const watts = document.createElement("span");
    watts.className = "device-w";
    watts.dataset.wattsFor = item.id;
    watts.textContent = item.wattsOptions
      ? `${item.wattsOptions.join(" / ")} ${t("wattUnit")}`
      : wattLabel(item.watts);

    label.append(input, box, name, watts);
    wrap.append(label);

    devices.append(wrap);
  });

  HOURS.forEach((hour) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${hour}${t("hourShort")}`;
    button.setAttribute("aria-pressed", hour === DEFAULT_HOURS ? "true" : "false");
    button.dataset.hours = String(hour);
    hours.append(button);
  });

  devices.addEventListener("change", updateCalculator);

  const house = document.querySelector("#house");
  const fridgeControls = document.querySelector("#fridge-controls");
  const roomTabs = document.querySelector("#room-tabs");
  const roomDevices = document.querySelector("#room-devices");

  const toggleDevice = (id) => {
    const input = devices.querySelector(`input[value="${id}"]`);
    if (!input) return;
    input.checked = !input.checked;
    updateCalculator();
  };

  house?.querySelectorAll("[data-device]").forEach((node) => {
    node.addEventListener("click", () => toggleDevice(node.dataset.device));
    node.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      toggleDevice(node.dataset.device);
    });
  });

  roomTabs?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-room]");
    if (!button) return;
    setRoom(button.dataset.room);
  });

  roomDevices?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-device]");
    if (!button) return;
    toggleDevice(button.dataset.device);
  });

  document.querySelector("#live-list")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove-device]");
    if (!button) return;
    toggleDevice(button.dataset.removeDevice);
  });

  document.querySelector("#calc-clear")?.addEventListener("click", () => {
    applyDeviceSet([]);
  });

  document.querySelector("#calc-presets")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-preset]");
    if (!button) return;
    const preset = CALC_PRESETS.find((item) => item.id === button.dataset.preset);
    if (!preset) return;
    applyDeviceSet(preset.devices);
  });

  document.querySelector("#rec-details")?.addEventListener("click", (event) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href || href === "#productos") return;
    const card = document.querySelector(href);
    if (!card) return;
    event.preventDefault();
    card.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  fridgeControls?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-fridge-watts]");
    if (!button) return;
    fridgeWatts = Number(button.dataset.fridgeWatts);
    fridgeControls.querySelectorAll("[data-fridge-watts]").forEach((item) => {
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });
    const nevera = devices.querySelector('input[value="nevera"]');
    if (nevera) nevera.checked = true;
    updateCalculator();
  });

  hours.addEventListener("click", (event) => {
    const button = event.target.closest("[data-hours]");
    if (!button) return;
    selectedHours = Number(button.dataset.hours);
    hours.querySelectorAll("button").forEach((item) => {
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });
    updateCalculator();
  });

  const trabajo = CALC_PRESETS.find((item) => item.id === "trabajo");
  if (trabajo) {
    setRoom("oficina");
    applyDeviceSet(trabajo.devices);
  } else {
    setRoom(selectedRoom);
    updateCalculator();
  }
}

function productFitsLoad(product, chosen, totalW) {
  if (totalW <= 0 || totalW > product.outputW) return false;
  const fridge = chosen.find((item) => item.id === "nevera");
  if (fridge && fridge.watts >= 150 && !product.fridge150Ok) return false;
  return true;
}

function updateCalculator() {
  const chosen = selectedAppliances();
  const totalW = chosen.reduce((sum, item) => sum + item.watts, 0);
  const maxOut = Math.max(...PRODUCTS.map((product) => product.outputW));
  const minOut = Math.min(...PRODUCTS.map((product) => product.outputW));
  const fridgeOn = chosen.some((item) => item.id === "nevera");

  const fridgeWattsLabel = document.querySelector("[data-watts-for='nevera']");
  if (fridgeWattsLabel) {
    fridgeWattsLabel.textContent = fridgeOn ? wattLabel(fridgeWatts) : `80 / 150 ${t("wattUnit")}`;
  }

  document.querySelectorAll(".house-watts").forEach((node) => {
    node.textContent = wattLabel(totalW);
  });

  document.querySelectorAll("[data-house-watts='nevera']").forEach((node) => {
    node.textContent = fridgeOn ? wattLabel(fridgeWatts) : `80 / 150 ${t("wattUnit")}`;
  });

  document.querySelectorAll("#devices input").forEach((input) => {
    const on = input.checked;
    document.querySelectorAll(`[data-device="${input.value}"]`).forEach((node) => {
      node.classList.toggle("is-on", on);
      node.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll(`[data-cable="${input.value}"]`).forEach((node) => {
      node.classList.toggle("is-on", on);
    });
  });

  const liveList = document.querySelector("#live-list");
  if (liveList) {
    liveList.replaceChildren();
    if (!chosen.length) {
      const empty = document.createElement("li");
      empty.className = "is-empty";
      empty.textContent = t("liveEmpty");
      liveList.append(empty);
    } else {
      chosen.forEach((item) => {
        const row = document.createElement("li");
        row.className = "live-chip";
        const name = document.createElement("span");
        name.className = "live-chip-name";
        name.textContent = `${item.name} · ${wattLabel(item.watts)}`;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "live-chip-remove";
        remove.dataset.removeDevice = item.id;
        remove.setAttribute("aria-label", t("removeDevice", { name: item.name }));
        remove.textContent = "×";
        row.append(name, remove);
        liveList.append(row);
      });
    }
  }

  renderRoomDevices();
  syncPresetButtons();

  const ranked = PRODUCTS.map((product) => {
    const hours = runtimeHours(product, totalW);
    const fitsPower = productFitsLoad(product, chosen, totalW);
    const fitsTime = fitsPower && Math.round(hours * 10) / 10 >= selectedHours;
    return { product, hours, fitsPower, fitsTime };
  });

  const full = ranked
    .filter((item) => item.fitsTime)
    .sort((a, b) => a.product.capacityWh - b.product.capacityWh);
  const powerOk = ranked
    .filter((item) => item.fitsPower)
    .sort((a, b) => b.hours - a.hours);

  let reason = "empty";
  let recommended = null;
  if (totalW <= 0) reason = "empty";
  else if (full.length) {
    reason = "full";
    recommended = full[0].product;
  } else if (powerOk.length) {
    reason = "short";
    recommended = powerOk[0].product;
  } else {
    reason = "over";
  }

  const totalNode = document.querySelector("#total-w");
  if (totalNode) totalNode.textContent = String(totalW);

  const bar = document.querySelector("#load-bar");
  if (bar) {
    let pct = 0;
    let level = "ok";
    if (totalW > 0 && recommended) {
      const best = ranked.find((item) => item.product.id === recommended.id);
      pct = Math.min(100, (best.hours / selectedHours) * 100);
      level = best.fitsTime ? "ok" : "mid";
    } else if (totalW > maxOut) {
      pct = 100;
      level = "over";
    }
    bar.style.width = `${pct}%`;
    bar.dataset.level = level;
  }

  const emptyState = document.querySelector("#result-empty");
  const readyState = document.querySelector("#result-ready");
  if (emptyState) emptyState.hidden = totalW > 0;
  if (readyState) readyState.hidden = totalW <= 0;

  const picked = document.querySelector("#picked-list");
  if (picked) {
    picked.textContent = chosen.length
      ? t("picked", { list: chosen.map((item) => `${item.name} (${wattLabel(item.watts)})`).join(", ") })
      : "";
  }

  const recName = document.querySelector("#rec-name");
  const recHours = document.querySelector("#rec-hours");
  const recMeta = document.querySelector("#rec-meta");
  if (recName && recHours && recMeta) {
    if (reason === "empty") {
      recName.textContent = "";
      recHours.textContent = "";
      recMeta.textContent = "";
    } else if (recommended) {
      const best = ranked.find((item) => item.product.id === recommended.id);
      recName.textContent = recommended.name;
      recHours.textContent = formatDuration(best.hours);
      recMeta.textContent = `${formatWh(recommended.capacityWh)} · ${wattLabel(recommended.outputW)} · ${formatPrice(recommended)}`;
    } else {
      recName.textContent = t("recNone");
      recHours.textContent = t("recNoneHint");
      recMeta.textContent = t("recNoneMeta", { w: totalW });
    }
  }

  const recDetails = document.querySelector("#rec-details");
  if (recDetails) {
    if (recommended) {
      recDetails.hidden = false;
      recDetails.href = `#modelo-${recommended.id}`;
    } else {
      recDetails.hidden = true;
      recDetails.href = "#productos";
    }
  }

  const recBadge = document.querySelector("#rec-badge");
  if (recBadge) recBadge.hidden = !recommended;

  const powerMeter = document.querySelector("#power-meter");
  const powerLabel = document.querySelector("#power-label");
  const powerFill = document.querySelector("#power-fill");
  if (powerMeter && powerLabel && powerFill) {
    if (recommended && totalW > 0) {
      const pct = Math.min(100, (totalW / recommended.outputW) * 100);
      powerMeter.hidden = false;
      powerFill.style.width = `${pct}%`;
      powerLabel.textContent = t("loadOf", { w: totalW, max: recommended.outputW });
    } else {
      powerMeter.hidden = true;
      powerFill.style.width = "0%";
      powerLabel.textContent = "";
    }
  }

  const picks = document.querySelector("#picks");
  if (picks) {
    picks.replaceChildren();
    ranked.forEach((item) => {
      const card = document.createElement("article");
      const isBest = recommended && item.product.id === recommended.id;
      card.className = `pick${isBest ? " is-best" : ""}${!item.fitsPower && totalW > 0 ? " is-over" : ""}`;

      const name = document.createElement("p");
      name.className = "pick-name";
      name.textContent = item.product.name;
      if (isBest) {
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = t("recBadge");
        name.append(badge);
      }

      const meta = document.createElement("p");
      meta.className = "pick-meta";
      meta.textContent = `${formatWh(item.product.capacityWh)} · ${wattLabel(item.product.outputW)}`;

      const hours = document.createElement("p");
      hours.className = "pick-hours";
      hours.textContent = item.fitsPower || totalW === 0 ? formatHours(item.hours) : t("noFit");

      if (totalW > 0 && !item.fitsPower) {
        const fridge = chosen.find((entry) => entry.id === "nevera");
        meta.textContent =
          fridge && fridge.watts >= 150 && !item.product.fridge150Ok
            ? t("fridge150")
            : t("noCover", { w: totalW });
      } else if (totalW > 0 && !item.fitsTime) {
        meta.textContent = t("shortFor", { h: selectedHours });
      }

      card.append(name, hours, meta);
      picks.append(card);
    });
  }

  const verdict = document.querySelector("#verdict");
  if (verdict) {
    verdict.className = "verdict";
    if (reason === "empty") {
      verdict.textContent = "";
    } else if (reason === "full") {
      verdict.classList.add("is-ok");
      const smallerMissed = ranked.some(
        (item) => item.product.capacityWh < recommended.capacityWh && !item.fitsTime
      );
      verdict.textContent = smallerMissed
        ? t("verdictFullSmall", { h: selectedHours, name: recommended.name })
        : t("verdictFull", { h: selectedHours, name: recommended.name });
    } else if (reason === "short") {
      verdict.classList.add("is-warn");
      const best = ranked.find((item) => item.product.id === recommended.id);
      verdict.textContent = t("verdictShort", {
        h: selectedHours,
        name: recommended.name,
        hours: formatHours(best.hours),
      });
    } else {
      verdict.classList.add("is-bad");
      verdict.textContent = t("verdictOver", { w: totalW });
    }
  }

  const fridge = document.querySelector("#fridge-note");
  if (fridge) {
    fridge.hidden = !fridgeOn;
    fridge.textContent = fridgeOn ? t("fridgeNote") : "";
  }

  const lines = [
    t("waIntro"),
    "",
    t("waHours", { h: selectedHours }),
    t("waWatts", { w: totalW }),
    "",
    chosen.length ? t("waDevices") : t("waNoDevices"),
    ...chosen.map((item) => `- ${item.name} (${wattLabel(item.watts)})`),
    "",
    ...ranked.map((item) => {
      if (!item.fitsPower && totalW > 0) {
        return t("waNoFit", { name: item.product.name, wh: item.product.capacityWh });
      }
      return `${item.product.name} (${item.product.capacityWh} ${langMeta().wh}): ${formatHours(item.hours)}`;
    }),
    "",
    reason === "full" || reason === "short" ? t("waRec", { name: recommended.name }) : t("waRecNone"),
    "",
    t("waClose"),
  ];

  const calcLink = document.querySelector("#calc-wa");
  if (calcLink) {
    const enabled = totalW > 0;
    calcLink.classList.toggle("is-disabled", !enabled);
    calcLink.setAttribute("aria-disabled", enabled ? "false" : "true");
    if (enabled) {
      calcLink.href = waUrl(lines.join("\n"));
      calcLink.target = "_blank";
      calcLink.rel = "noopener noreferrer";
    } else {
      calcLink.removeAttribute("href");
    }
  }
}

function initFaq() {
  document.querySelectorAll(".acc").forEach((item) => {
    const button = item.querySelector("button");
    const panel = item.querySelector(".acc-panel");
    if (!button || !panel) return;

    const setOpen = (open) => {
      item.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
      panel.setAttribute("aria-hidden", open ? "false" : "true");
    };

    setOpen(item.classList.contains("is-open"));
    button.addEventListener("click", () => setOpen(!item.classList.contains("is-open")));
  });
}

function initNav() {
  const wrap = document.querySelector(".nav-wrap");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#menu");

  const onScroll = () => wrap?.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    menu?.classList.toggle("is-open", open);
    toggle?.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  };

  toggle?.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });
}

function initReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!nodes.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    nodes.forEach((node) => node.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  nodes.forEach((node) => observer.observe(node));
}

function initIntro() {
  const overlay = document.querySelector("#dw-intro");
  const skip = document.querySelector("#dw-intro-skip");
  const pauseBtn = document.querySelector("#dw-intro-pause");
  const nextBtn = document.querySelector("#dw-intro-next");
  const bar = document.querySelector("#dw-intro-bar");
  const caption = document.querySelector("#dw-intro-caption");
  const sub = document.querySelector("#dw-intro-sub");
  const calcBtn = document.querySelector("#dw-intro-calc");
  if (!overlay || !skip) return;

  const KEY = "dw_intro_seen";
  const SCENE_MS = 4750;
  const FADE_AT = 28500;
  const FADE_MS = 450;
  const SCENES = ["present", "office", "kitchen", "living", "bedroom", "close"];
  const SCENE_CLASSES = SCENES.map((name) => `is-${name}`);
  let timers = [];
  let playing = false;
  let paused = false;
  let elapsed = 0;
  let runStarted = 0;
  let currentScene = "present";

  const seen = () => {
    try {
      return localStorage.getItem(KEY) === "1";
    } catch (e) {
      return false;
    }
  };

  const markSeen = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch (e) {}
  };

  const clearTimers = () => {
    timers.forEach((id) => window.clearTimeout(id));
    timers = [];
  };

  const setCopy = (title, line) => {
    if (caption) caption.textContent = title;
    if (sub) sub.textContent = line;
  };

  const sceneCopy = (name) => {
    const map = {
      present: ["introPresent", "introPresentSub"],
      office: ["introOffice", "introOfficeSub"],
      kitchen: ["introKitchen", "introKitchenSub"],
      living: ["introLiving", "introLivingSub"],
      bedroom: ["introBedroom", "introBedroomSub"],
      close: ["introClose", "introCloseSub"],
    };
    return map[name] || map.present;
  };

  const setScene = (name) => {
    currentScene = name;
    overlay.classList.remove(...SCENE_CLASSES);
    overlay.classList.add(`is-${name}`);
    const [title, line] = sceneCopy(name);
    setCopy(t(title), t(line));
    if (calcBtn) {
      calcBtn.hidden = name !== "close";
      calcBtn.textContent = t("introCalc");
    }
  };

  const syncCopy = () => {
    if (skip) skip.textContent = t("introSkip");
    if (pauseBtn) pauseBtn.textContent = paused ? t("introResume") : t("introPause");
    if (nextBtn) nextBtn.textContent = t("introNext");
    if (calcBtn) calcBtn.textContent = t("introCalc");
    if (playing) {
      const [title, line] = sceneCopy(currentScene);
      setCopy(t(title), t(line));
    }
  };

  introApi = { syncCopy };

  const currentElapsed = () => (paused ? elapsed : elapsed + (Date.now() - runStarted));

  const syncBar = (ms) => {
    if (!bar) return;
    bar.style.animation = "none";
    bar.offsetHeight;
    bar.style.animation = "";
    bar.style.animationDelay = `-${Math.max(0, ms)}ms`;
  };

  const scheduleFrom = (ms) => {
    clearTimers();
    SCENES.forEach((name, index) => {
      const start = index * SCENE_MS;
      if (ms < start) timers.push(window.setTimeout(() => setScene(name), start - ms));
    });
    if (ms < FADE_AT) timers.push(window.setTimeout(closeIntro, FADE_AT - ms));
    const index = Math.min(SCENES.length - 1, Math.floor(ms / SCENE_MS));
    setScene(SCENES[index]);
    syncBar(ms);
  };

  const setPaused = (next) => {
    if (!playing) return;
    if (next === paused) return;
    if (next) {
      elapsed = currentElapsed();
      paused = true;
      clearTimers();
      overlay.classList.add("is-paused");
      if (pauseBtn) pauseBtn.textContent = t("introResume");
      return;
    }
    paused = false;
    runStarted = Date.now();
    overlay.classList.remove("is-paused");
    if (pauseBtn) pauseBtn.textContent = t("introPause");
    scheduleFrom(elapsed);
  };

  const closeIntro = () => {
    if (!playing && overlay.hidden) return;
    playing = false;
    paused = false;
    elapsed = 0;
    clearTimers();
    overlay.classList.add("is-leaving");
    overlay.classList.remove("is-playing", "is-paused");
    if (pauseBtn) pauseBtn.textContent = t("introPause");
    if (bar) bar.style.animationDelay = "";
    markSeen();
    document.documentElement.classList.remove("dw-intro-boot");
    document.body.classList.remove("dw-intro-open");
    window.setTimeout(() => {
      overlay.hidden = true;
      overlay.classList.remove("is-open", "is-leaving", ...SCENE_CLASSES);
      setCopy("", "");
      if (calcBtn) calcBtn.hidden = true;
      if (bar) bar.style.width = "";
    }, FADE_MS);
  };

  const closeIntroToCalc = () => {
    closeIntro();
    window.setTimeout(() => {
      document.querySelector("#calculadora")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, FADE_MS);
  };

  const playIntro = () => {
    clearTimers();
    playing = true;
    paused = false;
    elapsed = 0;
    runStarted = Date.now();
    overlay.hidden = false;
    overlay.classList.add("is-open", "is-playing");
    overlay.classList.remove("is-leaving", "is-paused", ...SCENE_CLASSES);
    if (pauseBtn) pauseBtn.textContent = t("introPause");
    if (skip) skip.textContent = t("introSkip");
    if (nextBtn) nextBtn.textContent = t("introNext");
    if (calcBtn) {
      calcBtn.hidden = true;
      calcBtn.textContent = t("introCalc");
    }
    document.body.classList.add("dw-intro-open");
    document.documentElement.classList.add("dw-intro-boot");
    scheduleFrom(0);
    skip.focus();
  };

  const goNext = () => {
    if (!playing) return;
    const index = SCENES.indexOf(currentScene);
    if (index >= SCENES.length - 1) {
      closeIntro();
      return;
    }
    elapsed = (index + 1) * SCENE_MS;
    if (paused) {
      setScene(SCENES[index + 1]);
      if (bar) {
        bar.style.width = `${(elapsed / FADE_AT) * 100}%`;
        bar.style.animation = "none";
      }
      return;
    }
    runStarted = Date.now();
    scheduleFrom(elapsed);
  };

  skip.addEventListener("click", closeIntro);
  calcBtn?.addEventListener("click", closeIntroToCalc);
  pauseBtn?.addEventListener("click", () => setPaused(!paused));
  nextBtn?.addEventListener("click", goNext);
  document.querySelector("#intro-replay")?.addEventListener("click", playIntro);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && playing) closeIntro();
  });

  if (!seen()) playIntro();
  else {
    overlay.hidden = true;
    document.documentElement.classList.remove("dw-intro-boot");
  }
}

initLang();
bindWhatsappLinks();
renderProducts();
renderCompareTable();
renderCalculator();
refreshLocalizedUi();
initFaq();
initNav();
initReveal();
initIntro();
