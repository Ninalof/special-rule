let saldo = 500;
let inventario = new Array();

function actSaldo() {
  document.getElementById("saldo").textContent = saldo.toFixed(2);
}
function recargar() {
  saldo += 500;
  actSaldo();
}

function setMsg(id, txt, cls = "") {
  const el = document.getElementById(id);
  el.textContent = txt;
  el.className = "msg " + cls;
}

// ==========================================
// 1. CAJAS DE CS2 Y RULETA DE SKINS
// ==========================================
const cajas = new Array(
  {
    nombre: "Caja Kilowatt",
    precio: 25,
    items: new Array(
      { nombre: "Glock-18 | Off World", icon: "🔫", precio: 6, rareza: "r-blue", peso: 45 },
      { nombre: "MP9 | Featherweight", icon: "🔫", precio: 10, rareza: "r-blue", peso: 30 },
      { nombre: "M4A1-S | Black Lotus", icon: "🎯", precio: 32, rareza: "r-purple", peso: 15 },
      { nombre: "AWP | Chrome Cannon", icon: "🔭", precio: 85, rareza: "r-pink", peso: 7 },
      { nombre: "AK-47 | Inheritance", icon: "🔥", precio: 190, rareza: "r-red", peso: 2 },
      { nombre: "★ Kukri Knife | Fade", icon: "🗡️", precio: 650, rareza: "r-gold", peso: 1 }
    )
  },
  {
    nombre: "Caja Gamma ★",
    precio: 60,
    items: new Array(
      { nombre: "P250 | Iron Clad", icon: "🔫", precio: 15, rareza: "r-blue", peso: 45 },
      { nombre: "AUG | Aristocrat", icon: "🎯", precio: 28, rareza: "r-purple", peso: 28 },
      { nombre: "M4A4 | Desolate Space", icon: "🚀", precio: 75, rareza: "r-pink", peso: 16 },
      { nombre: "Glock-18 | Wasteland", icon: "☣️", precio: 160, rareza: "r-red", peso: 8 },
      { nombre: "★ Karambit | Gamma Doppler", icon: "🔪", precio: 1450, rareza: "r-gold", peso: 3 }
    )
  },
  {
    nombre: "Caja Dragon Lore",
    precio: 150,
    items: new Array(
      { nombre: "Desert Eagle | Blaze", icon: "🔥", precio: 75, rareza: "r-purple", peso: 45 },
      { nombre: "AK-47 | Fire Serpent", icon: "🐍", precio: 210, rareza: "r-pink", peso: 30 },
      { nombre: "M4A4 | Howl", icon: "🐺", precio: 520, rareza: "r-red", peso: 18 },
      { nombre: "AWP | Dragon Lore", icon: "🐉", precio: 2800, rareza: "r-red", peso: 5 },
      { nombre: "★ Butterfly | Emerald", icon: "🦋", precio: 3500, rareza: "r-gold", peso: 2 }
    )
  }
);

let cajaActual = 0;
let girandoCaja = false;

function elegirCaja(idx) {
  if (girandoCaja) return;
  cajaActual = idx;
  document.querySelectorAll(".case-btn").forEach((b, i) => {
    b.classList.toggle("active", i === idx);
  });
  const c = cajas.at(idx);
  document.getElementById("btn-open-case").textContent = "ABRIR CAJA (" + c.precio + "€)";
  pintarTiraInicial();
}

function sortearSkin(caja) {
  const totalPeso = caja.items.reduce((acc, it) => acc + it.peso, 0);
  let r = Math.random() * totalPeso;
  for (let i = 0; i < caja.items.length; i++) {
    if (r < caja.items.at(i).peso) return caja.items.at(i);
    r -= caja.items.at(i).peso;
  }
  return caja.items.at(0);
}

function pintarTiraInicial() {
  const track = document.getElementById("roller-track");
  track.style.transition = "none";
  track.style.transform = "translateX(0px)";
  track.innerHTML = "";
  const caja = cajas.at(cajaActual);
  for (let i = 0; i < 12; i++) {
    const it = caja.items.at(i % caja.items.length);
    track.appendChild(crearTarjetaSkinHTML(it));
  }
}

