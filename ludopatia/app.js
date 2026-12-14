let saldo = 1000;
let inv = new Array();
let selCase = 0;
let busy = false;
let audioCtx = null;

function playFx(tipo) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const t = audioCtx.currentTime;

    if (tipo === "tick") {
      osc.frequency.setValueAtTime(750, t);
      gain.gain.setValueAtTime(0.04, t);
      osc.start(t);
      osc.stop(t + 0.03);
    } else if (tipo === "gold") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523, t);
      osc.frequency.setValueAtTime(659, t + 0.1);
      osc.frequency.setValueAtTime(784, t + 0.2);
      osc.frequency.setValueAtTime(1046, t + 0.32);
      gain.gain.setValueAtTime(0.18, t);
      osc.start(t);
      osc.stop(t + 0.55);
    } else if (tipo === "win") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523, t);
      osc.frequency.setValueAtTime(659, t + 0.1);
      osc.frequency.setValueAtTime(880, t + 0.22);
      gain.gain.setValueAtTime(0.14, t);
      osc.start(t);
      osc.stop(t + 0.4);
    } else if (tipo === "lose") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(190, t);
      osc.frequency.linearRampToValueAtTime(90, t + 0.25);
      gain.gain.setValueAtTime(0.08, t);
      osc.start(t);
      osc.stop(t + 0.25);
    }
  } catch (e) {}
}

const catalog = new Array(
  {
    name: "Caja Kilowatt", color: "#3b82f6", price: 15,
    items: new Array(
      { name: "Glock | Off World", type: "pistol", c1: "#3b82f6", c2: "#1e3a8a", val: 4.5, rar: "r-blue", w: 45 },
      { name: "MP9 | Featherweight", type: "pistol", c1: "#60a5fa", c2: "#1d4ed8", val: 8.0, rar: "r-blue", w: 30 },
      { name: "M4A1-S | Black Lotus", type: "rifle", c1: "#a855f7", c2: "#4c1d95", val: 26.0, rar: "r-purple", w: 15 },
      { name: "AWP | Chrome Cannon", type: "awp", c1: "#ec4899", c2: "#831843", val: 72.0, rar: "r-pink", w: 7 },
      { name: "AK-47 | Inheritance", type: "rifle", c1: "#ef4444", c2: "#f8fafc", val: 165.0, rar: "r-red", w: 2 },
      { name: "★ Kukri Knife | Fade", type: "knife", c1: "#f59e0b", c2: "#ec4899", val: 520.0, rar: "r-gold", w: 1 }
    )
  },
  {
    name: "Caja Revolution", color: "#ec4899", price: 25,
    items: new Array(
      { name: "P250 | Re.built", type: "pistol", c1: "#38bdf8", c2: "#0369a1", val: 7.0, rar: "r-blue", w: 45 },
      { name: "UMP-45 | Wild Child", type: "rifle", c1: "#c084fc", c2: "#6b21a8", val: 19.0, rar: "r-purple", w: 28 },
      { name: "AWP | Duality", type: "awp", c1: "#f43f5e", c2: "#fbbf24", val: 55.0, rar: "r-pink", w: 16 },
      { name: "AK-47 | Head Shot", type: "rifle", c1: "#ef4444", c2: "#10b981", val: 140.0, rar: "r-red", w: 8 },
      { name: "★ Sport Gloves | Vice", type: "knife", c1: "#ec4899", c2: "#06b6d4", val: 890.0, rar: "r-gold", w: 3 }
    )
  },
  {
    name: "Caja Gamma ★", color: "#10b981", price: 45,
    items: new Array(
      { name: "Five-SeveN | Scumbria", type: "pistol", c1: "#3b82f6", c2: "#0f172a", val: 12.0, rar: "r-blue", w: 45 },
      { name: "AUG | Aristocrat", type: "rifle", c1: "#8b5cf6", c2: "#312e81", val: 28.0, rar: "r-purple", w: 28 },
      { name: "M4A4 | Desolate Space", type: "rifle", c1: "#ec4899", c2: "#3b0764", val: 68.0, rar: "r-pink", w: 16 },
      { name: "Glock | Wasteland", type: "pistol", c1: "#ef4444", c2: "#78350f", val: 145.0, rar: "r-red", w: 8 },
      { name: "★ Karambit | Doppler", type: "knife", c1: "#10b981", c2: "#064e3b", val: 1150.0, rar: "r-gold", w: 3 }
    )
  },
  {
    name: "Caja Cobblestone", color: "#f59e0b", price: 120,
    items: new Array(
      { name: "USP-S | Royal Blue", type: "pistol", c1: "#2563eb", c2: "#172554", val: 35.0, rar: "r-blue", w: 45 },
      { name: "CZ75 | Chalice", type: "pistol", c1: "#eab308", c2: "#713f12", val: 110.0, rar: "r-purple", w: 30 },
      { name: "M4A1-S | Knight", type: "rifle", c1: "#f59e0b", c2: "#18181b", val: 480.0, rar: "r-pink", w: 18 },
      { name: "AWP | Dragon Lore", type: "awp", c1: "#f59e0b", c2: "#dc2626", val: 2450.0, rar: "r-red", w: 5 },
      { name: "★ Butterfly | Lore", type: "knife", c1: "#fbbf24", c2: "#059669", val: 2900.0, rar: "r-gold", w: 2 }
    )
  }
);

