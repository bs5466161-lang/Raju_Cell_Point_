import * as React from "react";
import * as THREE from "three";

const DEFAULT_CARDS = [
  "/images/hero/hero-lifestyle.jpg",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80"
];

const DEFAULT_HEADLINE = [
  [{ text: "Premium " }, { text: "smartphones", underline: true }, { text: ", tablets & " }, { text: "audio", underline: true }],
  [{ text: "for everyday " }, { text: "technology", underline: true }, { text: " at Raju Cell Point." }]
];

const DEFAULT_STATS = [
  { value: 5, suffix: "+", label: "Categories" },
  { value: 100, suffix: "%", label: "In-Store Support" },
  { value: 9515245555, suffix: "", label: "Showroom Line" }
];

const DEFAULT_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Contact", href: "/contact" }
];

const T = {
  markIn: [0.15, 0.65],
  count: [0, 1.15],
  build: [0, 1.75],
  fly: 0.5,
  sky: [2.08, 2.38],
  countOut: [2.2, 2.5],
  open: [2.2, 3.2],
  shrink: [2.3, 2.9],
  suffix: [3.0, 3.3],
  frame: [3.2, 3.6],
  links: [3.25, 3.5],
  line1: [3.2, 3.55],
  line2: [3.38, 3.73],
  stats: [3.6, 4.6],
  underline: [3.7, 4.2],
  end: 4.8
};

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const span = (t, ab) => clamp01((t - ab[0]) / (ab[1] - ab[0]));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut3 = (x) => 1 - Math.pow(1 - x, 3);
const easeInOut3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

function cardAngle(k, n) {
  return Math.PI / 2 + (TAU * k) / n;
}

const UPPER = 0.55;
function flightStart(k, n) {
  const a = cardAngle(k, n);
  const d = Math.abs(Math.atan2(Math.cos(a), Math.sin(a))) / Math.PI;
  const last = T.build[1] - T.fly;
  if (d <= UPPER) return T.build[0] + Math.pow(d / UPPER, 0.85) * (last - T.build[0]);
  return last + ((d - UPPER) / (1 - UPPER)) * (T.open[0] - T.fly - last);
}

function flight(t, k, n) {
  return clamp01((t - flightStart(k, n)) / T.fly);
}

function countAt(t) {
  return 100 * easeOut3(span(t, T.count));
}

function odometer(c, place) {
  const unit = Math.pow(10, place);
  const whole = Math.floor(c / unit);
  const carry = Math.max(0, (c % unit) - (unit - 1));
  const v = (whole % 10) + carry;
  return c >= 100 && place === 2 ? 1 : v;
}

const SPIN_FROM = 1.1;
const SPIN_RAMP = [T.open[0], T.open[1] + 0.3];
function spinSpeed(t, slot) {
  if (t <= SPIN_FROM) return 0;
  const start = easeOut3(clamp01((t - SPIN_FROM) / 0.8));
  return start * lerp(0.035, slot / 2.6, easeInOut3(span(t, SPIN_RAMP)));
}

function spinAt(t, slot) {
  const end = Math.min(t, SPIN_RAMP[1]);
  let a = 0;
  if (end > SPIN_FROM) {
    const steps = 48;
    const h = (end - SPIN_FROM) / steps;
    let acc = spinSpeed(SPIN_FROM, slot) + spinSpeed(end, slot);
    for (let i = 1; i < steps; i++) acc += spinSpeed(SPIN_FROM + i * h, slot) * (i % 2 ? 4 : 2);
    a = (acc * h) / 3;
  }
  if (t > SPIN_RAMP[1]) a += (slot / 2.6) * (t - SPIN_RAMP[1]);
  return a;
}

function poseAt(t, arch, open) {
  const k = easeInOut3(span(t, T.open));
  return {
    cy: lerp(arch.cy, open.cy, k),
    r: lerp(arch.r, open.r, k),
    tilt: lerp(arch.tilt, open.tilt, k),
    lean: lerp(arch.lean, open.lean, k),
    card: lerp(arch.card, open.card, k)
  };
}