function crearTarjetaSkinHTML(it) {
  const div = document.createElement("div");
  div.className = "skin-item " + it.rareza;
  div.innerHTML = "<div class='skin-icon'>" + it.icon + "</div><div class='skin-name'>" + it.nombre + "</div><div class='skin-price'>" + it.precio + "€</div>";
  return div;
}

pintarTiraInicial();

function abrirCaja() {
  if (girandoCaja) return;
  const caja = cajas.at(cajaActual);
  if (saldo < caja.precio) {
    alert("Saldo insuficiente para abrir esta caja.");
    return;
  }

  saldo -= caja.precio;
  actSaldo();
  girandoCaja = true;
  document.getElementById("btn-open-case").disabled = true;
  setMsg("msg-case", "Abriendo " + caja.nombre + "...");

  const track = document.getElementById("roller-track");
  track.style.transition = "none";
  track.style.transform = "translateX(0px)";
  track.innerHTML = "";

  const premio = sortearSkin(caja);
  const indiceGanador = 32;

  for (let i = 0; i < 40; i++) {
    const item = (i === indiceGanador) ? premio : sortearSkin(caja);
    track.appendChild(crearTarjetaSkinHTML(item));
  }

  const anchoTarjeta = 128;
  const ventanaAncho = document.querySelector(".roller-window").offsetWidth;
  const offsetAleatorio = Math.floor(Math.random() * 50) - 25;
  const destino = (indiceGanador * anchoTarjeta) - (ventanaAncho / 2) + 60 + offsetAleatorio;

  setTimeout(() => {
    track.style.transition = "transform 3.2s cubic-bezier(0.12, 0.85, 0.22, 1)";
    track.style.transform = "translateX(-" + destino + "px)";
  }, 40);

  setTimeout(() => {
    girandoCaja = false;
    document.getElementById("btn-open-case").disabled = false;
    inventario.push({ ...premio, uid: Date.now() + Math.random() });
    renderInventario();
    setMsg("msg-case", "🎉 ¡Te tocó: " + premio.nombre + " (" + premio.precio + "€)!", "win");
  }, 3350);
}
// ==========================================
// 2. SKIN UPGRADER
// ==========================================
let upgMult = 1.5;
let upgChance = 62;
let upgActivo = false;

