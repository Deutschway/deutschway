/* =========================================================
   EDITA AQUÍ — Deutschway
   1. WHATSAPP_NUMBER: código de país + número, sin + ni espacios.
      Ejemplo Venezuela: 584121234567
   2. PRODUCTS: precios (priceUsd), capacidad (capacityWh),
      potencia continua (outputW), pico (surgeW) y fotos (image).
   3. APPLIANCES: watts de cada equipo de la calculadora.
   La fórmula de horas es: (capacidadWh * 0.85) / consumoW
   ========================================================= */

const WHATSAPP_NUMBER = "58XXXXXXXXXX";

const DEFAULT_MESSAGE =
  "Hola Deutschway, se fue la luz y quiero cotizar una estación de energía portátil. ¿Me ayudan a elegir?";

/** 0.85 = margen para no vaciar la batería y cubrir la pérdida del inversor. */
const EFFICIENCY = 0.85;

const HOURS = [4, 6, 8, 10];
const DEFAULT_HOURS = 8;

const PRODUCTS = [
  {
    id: "ff-300",
    name: "Flashfish 300W",
    tag: "Compacto",
    tone: "neutral", // "neutral" o "accent"
    capacityWh: 230, // Wh de la batería. Confirma la ficha de tu lote.
    outputW: 300, // potencia continua
    surgeW: 600, // pico corto, no es potencia continua
    priceUsd: 249, // precio de referencia en USD
    image: "assets/flashfish-300.svg", // cámbialo por "fotos/300.jpg" cuando la tengas
    imageAlt: "Estación de energía portátil Flashfish 300W",
    details: "110–120 V · 60 Hz · Onda pura",
    uses: ["Router y luces", "Laptop y celular", "Ventilador", "CPAP"],
  },
  {
    id: "ff-600",
    name: "Flashfish 600W",
    tag: "Más potencia",
    tone: "accent",
    capacityWh: 540,
    outputW: 600,
    surgeW: 1200,
    priceUsd: 429,
    image: "assets/flashfish-600.svg",
    imageAlt: "Estación de energía portátil Flashfish 600W",
    details: "110–120 V · 60 Hz · Onda pura",
    uses: ["Nevera pequeña", "Varios equipos a la vez", "Trabajo desde casa", "Apagones más largos"],
  },
  // Copia este bloque para sumar otro modelo:
  // {
  //   id: "ff-1000",
  //   name: "Flashfish 1000W",
  //   tag: "Uso intenso",
  //   tone: "accent",
  //   capacityWh: 1000,
  //   outputW: 1000,
  //   surgeW: 2000,
  //   priceUsd: 799,
  //   image: "assets/flashfish-600.svg",
  //   imageAlt: "Estación de energía portátil Flashfish 1000W",
  //   details: "110–120 V · 60 Hz · Onda pura",
  //   uses: ["Varias habitaciones", "Herramientas chicas", "Apagones largos"],
  // },
];

const APPLIANCES = [
  { id: "router", name: "Router + módem", watts: 15 },
  { id: "luces", name: "3 Bombillos LED", watts: 27 },
  { id: "ventilador", name: "Ventilador", watts: 60 },
  { id: "tv", name: "TV 50\"", watts: 90 },
  { id: "laptop", name: "Laptop", watts: 50 },
  { id: "pc", name: "PC de escritorio", watts: 150 },
  { id: "nevera", name: "Nevera", watts: 80, hint: "promedio" },
  { id: "cpap", name: "CPAP", watts: 40 },
];

const PRESETS = [
  { id: "basico", label: "Casa básica", devices: ["router", "luces", "ventilador"] },
  { id: "trabajo", label: "Trabajo", devices: ["router", "luces", "laptop"] },
  { id: "nevera", label: "Nevera prendida", devices: ["router", "luces", "nevera"] },
];

const FRIDGE_NOTE =
  "La nevera la contamos a 80 W de consumo promedio. El compresor pide un pico al arrancar: si es grande, el equipo de más potencia es la opción más segura. Si tienes la etiqueta, mándanos una foto.";

let selectedHours = DEFAULT_HOURS;