const CSS =
  ".hah-root{position:relative;width:100%;overflow:hidden;background:#ffffff;color:#111111;container-type:size;isolation:isolate;--hah-g:clamp(14px,2.2cqw,28px)}" +
  ".hah-root *{box-sizing:border-box}" +
  ".hah-scene{position:absolute;inset:0;z-index:0;overflow:hidden;touch-action:pan-y;cursor:default}" +
  ".hah-scene[data-live]{cursor:grab}.hah-scene[data-drag]{cursor:grabbing}" +
  ".hah-sky{position:absolute;inset:-2%;background:linear-gradient(180deg,#f9fafb 0%,#ffffff 100%);opacity:0}" +
  ".hah-cover{position:absolute;inset:0;background:#ffffff}" +
  ".hah-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}" +
  ".hah-ui{position:absolute;inset:0;z-index:2;pointer-events:none}" +
  ".hah-ui a,.hah-ui button{pointer-events:auto}" +
  ".hah-mark{position:absolute;left:var(--hah-g);top:0;margin:0;font-family:Inter,sans-serif;font-weight:700;letter-spacing:-.02em;line-height:1;white-space:nowrap}" +
  ".hah-mark span{display:inline-block;overflow:hidden;vertical-align:top;padding:.04em 0 .12em}" +
  ".hah-mark span i{display:inline-block;font-style:normal;will-change:transform}" +
  ".hah-count{position:absolute;right:var(--hah-g);top:var(--hah-g);text-align:right;font-family:ui-monospace,monospace;line-height:1}" +
  ".hah-count small{display:block;font-size:9px;letter-spacing:.18em;text-transform:uppercase;opacity:.5;margin-top:8px}" +
  ".hah-digits{display:inline-flex;align-items:flex-start;font-size:clamp(40px,8.2cqw,120px);letter-spacing:-.04em}" +
  ".hah-col{display:inline-block;height:1em;overflow:hidden;position:relative}" +
  ".hah-col b{display:block;font-weight:400;will-change:transform}" +
  ".hah-col b i{display:block;height:1em;font-style:normal}" +
  ".hah-pct{font-size:11px;margin-left:4px;opacity:.6;align-self:flex-start;padding-top:.1em}" +
  ".hah-nav{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:flex-end;gap:clamp(10px,2cqw,22px);padding:0 var(--hah-g);height:var(--hah-nav);font-size:12px}" +
  ".hah-nav a,.hah-nav button{color:inherit;text-decoration:none;opacity:.62;background:none;border:0;font:inherit;padding:6px 0;cursor:pointer}" +
  ".hah-nav a:hover,.hah-nav button:hover{opacity:1}" +
  ".hah-links{display:flex;gap:clamp(10px,2cqw,22px);margin-right:auto;margin-left:calc(var(--hah-markw,120px) + 18px)}" +
  ".hah-bar{position:absolute;left:0;right:0;bottom:0;height:var(--hah-bar);display:flex;align-items:center;justify-content:space-between;gap:24px;padding:0 var(--hah-g)}" +
  ".hah-head{margin:0;font-family:Inter,sans-serif;font-weight:600;font-size:clamp(15px,1.75cqw,24px);line-height:1.22;letter-spacing:-.01em;min-width:0}" +
  ".hah-line{display:block;overflow:hidden;padding-bottom:.08em;white-space:nowrap}" +
  ".hah-line>span{display:block;will-change:transform}" +
  ".hah-u{background-image:linear-gradient(currentColor,currentColor);background-repeat:no-repeat;background-position:0 100%;background-size:0 1px;padding-bottom:1px}" +
  ".hah-u sup{font-size:.55em;margin-left:.1em;opacity:0;font-family:ui-monospace,monospace}" +
  ".hah-stats{display:flex;gap:clamp(16px,3cqw,44px);flex:none}" +
  ".hah-stat{text-align:right}" +
  ".hah-stat b{display:block;font-weight:700;font-family:Inter,sans-serif;font-size:clamp(18px,2.1cqw,30px);letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1}" +
  ".hah-stat small{display:block;margin-top:6px;font-size:9px;letter-spacing:.16em;text-transform:uppercase;opacity:.55}" +
  "@container (max-width:720px){.hah-line{white-space:normal}.hah-bar{flex-direction:column;align-items:flex-start;justify-content:center;gap:12px}.hah-stats{width:100%;justify-content:space-between}.hah-stat{text-align:left}.hah-links{display:none}}";