function svgWeapon(type, c1, c2) {
  if (type === "knife") return "<svg class='skin-svg' viewBox='0 0 120 60'><path d='M10,38 L42,32 L46,42 L12,46 Z' fill='#222'/><path d='M44,32 C72,22 98,14 114,16 C102,32 76,42 46,42 Z' fill='" + c1 + "' stroke='" + c2 + "' stroke-width='2'/></svg>";
  if (type === "awp") return "<svg class='skin-svg' viewBox='0 0 120 60'><rect x='5' y='30' width='26' height='12' rx='2' fill='" + c1 + "'/><rect x='28' y='28' width='48' height='8' fill='" + c2 + "'/><rect x='76' y='30' width='38' height='3' fill='#9ca3af'/><rect x='40' y='18' width='26' height='6' rx='2' fill='#111' stroke='" + c1 + "' stroke-width='1.5'/></svg>";
  if (type === "rifle") return "<svg class='skin-svg' viewBox='0 0 120 60'><polygon points='8,32 30,28 30,42 8,45' fill='" + c2 + "'/><rect x='30' y='26' width='46' height='10' rx='2' fill='" + c1 + "'/><rect x='76' y='28' width='34' height='4' fill='#9ca3af'/><path d='M52,36 L60,36 L64,50 L55,50 Z' fill='" + c2 + "'/></svg>";
  return "<svg class='skin-svg' viewBox='0 0 120 60'><rect x='34' y='22' width='48' height='12' rx='2' fill='" + c1 + "'/><polygon points='36,34 48,34 44,50 32,50' fill='" + c2 + "'/></svg>";
}

function svgCrate(col) {
  return "<svg class='crate-svg' viewBox='0 0 100 80'><rect x='10' y='16' width='80' height='54' rx='6' fill='#1f2638' stroke='" + col + "' stroke-width='3'/><rect x='42' y='28' width='16' height='16' rx='3' fill='" + col + "'/></svg>";
}

function actSaldo() { document.getElementById("saldo").textContent = saldo.toFixed(2); }
function recargar() { saldo += 500; playFx("win"); actSaldo(); }
function setMsg(id, txt, cls = "") { const el = document.getElementById(id); el.textContent = txt; el.className = "msg " + cls; }
function verTab(id, btn) {
  document.querySelectorAll(".sec").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
  document.getElementById("sec-" + id).classList.add("active");
  btn.classList.add("active");
}

function addDrop(user, it) {
  const tr = document.getElementById("live-track");
  const d = document.createElement("div");
  d.className = "drop-pill";
  d.innerHTML = svgWeapon(it.type, it.c1, it.c2) + "<b>" + user + "</b><span>" + it.name + "</span>";
  tr.prepend(d);
  if (tr.children.length > 6) tr.lastChild.remove();
}

function cardHTML(it) {
  const d = document.createElement("div");
  d.className = "skin-card " + it.rar;
  d.innerHTML = svgWeapon(it.type, it.c1, it.c2) + "<b style='font-size:0.72rem'>" + it.name + "</b><span style='font-size:0.72rem;color:#10b981;font-weight:800'>" + it.val.toFixed(2) + " €</span>";
  return d;
}

function pick(items) {
  const sum = items.reduce((a, b) => a + b.w, 0);
  let r = Math.random() * sum;
  for (let i = 0; i < items.length; i++) {
    if (r < items.at(i).w) return items.at(i);
    r -= items.at(i).w;
  }
  return items.at(0);
}

