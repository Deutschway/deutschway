/* =========================================================
   Deutschway — configuración editable
   Cambia aquí el WhatsApp, los precios, los 5 productos
   y los consumos de la calculadora. El resto de la página
   se actualiza solo.
   ========================================================= */

// 1) Número de WhatsApp: código de país + número, sin + ni espacios.
//    Ejemplo Venezuela: 584121234567
const WHATSAPP_NUMBER = "58XXXXXXXXXX";

const DEFAULT_MESSAGE =
  "Hola Deutschway, quiero cotizar una estación de energía de respaldo. ¿Me ayudan a elegir el modelo según mi consumo?";

/** 0.85 = margen para no vaciar la batería y cubrir la pérdida del inversor. */
const EFFICIENCY = 0.85;

const HOURS = [4, 6, 8, 10];
const DEFAULT_HOURS = 8;

const PRODUCTS = [
  {
    id: "river-3-plus",
    name: "RIVER 3 Plus",
    tag: "Esencial",
    tone: "neutral",
    capacityWh: 286,
    outputW: 600,
    priceUsd: null, // EDITA: pon el precio en USD, por ejemplo 349. null muestra "Consultar".
    image: "assets/img/river-3-plus.svg",
    imageAlt: "Estación EcoFlow RIVER 3 Plus",
    purpose: "Internet, luces, laptop, teléfonos",
    solarIdeal: "160 W",
    solarMax: "220 W",
    solarCharge: "2,5 h",
    fridge150Ok: false,
    runtimeRef: {
      light: "6 h",
      fan: "2,5 h",
      fridge: "No recomendada",
    },
  },
  {
    id: "river-3-max",
    name: "RIVER 3 Max",
    tag: "Uso diario",
    tone: "neutral",
    capacityWh: 572,
    outputW: 600,
    priceUsd: null, // EDITA: pon el precio en USD, por ejemplo 499. null muestra "Consultar".
    image: "assets/img/river-3-max.svg",
    imageAlt: "Estación EcoFlow RIVER 3 Max",
    purpose: "Lo anterior más ventilador o TV",
    solarIdeal: "220 W",
    solarMax: "220 W",
    solarCharge: "3,5 h",
    fridge150Ok: false,
    runtimeRef: {
      light: "12 h",
      fan: "5 h",
      fridge: "No recomendada",
    },
  },
  {
    id: "delta-3-classic",
    name: "DELTA 3 Classic",
    tag: "Nevera",
    tone: "accent",
    capacityWh: 1024,
    outputW: 1800,
    priceUsd: null, // EDITA: pon el precio en USD, por ejemplo 899. null muestra "Consultar".
    image: "assets/img/delta-3-classic.svg",
    imageAlt: "Estación EcoFlow DELTA 3 Classic",
    purpose: "Nevera eficiente, internet y luces",
    solarIdeal: "400 W",
    solarMax: "500 W",
    solarCharge: "3,5 h",
    fridge150Ok: true,
    runtimeRef: {
      light: "22 h",
      fan: "9,5 h",
      fridge: "6 h",
    },
  },
  {
    id: "delta-3-max",
    name: "DELTA 3 Max",
    tag: "Casa completa",
    tone: "neutral",
    capacityWh: 2048,
    outputW: 2400,
    priceUsd: null, // EDITA: pon el precio en USD, por ejemplo 1499. null muestra "Consultar".
    image: "assets/img/delta-3-max.svg",
    imageAlt: "Estación EcoFlow DELTA 3 Max",
    purpose: "Nevera, ventilador, TV y luces",
    solarIdeal: "400 a 500 W",
    solarMax: "500 W",
    solarCharge: "6,5 h",
    fridge150Ok: true,
    runtimeRef: {
      light: "43 h",
      fan: "19 h",
      fridge: "11,5 h",
    },
  },
  {
    id: "delta-pro-3",
    name: "DELTA Pro 3",
    tag: "Máximo respaldo",
    tone: "neutral",
    capacityWh: 4096,
    outputW: 4000,
    priceUsd: null, // EDITA: pon el precio en USD, por ejemplo 2999. null muestra "Consultar".
    image: "assets/img/delta-pro-3.svg",
    imageAlt: "Estación EcoFlow DELTA Pro 3",
    purpose: "Casa o negocio pequeño",
    solarIdeal: "800 W o más",
    solarMax: "2600 W",
    solarCharge: "7 h",
    fridge150Ok: true,
    runtimeRef: {
      light: "87 h",
      fan: "38 h",
      fridge: "23 h",
    },
  },
];

const APPLIANCES = [
  { id: "router", name: "Router + módem", watts: 15 },
  { id: "luces", name: "3 Bombillos LED", watts: 27 },
  { id: "ventilador", name: "Ventilador", watts: 60 },
  { id: "tv", name: "TV 50\"", watts: 90 },
  { id: "laptop", name: "Laptop", watts: 50 },
  { id: "pc", name: "PC de escritorio", watts: 150 },
  {
    id: "nevera",
    name: "Nevera eficiente",
    watts: 80,
    wattsOptions: [80, 150],
    hint: "elige 80 W o 150 W",
  },
  { id: "cpap", name: "CPAP", watts: 40 },
];

const PRESETS = [
  { id: "basico", label: "Internet y luces", devices: ["router", "luces"] },
  { id: "trabajo", label: "Trabajo", devices: ["router", "luces", "laptop"] },
  { id: "nevera", label: "Nevera prendida", devices: ["router", "luces", "nevera"] },
];

const FRIDGE_NOTE =
  "La nevera eficiente se calcula a 80 W o 150 W de promedio, según lo que elijas. El compresor pide un pico al arrancar: las RIVER no se recomiendan para nevera de 150 W. Si tienes la etiqueta, mándanos una foto.";