function cardCanvas(img) {
  const W = 432;
  const H = 768;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  if (!x) return c;
  const r = 34;
  x.beginPath();
  x.moveTo(r, 0);
  x.arcTo(W, 0, W, H, r);
  x.arcTo(W, H, 0, H, r);
  x.arcTo(0, H, 0, 0, r);
  x.arcTo(0, 0, W, 0, r);
  x.closePath();
  x.clip();
  x.fillStyle = "#f3f4f6";
  x.fillRect(0, 0, W, H);
  if (img && img.naturalWidth) {
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const dw = img.naturalWidth * s;
    const dh = img.naturalHeight * s;
    x.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
  }
  return c;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.decoding = "async";
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
}

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function HaloArchHero({
  height = "78svh",
  name = "Raju",
  nameSuffix = " Cell Point",
  cards = DEFAULT_CARDS,
  links = DEFAULT_LINKS,
  headline = DEFAULT_HEADLINE,
  stats = DEFAULT_STATS,
  loadingLabel = "Loading showroom",
  className
}) {
  const rootRef = React.useRef(null);
  const sceneRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const skyRef = React.useRef(null);
  const coverRef = React.useRef(null);
  const markRef = React.useRef(null);
  const countRef = React.useRef(null);
  const navRef = React.useRef(null);
  const barRef = React.useRef(null);
  const startRef = React.useRef(-1);
  const [replays, setReplays] = React.useState(0);

  const mark = name.split("");
  const suffix = nameSuffix.split("");
  const n = Math.max(12, cards.length * 2);

  React.useEffect(() => {
    const root = rootRef.current;
    const sceneEl = sceneRef.current;
    const canvas = canvasRef.current;
    if (!root || !sceneEl || !canvas) return;
    const reduced = reducedMotion();

    let renderer = null;
    let camera = null;
    let scene = null;
    let ring = null;
    const meshes = [];
    const mats = [];
    const geo = new THREE.PlaneGeometry(1, 1);

    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(30, 2, 1, 40000);
      ring = new THREE.Group();
      scene.add(ring);
      for (let k = 0; k < n; k++) {
        const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0, color: 0xffffff });
        const m = new THREE.Mesh(geo, mat);
        m.rotation.order = "ZXY";
        m.visible = false;
        ring.add(m);
        meshes.push(m);
        mats.push(mat);
      }
    } catch {
      renderer = null;
    }

    let W = 1;
    let H = 1;
    let navH = 56;
    let barH = 120;
    let unit = 1;
    let arch = { cy: 0, r: 0, tilt: 0, lean: 0, card: 1 };
    let open = { cy: 0, r: 0, tilt: 0, lean: 0, card: 1 };

    const measure = () => {
      const r = root.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      navH = 0;
      const narrow = W <= 720;
      barH = Math.round(narrow ? Math.min(220, Math.max(160, H * 0.24)) : Math.min(170, Math.max(104, H * 0.178)));
      root.style.setProperty("--hah-nav", navH + "px");
      root.style.setProperty("--hah-bar", barH + "px");
      unit = Math.max(W / 1342, Math.min(W, H) / 700);
      const chArch = 149 * unit;
      const rArch = Math.min(336 * unit, W * 0.4);
      arch = { cy: H * 0.962, r: rArch, tilt: 0, lean: 20 * DEG, card: Math.min(chArch, rArch * 0.44) };
      const panelTop = navH;
      const panelH = Math.max(1, H - navH - barH);
      const tiltOpen = 26 * DEG;
      const chOpen = Math.min(262 * unit, panelH * 0.52);
      const rOpen = (((chOpen * 9) / 16) * 1.14 * n) / TAU;
      const crownMid = panelTop + panelH * 0.25;
      open = { cy: crownMid + rOpen * Math.cos(tiltOpen), r: rOpen, tilt: tiltOpen, lean: 30 * DEG, card: chOpen };

      if (renderer && camera) {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(W, H, false);
        camera.aspect = W / H;
        camera.position.set(0, 0, H / 2 / Math.tan(15 * DEG));
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
      }
    };
    measure();

    let ready = false;
    const cardImgs = cards.map(loadImage);
    const cap = new Promise((r) => setTimeout(() => r(null), 3500));
    Promise.race([Promise.all(cardImgs), cap]).then(async () => {
      if (renderer) {
        const maxAniso = renderer.capabilities.getMaxAnisotropy();
        for (let k = 0; k < n; k++) {
          const img = await Promise.race([cardImgs[k % cardImgs.length], Promise.resolve(null)]);
          const tex = new THREE.CanvasTexture(cardCanvas(img));
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = Math.min(8, maxAniso);
          mats[k].map = tex;
          mats[k].needsUpdate = true;
        }
      }
      ready = true;
      startRef.current = performance.now();
    });

    const clock = () => {
      if (!ready) return 0;
      if (reduced) return T.end + 2;
      return (performance.now() - startRef.current) / 1000;
    };

    let drag = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;

    const onDown = (e) => {
      if (reduced || clock() < T.open[1]) return;
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
      sceneEl.setPointerCapture(e.pointerId);
      sceneEl.setAttribute("data-drag", "");
    };
    const onMove = (e) => {
      if (!dragging) return;
      const now = performance.now();
      const d = (-(e.clientX - lastX) / Math.max(320, W)) * 2.2;
      drag += d;
      vel = d / Math.max(8, now - lastT);
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = (e) => {
      if (!dragging) return;
      dragging = false;
      sceneEl.removeAttribute("data-drag");
      if (sceneEl.hasPointerCapture(e.pointerId)) sceneEl.releasePointerCapture(e.pointerId);
    };

    sceneEl.addEventListener("pointerdown", onDown);
    sceneEl.addEventListener("pointermove", onMove);
    sceneEl.addEventListener("pointerup", onUp);
    sceneEl.addEventListener("pointercancel", onUp);

    const markEl = markRef.current;
    const letters = markEl ? Array.from(markEl.querySelectorAll("[data-l]")) : [];
    const extras = markEl ? Array.from(markEl.querySelectorAll("[data-x]")) : [];
    const countEl = countRef.current;
    const cols = countEl ? Array.from(countEl.querySelectorAll("[data-c]")) : [];
    const navEl = navRef.current;
    const navItems = navEl ? Array.from(navEl.querySelectorAll("[data-n]")) : [];
    const barEl = barRef.current;
    const lines = barEl ? Array.from(barEl.querySelectorAll("[data-line]")) : [];
    const unders = barEl ? Array.from(barEl.querySelectorAll("[data-u]")) : [];
    const statEls = barEl ? Array.from(barEl.querySelectorAll("[data-s]")) : [];
    const slot = TAU / n;

    let raf = 0;
    let visible = true;
    let lastFrame = performance.now();

    const draw = () => {
      raf = 0;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const t = clock();

      if (markEl) {
        const big = Math.min(96, Math.max(34, W * 0.062));
        const small = W < 480 ? 14 : 15;
        const k = easeInOut3(span(t, T.shrink));
        const fs = lerp(big, small, k);
        markEl.style.fontSize = fs.toFixed(2) + "px";
        const topBig = Math.round(Math.max(14, H * 0.04));
        const topNav = (navH - small) / 2 - small * 0.06;
        markEl.style.top = lerp(topBig, topNav, k).toFixed(2) + "px";
        letters.forEach((el, i) => {
          const p = easeOut3(clamp01((t - T.markIn[0] - i * 0.08) / 0.4));
          el.style.transform = "translateY(" + ((1 - p) * 110).toFixed(1) + "%)";
        });
        extras.forEach((el, i) => {
          const p = easeOut3(clamp01((t - T.suffix[0] - i * 0.035) / 0.28));
          el.style.transform = "translateY(" + ((1 - p) * 110).toFixed(1) + "%)";
          const box = el.parentElement;
          if (box) box.style.maxWidth = p >= 1 ? "none" : (p * 1.1).toFixed(3) + "em";
        });
        root.style.setProperty("--hah-markw", Math.round(markEl.offsetWidth) + "px");
      }

      if (countEl) {
        const c = countAt(t);
        const out = span(t, T.countOut);
        countEl.style.opacity = (ready ? 1 - out : 0).toFixed(3);
        countEl.style.transform = "translateY(" + (out * -10).toFixed(1) + "px)";
        countEl.style.visibility = out >= 1 || !ready ? "hidden" : "visible";
        cols.forEach((el, i) => {
          el.style.transform = "translateY(" + (-odometer(c, 2 - i) * (100 / 11)).toFixed(3) + "%)";
        });
      }

      const skyK = easeOut3(span(t, T.sky));
      if (skyRef.current) skyRef.current.style.opacity = skyK.toFixed(3);
      if (coverRef.current) coverRef.current.style.opacity = (1 - skyK).toFixed(3);

      const fk = easeOut3(span(t, T.frame));
      const side = Math.round(lerp(0, W <= 720 ? 8 : 12, fk));
      sceneEl.style.clipPath =
        "inset(" +
        lerp(0, navH, fk).toFixed(1) +
        "px " +
        side +
        "px " +
        lerp(0, barH, fk).toFixed(1) +
        "px " +
        side +
        "px round " +
        lerp(0, 14, fk).toFixed(1) +
        "px)";
      if (t >= T.open[1] && !reduced) sceneEl.setAttribute("data-live", "");
      else sceneEl.removeAttribute("data-live");

      navItems.forEach((el, i) => {
        const p = easeOut3(clamp01((t - T.links[0] - i * 0.05) / 0.3));
        if (p >= 1) {
          el.style.opacity = "";
          el.style.transform = "";
          el.style.visibility = "";
          return;
        }
        el.style.opacity = (p * 0.62).toFixed(3);
        el.style.transform = "translateY(" + ((1 - p) * 8).toFixed(1) + "px)";
        el.style.visibility = p > 0 ? "visible" : "hidden";
      });

      lines.forEach((el, i) => {
        const p = easeOut3(span(t, i === 0 ? T.line1 : T.line2));
        el.style.transform = "translateY(" + ((1 - p) * 105).toFixed(1) + "%)";
      });

      unders.forEach((el, i) => {
        const p = easeInOut3(clamp01((t - T.underline[0] - i * 0.08) / 0.4));
        el.style.backgroundSize = (p * 100).toFixed(1) + "% 1px";
        const sup = el.firstElementChild;
        if (sup) sup.style.opacity = (p * 0.6).toFixed(3);
      });

      statEls.forEach((el, i) => {
        const st = stats[i];
        if (!st) return;
        const p = easeOut3(span(t, T.stats));
        const shown = span(t, [T.stats[0] - 0.12, T.stats[0] + 0.1]);
        const num = el.querySelector("b");
        if (num) num.textContent = (st.value * p).toFixed(st.decimals || 0) + (st.suffix || "");
        el.style.opacity = shown.toFixed(3);
        el.style.transform = "translateY(" + ((1 - shown) * 8).toFixed(1) + "px)";
      });

      if (renderer && camera && scene && ring) {
        if (!dragging) {
          drag += vel * dt * 1000;
          vel *= Math.pow(0.0025, dt);
        }
        const pose = poseAt(t, arch, open);
        ring.position.set(0, H / 2 - pose.cy, 0);
        ring.rotation.x = -pose.tilt;
        const spin = (reduced ? 0 : spinAt(t, slot)) + drag;
        const ch = pose.card;
        const cw = (ch * 9) / 16;
        const fromY = -H / 2 - ch * 0.6 - (H / 2 - pose.cy);

        for (let k = 0; k < n; k++) {
          const m = meshes[k];
          const p = flight(t, k, n);
          m.visible = p > 0;
          if (!m.visible) continue;
          const a = cardAngle(k, n) - spin;
          const e = easeOut3(p);
          const tx = pose.r * Math.cos(a);
          const ty = pose.r * Math.sin(a);
          m.position.set(lerp(0, tx, e), lerp(fromY, ty, e), 0);
          m.rotation.z = lerp(0, a - Math.PI / 2, e);
          m.rotation.x = lerp(0.2, pose.lean, e);
          const s = lerp(0.55, 1, e);
          m.scale.set(cw * s, ch * s, 1);
          mats[k].opacity = Math.min(1, p * 5);
        }
        renderer.render(scene, camera);
      }

      if (visible && (!reduced || !ready)) raf = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!raf && visible) {
        lastFrame = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    kick();

    const ro = new ResizeObserver(() => {
      measure();
      if (!raf) draw();
    });
    ro.observe(root);
    const io = new IntersectionObserver((es) => {
      visible = es.some((e) => e.isIntersecting);
      if (visible) kick();
    });
    io.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      sceneEl.removeEventListener("pointerdown", onDown);
      sceneEl.removeEventListener("pointermove", onMove);
      sceneEl.removeEventListener("pointerup", onUp);
      sceneEl.removeEventListener("pointercancel", onUp);
      geo.dispose();
      mats.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
      renderer?.dispose();
    };
  }, [replays, n]);

  const digitStack = (key) => (
    <span className="hah-col" key={key}>
      <b data-c="">
        {Array.from({ length: 11 }, (_, i) => (
          <i key={i}>{i % 10}</i>
        ))}
      </b>
    </span>
  );

  return (
    <div ref={rootRef} className={"hah-root" + (className ? " " + className : "")} style={{ height }}>
      <style>{CSS}</style>
      <div ref={sceneRef} className="hah-scene" aria-hidden="true">
        <div ref={skyRef} className="hah-sky" />
        <div ref={coverRef} className="hah-cover" />
        <canvas ref={canvasRef} className="hah-canvas" />
      </div>

      <div className="hah-ui">
        <h2 ref={markRef} className="hah-mark" aria-label={name + nameSuffix}>
          {mark.map((ch, i) => (
            <span key={"m" + i} aria-hidden="true">
              <i data-l="" style={{ transform: "translateY(110%)" }}>
                {ch === " " ? "\u00A0" : ch}
              </i>
            </span>
          ))}
          {suffix.map((ch, i) => (
            <span key={"x" + i} aria-hidden="true" style={{ maxWidth: 0 }}>
              <i data-x="" style={{ transform: "translateY(110%)" }}>
                {ch === " " ? "\u00A0" : ch}
              </i>
            </span>
          ))}
          <span aria-hidden="true">
            <i data-l="" style={{ transform: "translateY(110%)" }}>
              .
            </i>
          </span>
        </h2>

        <div ref={countRef} className="hah-count" aria-hidden="true" style={{ opacity: 0 }}>
          <span className="hah-digits">
            {digitStack("h")}
            {digitStack("t")}
            {digitStack("o")}
            <span className="hah-pct">%</span>
          </span>
          <small>{loadingLabel}</small>
        </div>

        {/* Internal nav removed */}

        <div ref={barRef} className="hah-bar">
          <p className="hah-head">
            {headline.map((line, li) => (
              <span className="hah-line" key={li}>
                <span data-line="" style={{ transform: "translateY(105%)" }}>
                  {line.map((wd, wi) =>
                    wd.underline ? (
                      <span className="hah-u" data-u="" key={wi}>
                        {wd.text}
                        <sup>↗</sup>
                      </span>
                    ) : (
                      <React.Fragment key={wi}>{wd.text}</React.Fragment>
                    )
                  )}
                </span>
              </span>
            ))}
          </p>
          <div className="hah-stats">
            {stats.map((s) => (
              <div className="hah-stat" data-s="" key={s.label} style={{ opacity: 0 }}>
                <b>{"0" + (s.suffix || "")}</b>
                <small>{s.label}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HaloArchHero;
