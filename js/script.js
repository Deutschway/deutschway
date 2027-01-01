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
    liveTotal: "W en total",
    liveEmpty: "Ningún equipo encendido",
    hoursTitle: "¿Por cuántas horas?",
    hourShort: "h",
    wattUnit: "W",
    resultEmpty: "Enciende al menos un equipo para ver tu recomendación",
    resultKicker: "Te recomendamos",
    calcWa: "Cotizar este equipo por WhatsApp",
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
    noscript: "Para ver el catálogo y la calculadora, activa JavaScript en el navegador.",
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
    liveTotal: "Вт всего",
    liveEmpty: "Ни один прибор не включён",
    hoursTitle: "На сколько часов?",
    hourShort: "ч",
    wattUnit: "Вт",
    resultEmpty: "Включите хотя бы один прибор, чтобы увидеть рекомендацию",
    resultKicker: "Мы рекомендуем",
    calcWa: "Запросить цену этого комплекта в WhatsApp",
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
    noscript: "Чтобы увидеть каталог и калькулятор, включите JavaScript в браузере.",
  },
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

function localeCode() {
  return currentLang === "ru" ? "ru-RU" : "es-VE";
}

function wattLabel(value) {
  return `${value} ${t("wattUnit")}`;
}

function localizeCatalogText(value) {
  return String(value)
    .replaceAll("No recomendada", t("notRecommended"))
    .replaceAll(" h", ` ${t("hourShort")}`)
    .replaceAll(" W", ` ${t("wattUnit")}`);
}

function detectLang() {
  try {
    const saved = localStorage.getItem("dw_lang");
    if (saved === "es" || saved === "ru") return saved;
  } catch (e) {}
  const list = [...(navigator.languages || []), navigator.language].filter(Boolean);
  if (list.some((item) => String(item).toLowerCase().startsWith("ru"))) return "ru";
  return "es";
}

function applyI18n(lang) {
  currentLang = lang === "ru" ? "ru" : "es";
  document.documentElement.lang = currentLang;
  document.title = t("docTitle");
  document.querySelector('meta[name="description"]')?.setAttribute("content", t("metaDesc"));
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", t("ogTitle"));
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", t("ogDesc"));
  document.querySelector('meta[property="og:locale"]')?.setAttribute("content", currentLang === "ru" ? "ru_RU" : "es_VE");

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
    button.setAttribute("aria-pressed", button.dataset.lang === currentLang ? "true" : "false");
  });
  introApi?.syncCopy();
}

function refreshLocalizedUi() {
  bindWhatsappLinks();
  renderProducts();
  renderCompareTable();
  document.querySelectorAll("#hours [data-hours]").forEach((button) => {
    button.textContent = `${button.dataset.hours}${t("hourShort")}`;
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
  const next = lang === "ru" ? "ru" : "es";
  try {
    localStorage.setItem("dw_lang", next);
  } catch (e) {}
  applyI18n(next);
  refreshLocalizedUi();
}

function initLang() {
  applyI18n(detectLang());
  document.querySelector(".lang-switch")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (!button) return;
    setLang(button.dataset.lang);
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
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(".", ",");
  return `${text} ${t("hourShort")}`;
}

function formatDuration(hours) {
  if (!Number.isFinite(hours)) return t("durationUnknown");
  if (hours >= 99) return t("durationLong");
  const rounded = Math.round(hours * 10) / 10;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(".", ",");
  return t(rounded === 1 ? "durationOne" : "durationMany", { n: text });
}

function formatWh(value) {
  const unit = currentLang === "ru" ? "Вт·ч" : "Wh";
  return `${new Intl.NumberFormat(localeCode()).format(value)} ${unit}`;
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

    const media = document.createElement("div");
    media.className = "product-media";

    const tag = document.createElement("span");
    tag.className = product.tone === "accent" ? "tag tag-accent" : "tag";
    tag.textContent = t(copy.tag) || product.tag;

    const image = document.createElement("img");
    image.src = product.image;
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
    const name = document.createElement("span");
    name.textContent = deviceName(item);
    const watts = document.createElement("span");
    watts.textContent = applianceLabelWatts(item, on);
    button.append(name, watts);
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

  setRoom(selectedRoom);
  updateCalculator();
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
        const name = document.createElement("span");
        name.textContent = item.name;
        const watts = document.createElement("span");
        watts.textContent = wattLabel(item.watts);
        row.append(name, watts);
        liveList.append(row);
      });
    }
  }

  renderRoomDevices();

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
      return `${item.product.name} (${item.product.capacityWh} ${currentLang === "ru" ? "Вт·ч" : "Wh"}): ${formatHours(item.hours)}`;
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
  };

  const syncCopy = () => {
    if (skip) skip.textContent = t("introSkip");
    if (pauseBtn) pauseBtn.textContent = paused ? t("introResume") : t("introPause");
    if (nextBtn) nextBtn.textContent = t("introNext");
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
      if (bar) bar.style.width = "";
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