function setMult(mult, chance, btn) {
  if (upgActivo) return;
  upgMult = mult;
  upgChance = chance;
  document.querySelectorAll(".m-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("upg-zone").style.width = chance + "%";
  document.getElementById("upg-chance-txt").textContent = "Probabilidad de éxito: " + chance + "%";
}

function jugarUpgrade() {
  if (upgActivo) return;
  const bet = parseFloat(document.getElementById("upg-bet").value);
  if (isNaN(bet) || bet <= 0 || bet > saldo) {
    alert("Apuesta no válida o saldo insuficiente.");
    return;
  }

  saldo -= bet;
  actSaldo();
  upgActivo = true;
  document.getElementById("btn-upg").disabled = true;

  const resultado = Math.random() * 100;
  const cursor = document.getElementById("upg-cursor");
  cursor.style.transition = "none";
  cursor.style.left = "0%";

  setTimeout(() => {
    cursor.style.transition = "left 1.4s cubic-bezier(0.15, 0.85, 0.3, 1)";
    cursor.style.left = resultado.toFixed(1) + "%";
  }, 30);

  setTimeout(() => {
    upgActivo = false;
    document.getElementById("btn-upg").disabled = false;
    if (resultado <= upgChance) {
      const ganancia = +(bet * upgMult).toFixed(2);
      saldo += ganancia;
      actSaldo();
      setMsg("msg-upg", "⚡ ¡UPGRADE EXITOSO! +" + ganancia + "€", "win");
    } else {
      setMsg("msg-upg", "💥 Falló el upgrade (" + resultado.toFixed(1) + "%)", "lose");
    }
  }, 1500);
}

// ==========================================
// 3. DESACTIVAR BOMBA C4
// ==========================================
let c4Activo = false;
let c4Apuesta = 0;
let c4Bomba = 0;
let c4Cortados = 0;

function iniciarC4() {
  const bet = parseFloat(document.getElementById("c4-bet").value);
  if (isNaN(bet) || bet <= 0 || bet > saldo) {
    alert("Apuesta no válida o saldo insuficiente.");
    return;
  }

  saldo -= bet;
  actSaldo();
  c4Apuesta = bet;
  c4Activo = true;
  c4Cortados = 0;
  c4Bomba = Math.floor(Math.random() * 4);

  document.getElementById("c4-display").textContent = "ARMED 1.0x";
  document.getElementById("c4-display").style.color = "#ef4444";
  document.getElementById("btn-c4-start").disabled = true;
  document.getElementById("btn-c4-cash").disabled = true;
  document.querySelectorAll(".wire").forEach(w => w.disabled = false);
  setMsg("msg-c4", "Corta un cable (1 de los 4 detona el C4)");
}

function cortarCable(idx) {
  if (!c4Activo) return;
  const botones = document.querySelectorAll(".wire");
  botones.item(idx).disabled = true;

  if (idx === c4Bomba) {
    c4Activo = false;
    botones.forEach(w => w.disabled = true);
    document.getElementById("c4-display").textContent = "💥 BOOM 💥";
    document.getElementById("btn-c4-start").disabled = false;
    document.getElementById("btn-c4-cash").disabled = true;
    setMsg("msg-c4", "💥 ¡Detonó el C4! Perdiste la apuesta", "lose");
  } else {
    c4Cortados++;
    const mult = +(1 + c4Cortados * 0.4).toFixed(2);
    const premio = (c4Apuesta * mult).toFixed(2);
    document.getElementById("c4-display").textContent = "SAFE " + mult + "x";
    document.getElementById("c4-display").style.color = "#10b981";
    document.getElementById("btn-c4-cash").disabled = false;
    document.getElementById("btn-c4-cash").textContent = "COBRAR (" + premio + "€)";
    setMsg("msg-c4", "Cable cortado (" + mult + "x). ¿Sigues o cobras?");
  }
}

function cobrarC4() {
  if (!c4Activo || c4Cortados === 0) return;
  c4Activo = false;
  const mult = +(1 + c4Cortados * 0.4).toFixed(2);
  const premio = +(c4Apuesta * mult).toFixed(2);
  saldo += premio;
  actSaldo();

  document.querySelectorAll(".wire").forEach(w => w.disabled = true);
  document.getElementById("c4-display").textContent = "DEFUSED";
  document.getElementById("btn-c4-start").disabled = false;
  document.getElementById("btn-c4-cash").disabled = true;
  document.getElementById("btn-c4-cash").textContent = "COBRAR";
  setMsg("msg-c4", "🛡️ ¡C4 Desactivado! Ganaste +" + premio + "€", "win");
}

// ==========================================
// 4. INVENTARIO DE SKINS
// ==========================================
function renderInventario() {
  const grid = document.getElementById("inv-grid");
  document.getElementById("inv-count").textContent = inventario.length;

  if (inventario.length === 0) {
    grid.innerHTML = "<div class='inv-empty'>Aún no tienes skins. ¡Abre una caja para empezar!</div>";
    return;
  }

  grid.innerHTML = "";
  inventario.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "inv-card " + item.rareza;
    card.innerHTML = "<div style='font-size:2rem;'>" + item.icon + "</div>" +
                     "<strong style='font-size:0.8rem;'>" + item.nombre + "</strong>" +
                     "<button class='btn-sell-one' onclick='venderUna(" + index + ")'>Vender " + item.precio + "€</button>";
    grid.appendChild(card);
  });
}

function venderUna(idx) {
  const item = inventario.at(idx);
  saldo += item.precio;
  inventario.splice(idx, 1);
  actSaldo();
  renderInventario();
}

function venderTodo() {
  if (inventario.length === 0) return;
  const total = inventario.reduce((sum, it) => sum + it.precio, 0);
  saldo += total;
  inventario = new Array();
  actSaldo();
  renderInventario();
}