function waUrl(message) {
  const text = message || DEFAULT_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function formatPhone(raw) {
  const value = String(raw).trim();
  if (/^58\d{10}$/.test(value)) {
    return `+58 ${value.slice(2, 5)} ${value.slice(5, 8)} ${value.slice(8)}`;
  }
  return value.startsWith("+") ? value : `+${value}`;
}

function formatUsd(amount) {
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
  if (hours >= 99) return "99+ h";
  const rounded = Math.round(hours * 10) / 10;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  return `${text} h`;
}

function runtimeHours(product, watts) {
  if (watts <= 0) return Infinity;
  return (product.capacityWh * EFFICIENCY) / watts;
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
    const message = link.getAttribute("data-wa-message") || DEFAULT_MESSAGE;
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
    const card = document.createElement("article");
    card.className = "product-card";

    const media = document.createElement("div");
    media.className = "product-media";

    const tag = document.createElement("span");
    tag.className = product.tone === "accent" ? "tag tag-accent" : "tag";
    tag.textContent = product.tag;

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.imageAlt || product.name;
    image.width = 800;
    image.height = 560;

    media.append(tag, image);

    const body = document.createElement("div");
    body.className = "product-body";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const stats = document.createElement("dl");
    stats.className = "stats";
    [
      ["Capacidad", `${product.capacityWh} Wh`],
      ["Continuo", `${product.outputW} W`],
      ["Pico", `${product.surgeW} W`],
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      item.append(dt, dd);
      stats.append(item);
    });

    const details = document.createElement("p");
    details.className = "product-details";
    details.textContent = product.details;

    const uses = document.createElement("ul");
    uses.className = "uses";
    product.uses.forEach((use) => {
      const li = document.createElement("li");
      li.textContent = use;
      uses.append(li);
    });

    const foot = document.createElement("div");
    foot.className = "product-foot";

    const price = document.createElement("p");
    price.className = "price";
    price.innerHTML = `${formatUsd(product.priceUsd)} <small>USD</small>`;

    const note = document.createElement("p");
    note.className = "price-note";
    note.textContent = "Precio de referencia, sin envío.";

    const link = document.createElement("a");
    link.className = "btn btn-wa";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.href = waUrl(
      `Hola Deutschway, quiero cotizar el ${product.name} (${product.capacityWh} Wh, ${product.outputW} W). ¿Me confirman precio, disponibilidad y envío?`
    );
    link.append(waIcon(), document.createTextNode("Cotizar por WhatsApp"));

    foot.append(price, note, link);
    body.append(title, stats, details, uses, foot);
    card.append(media, body);
    grid.append(card);
  });
}

function selectedAppliances() {
  return [...document.querySelectorAll("#devices input:checked")].map((input) =>
    APPLIANCES.find((item) => item.id === input.value)
  ).filter(Boolean);
}

function renderCalculator() {
  const presets = document.querySelector("#presets");
  const devices = document.querySelector("#devices");
  const hours = document.querySelector("#hours");
  if (!presets || !devices || !hours) return;

  PRESETS.forEach((preset) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chip";
    button.dataset.preset = preset.id;
    button.textContent = preset.label;
    presets.append(button);
  });

  APPLIANCES.forEach((item) => {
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
    name.textContent = item.hint ? `${item.name} (${item.hint})` : item.name;

    const watts = document.createElement("span");
    watts.className = "device-w";
    watts.textContent = `${item.watts} W`;

    label.append(input, box, name, watts);
    devices.append(label);
  });

  HOURS.forEach((hour) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `${hour} h`;
    button.setAttribute("aria-pressed", hour === DEFAULT_HOURS ? "true" : "false");
    button.dataset.hours = String(hour);
    hours.append(button);
  });

  presets.addEventListener("click", (event) => {
    const button = event.target.closest("[data-preset]");
    if (!button) return;
    const preset = PRESETS.find((item) => item.id === button.dataset.preset);
    const ids = new Set(preset.devices);
    devices.querySelectorAll("input").forEach((input) => {
      input.checked = ids.has(input.value);
    });
    updateCalculator();
  });

  devices.addEventListener("change", updateCalculator);

  hours.addEventListener("click", (event) => {
    const button = event.target.closest("[data-hours]");
    if (!button) return;
    selectedHours = Number(button.dataset.hours);
    hours.querySelectorAll("button").forEach((item) => {
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });
    updateCalculator();
  });

  updateCalculator();
}