function initUI() {
  const grid = document.getElementById("case-catalog");
  const sel = document.getElementById("battle-select");
  grid.innerHTML = ""; sel.innerHTML = "";

  catalog.forEach((c, i) => {
    const d = document.createElement("div");
    d.className = "case-card" + (i === selCase ? " selected" : "");
    d.onclick = () => selectCase(i);
    d.innerHTML = svgCrate(c.color) + "<b>" + c.name + "</b><br><span class='c-price'>" + c.price.toFixed(2) + " €</span>";
    grid.appendChild(d);

    const o = document.createElement("option");
    o.value = i; o.textContent = c.name + " (" + (c.price * 2).toFixed(2) + " €)";
    sel.appendChild(o);
  });

  const c = catalog.at(selCase);
  document.getElementById("case-title").textContent = c.name;
  document.getElementById("case-price").textContent = c.price.toFixed(2) + " €";
  document.getElementById("btn-open").textContent = "ABRIR CAJA (" + c.price.toFixed(2) + " €)";

  const cont = document.getElementById("case-contents");
  cont.innerHTML = "";
  c.items.forEach(it => { const el = cardHTML(it); el.style.minWidth = "auto"; cont.appendChild(el); });

  const strip = document.getElementById("roller-strip");
  strip.style.transition = "none"; strip.style.transform = "translateX(0px)"; strip.innerHTML = "";
  for (let i = 0; i < 12; i++) strip.appendChild(cardHTML(c.items.at(i % c.items.length)));
}

function selectCase(i) { if (!busy) { selCase = i; initUI(); } }

function abrirCaja() {
  if (busy) return;
  const c = catalog.at(selCase);
  if (saldo < c.price) return alert("Saldo insuficiente");
  saldo -= c.price; actSaldo(); busy = true;
  document.getElementById("btn-open").disabled = true;
  setMsg("msg-case", "Abriendo " + c.name + "...");

  const strip = document.getElementById("roller-strip");
  strip.style.transition = "none"; strip.style.transform = "translateX(0px)"; strip.innerHTML = "";

  const win = pick(c.items);
  const pos = 30;
  for (let i = 0; i < 38; i++) strip.appendChild(cardHTML(i === pos ? win : pick(c.items)));

  let ticks = 0;
  const tmr = setInterval(() => { playFx("tick"); if (++ticks > 20) clearInterval(tmr); }, 110);

  const move = (pos * 140) - (document.querySelector(".roller").offsetWidth / 2) + 66;
  setTimeout(() => { strip.style.transition = "transform 2.8s cubic-bezier(0.12, 0.85, 0.22, 1)"; strip.style.transform = "translateX(-" + move + "px)"; }, 30);

  setTimeout(() => {
    busy = false; document.getElementById("btn-open").disabled = false;
    inv.push(win); renderInv(); addDrop("Tú", win);
    playFx(win.rar === "r-gold" ? "gold" : "win");
    setMsg("msg-case", "🎉 ¡Ganaste " + win.name + " (" + win.val.toFixed(2) + " €)!", "win");
  }, 2950);
}

function iniciarBatalla() {
  if (busy) return;
  const c = catalog.at(document.getElementById("battle-select").value);
  const cost = c.price * 2;
  if (saldo < cost) return alert("Saldo insuficiente");
  saldo -= cost; actSaldo(); busy = true;
  document.getElementById("btn-battle").disabled = true;
  setMsg("msg-battle", "Abriendo cajas...");

  setTimeout(() => {
    const y1 = pick(c.items), y2 = pick(c.items), b1 = pick(c.items), b2 = pick(c.items);
    const yr = document.getElementById("b-you-cards"), br = document.getElementById("b-bot-cards");
    yr.innerHTML = ""; br.innerHTML = "";
    yr.append(cardHTML(y1), cardHTML(y2)); br.append(cardHTML(b1), cardHTML(b2));

    const ty = +(y1.val + y2.val).toFixed(2), tb = +(b1.val + b2.val).toFixed(2);
    document.getElementById("b-you-val").textContent = ty.toFixed(2);
    document.getElementById("b-bot-val").textContent = tb.toFixed(2);
    busy = false; document.getElementById("btn-battle").disabled = false;

    if (ty >= tb) {
      inv.push(y1, y2, b1, b2); renderInv(); playFx("win");
      setMsg("msg-battle", "🏆 ¡GANASTE! Te llevas las 4 skins (" + (ty + tb).toFixed(2) + " €)", "win");
    } else {
      playFx("lose");
      setMsg("msg-battle", "💀 Ganó el Bot Donk", "lose");
    }
  }, 1200);
}

let uMult = 1.5, uPct = 63;
function setMult(m, p, btn) {
  if (busy) return;
  uMult = m; uPct = p;
  document.querySelectorAll(".m-pill").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("upg-pct").textContent = p + "%";
  const deg = Math.round((p / 100) * 360);
  document.getElementById("upg-ring").style.background = "conic-gradient(#10b981 0deg " + deg + "deg, #1f2536 " + deg + "deg 360deg)";
}

function girarUpgrade() {
  if (busy) return;
  const bet = parseFloat(document.getElementById("upg-bet").value);
  if (isNaN(bet) || bet <= 0 || bet > saldo) return alert("Apuesta inválida");
  saldo -= bet; actSaldo(); busy = true;

  const roll = Math.random() * 100;
  const deg = 1080 + Math.round((roll / 100) * 360);
  const nd = document.getElementById("upg-needle");
  nd.style.transition = "none"; nd.style.transform = "translateX(-50%) rotate(0deg)";
  setTimeout(() => { nd.style.transition = "transform 1.6s cubic-bezier(0.15, 0.85, 0.25, 1)"; nd.style.transform = "translateX(-50%) rotate(" + deg + "deg)"; }, 30);

  setTimeout(() => {
    busy = false;
    if (roll <= uPct) {
      const win = +(bet * uMult).toFixed(2); saldo += win; actSaldo(); playFx("win");
      setMsg("msg-upg", "🎯 ¡UPGRADE EXITOSO! +" + win.toFixed(2) + " €", "win");
    } else {
      playFx("lose");
      setMsg("msg-upg", "💥 Falló el Upgrade", "lose");
    }
  }, 1700);
}

function jugarRuleta(choice) {
  if (busy) return;
  const bet = parseFloat(document.getElementById("rul-bet").value);
  if (isNaN(bet) || bet <= 0 || bet > saldo) return alert("Apuesta inválida");
  saldo -= bet; actSaldo(); busy = true;

  const st = document.getElementById("rul-strip");
  st.style.transition = "none"; st.style.transform = "translateX(0px)"; st.innerHTML = "";
  const seq = new Array("ct", "t", "ct", "t", "ct", "t", "green");
  const win = seq.at(Math.floor(Math.random() * seq.length));
  const idx = 26;

  for (let i = 0; i < 34; i++) {
    const t = i === idx ? win : seq.at(i % seq.length);
    const d = document.createElement("div");
    d.className = "r-tile " + (t === "ct" ? "ct" : (t === "t" ? "tr" : "gr"));
    d.textContent = t === "ct" ? "🛡️" : (t === "t" ? "🔥" : "🍀");
    st.appendChild(d);
  }

  const move = (idx * 83) - (document.querySelector(".rul-win").offsetWidth / 2) + 37;
  setTimeout(() => { st.style.transition = "transform 2.2s cubic-bezier(0.15, 0.85, 0.25, 1)"; st.style.transform = "translateX(-" + move + "px)"; }, 30);

  setTimeout(() => {
    busy = false;
    if (choice === win) {
      const prize = +(bet * (win === "green" ? 14 : 2)).toFixed(2); saldo += prize; actSaldo(); playFx("win");
      setMsg("msg-rul", "🎉 ¡Salió " + win.toUpperCase() + "! +${prize.toFixed(2)} €", "win");
    } else {
      playFx("lose");
      setMsg("msg-rul", "Salió " + win.toUpperCase() + ". Perdiste", "lose");
    }
  }, 2300);
}

function renderInv() {
  const g = document.getElementById("inv-grid");
  document.getElementById("inv-count").textContent = inv.length;
  document.getElementById("inv-total").textContent = inv.reduce((a, b) => a + b.val, 0).toFixed(2);
  g.innerHTML = inv.length ? "" : "Inventario vacío";
  inv.forEach((it, i) => {
    const d = document.createElement("div");
    d.className = "inv-item " + it.rar;
    d.innerHTML = svgWeapon(it.type, it.c1, it.c2) + "<b style='font-size:0.75rem'>" + it.name + "</b><button class='btn-sell' onclick='sellOne(" + i + ")'>Vender " + it.val.toFixed(2) + " €</button>";
    g.appendChild(d);
  });
}

function sellOne(i) { saldo += inv.at(i).val; inv.splice(i, 1); playFx("tick"); actSaldo(); renderInv(); }
function venderTodo() { saldo += inv.reduce((a, b) => a + b.val, 0); inv = new Array(); playFx("win"); actSaldo(); renderInv(); }

addDrop("ZywOo", catalog.at(0).items.at(3));
addDrop("m0NESY", catalog.at(3).items.at(3));
initUI();
renderInv();