function updateCalculator() {
  const chosen = selectedAppliances();
  const totalW = chosen.reduce((sum, item) => sum + item.watts, 0);
  const maxOut = Math.max(...PRODUCTS.map((product) => product.outputW));
  const minOut = Math.min(...PRODUCTS.map((product) => product.outputW));

  const ranked = PRODUCTS.map((product) => {
    const hours = runtimeHours(product, totalW);
    const fitsPower = totalW > 0 && totalW <= product.outputW;
    const fitsTime = fitsPower && hours + 0.001 >= selectedHours;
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
    const pct = maxOut > 0 ? Math.min(100, (totalW / maxOut) * 100) : 0;
    bar.style.width = `${pct}%`;
    bar.dataset.level = totalW > maxOut ? "over" : totalW > minOut ? "mid" : "ok";
  }

  const picked = document.querySelector("#picked-list");
  if (picked) {
    picked.textContent = chosen.length
      ? `Vas a alimentar: ${chosen.map((item) => item.name).join(", ")}.`
      : "Todavía no marcas ningún equipo.";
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
        badge.textContent = "Recomendado";
        name.append(badge);
      }

      const meta = document.createElement("p");
      meta.className = "pick-meta";
      meta.textContent = `${item.product.capacityWh} Wh · hasta ${item.product.outputW} W · ${formatUsd(item.product.priceUsd)}`;

      const hours = document.createElement("p");
      hours.className = "pick-hours";
      hours.textContent = item.fitsPower || totalW === 0 ? formatHours(item.hours) : "No entra";

      const note = document.createElement("p");
      note.className = "pick-note";
      if (totalW === 0) note.textContent = "Marca tus equipos para ver las horas.";
      else if (!item.fitsPower) note.textContent = `Pide ${totalW} W y este da ${item.product.outputW} W continuos.`;
      else if (item.fitsTime) note.textContent = `Te cubre las ${selectedHours} h.`;
      else note.textContent = `Se queda corto para ${selectedHours} h.`;

      card.append(name, hours, meta, note);
      picks.append(card);
    });
  }

  const verdict = document.querySelector("#verdict");
  if (verdict) {
    verdict.className = "verdict";
    if (reason === "empty") {
      verdict.textContent = "Marca lo que quieres mantener prendido y te decimos qué equipo te alcanza.";
    } else if (reason === "full") {
      verdict.classList.add("is-ok");
      const smallerMissed = ranked.some(
        (item) => item.product.capacityWh < recommended.capacityWh && !item.fitsTime
      );
      verdict.textContent = smallerMissed
        ? `Para ${selectedHours} h te recomendamos el ${recommended.name}. El más pequeño no llega con este consumo.`
        : `Para ${selectedHours} h te basta el ${recommended.name}. Es el más pequeño que te cubre.`;
    } else if (reason === "short") {
      verdict.classList.add("is-warn");
      const best = ranked.find((item) => item.product.id === recommended.id);
      verdict.textContent = `Ningún equipo cubre las ${selectedHours} h con este consumo. El que más rinde es el ${recommended.name}: cerca de ${formatHours(best.hours)}.`;
    } else {
      verdict.classList.add("is-bad");
      verdict.textContent = `Este consumo (${totalW} W) supera la potencia continua de los equipos del catálogo. Quita un aparato grande o escríbenos y vemos un modelo mayor.`;
    }
  }

  const fridge = document.querySelector("#fridge-note");
  if (fridge) {
    const show = chosen.some((item) => item.id === "nevera");
    fridge.hidden = !show;
    fridge.textContent = show ? FRIDGE_NOTE : "";
  }

  document.querySelectorAll("#presets .chip").forEach((button) => {
    const preset = PRESETS.find((item) => item.id === button.dataset.preset);
    const ids = chosen.map((item) => item.id).sort().join(",");
    const presetIds = [...preset.devices].sort().join(",");
    button.classList.toggle("is-on", ids === presetIds && ids !== "");
  });

  const lines = [
    "Hola Deutschway, armé este cálculo en la página:",
    "",
    `Quiero cubrir: ${selectedHours} h`,
    `Consumo estimado: ${totalW} W`,
    "",
    chosen.length ? "Equipos:" : "Todavía no marqué equipos.",
    ...chosen.map((item) => `- ${item.name} (${item.watts} W${item.hint ? ", " + item.hint : ""})`),
    "",
    ...ranked.map((item) => {
      if (!item.fitsPower && totalW > 0) {
        return `${item.product.name} (${item.product.capacityWh} Wh): no entra, supera los ${item.product.outputW} W`;
      }
      return `${item.product.name} (${item.product.capacityWh} Wh): ${formatHours(item.hours)}`;
    }),
    "",
    reason === "full" || reason === "short"
      ? `Recomendación de la página: ${recommended.name}`
      : "Recomendación de la página: ninguno cubre esta carga.",
    "",
    "¿Me confirman disponibilidad, precio y envío a mi ciudad?",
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

bindWhatsappLinks();
renderProducts();
renderCalculator();
initFaq();
initNav();
initReveal();
