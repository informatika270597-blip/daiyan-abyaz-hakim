/* =========================================================
   Farm Smart FX
   Transisi halaman, hero animasi (ayam 3D, daun, headline),
   ventilasi, maskot interaktif, peekaboo, chicken dance.
   Dimuat setelah app.js dan rewards.js.
   ========================================================= */
(function () {
    "use strict";
    if (window.__SF_FX__) return;
    window.__SF_FX__ = true;
    window.SF_FX = true; // memberi tahu app.js bahwa transisi halaman ditangani di sini

    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COARSE = window.matchMedia("(pointer: coarse)").matches;
    const $ = (s, r) => (r || document).querySelector(s);
    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    const PAGE = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const store = {
        get(k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
        set(k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) { /* abaikan */ } },
        del(k, s) { try { (s ? sessionStorage : localStorage).removeItem(k); } catch (e) { /* abaikan */ } }
    };

    /* ---------------------------------------------------------
       Gambar ayam (SVG) - dipakai maskot, peekaboo, dan cadangan hero
       --------------------------------------------------------- */
    function chickenSVG(extra) {
        return '<svg class="sfc ' + (extra || "") + '" viewBox="0 0 128 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
            '<ellipse cx="58" cy="125" rx="30" ry="4.5" fill="rgba(6,78,59,.18)"/>' +
            '<g class="c-all">' +
            '<g class="c-leg c-leg-b"><path d="M50 94V117M50 117l-8 5M50 117v6M50 117l8 5" fill="none" stroke="#D97706" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>' +
            '<g class="c-leg c-leg-f"><path d="M68 94V117M68 117l-8 5M68 117v6M68 117l8 5" fill="none" stroke="#F59E0B" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>' +
            '<g class="c-tail"><path d="M30 70Q6 66 4 40Q20 44 34 58Z" fill="#F59E0B"/><path d="M28 78Q4 80 0 56Q16 58 32 68Z" fill="#FBBF24"/><path d="M32 60Q14 52 14 30Q26 36 38 52Z" fill="#FDE68A"/></g>' +
            '<ellipse class="c-body" cx="58" cy="74" rx="37" ry="30" fill="#FFFBEF" stroke="#EADBB8" stroke-width="2"/>' +
            '<ellipse cx="62" cy="88" rx="22" ry="10" fill="#FFF1D0" opacity=".7"/>' +
            '<g class="c-wing"><path d="M42 68C52 56 74 58 80 72C76 90 54 94 44 84C38 78 38 72 42 68Z" fill="#F7E6BE" stroke="#E5CE98" stroke-width="2"/>' +
            '<path d="M50 74c8-3 16-1 22 4M49 81c8-2 15 0 20 3" fill="none" stroke="#E5CE98" stroke-width="1.6" stroke-linecap="round"/></g>' +
            '<g class="c-head">' +
            '<g fill="#EF4444"><circle cx="82" cy="19" r="7"/><circle cx="91" cy="15" r="7.5"/><circle cx="100" cy="20" r="6.5"/></g>' +
            '<circle cx="91" cy="38" r="20" fill="#FFFBEF" stroke="#EADBB8" stroke-width="2"/>' +
            '<path d="M108 33L124 39L108 45Z" fill="#F59E0B" stroke="#E08A06" stroke-width="1.5" stroke-linejoin="round"/>' +
            '<ellipse cx="106" cy="53" rx="4.5" ry="6.5" fill="#EF4444"/>' +
            '<circle cx="99" cy="45" r="4.5" fill="#FCA5A5" opacity=".65"/>' +
            '<g class="c-eye"><g class="c-pupil"><circle cx="98" cy="34" r="3.6" fill="#1F2937"/><circle cx="99.2" cy="32.8" r="1.2" fill="#fff"/></g></g>' +
            '</g></g></svg>';
    }

    /* ---------------------------------------------------------
       Partikel & teks melayang (WAAPI)
       --------------------------------------------------------- */
    let fxLayer = null;
    function layer() {
        if (!fxLayer) {
            fxLayer = document.createElement("div");
            fxLayer.className = "sf-fx";
            fxLayer.setAttribute("aria-hidden", "true");
            document.body.appendChild(fxLayer);
        }
        return fxLayer;
    }
    function particle(ch, x, y, dx, dy, rot, dur, cls) {
        const s = document.createElement("span");
        s.textContent = ch;
        if (cls) s.className = cls;
        layer().appendChild(s);
        const a = s.animate([
            { transform: "translate(" + x + "px," + y + "px) scale(.6) rotate(0deg)", opacity: 1 },
            { transform: "translate(" + (x + dx) + "px," + (y + dy) + "px) scale(1) rotate(" + rot + "deg)", opacity: 0 }
        ], { duration: dur, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
        a.onfinish = () => s.remove();
    }
    function burst(chars, x, y, n, spread) {
        if (RM) return;
        for (let i = 0; i < n; i++) {
            particle(pick(chars), x, y, rand(-spread, spread), rand(-spread * 1.1, -spread * 0.2), rand(-90, 90), rand(900, 1500));
        }
    }
    function rain(chars, n) {
        if (RM) return;
        for (let i = 0; i < n; i++) {
            const s = document.createElement("span");
            s.textContent = pick(chars);
            layer().appendChild(s);
            const x = rand(0, window.innerWidth - 20), sway = rand(-60, 60), dur = rand(1800, 3200);
            const a = s.animate([
                { transform: "translate(" + x + "px,-30px) rotate(0deg)", opacity: 1 },
                { transform: "translate(" + (x + sway) + "px," + (window.innerHeight + 30) + "px) rotate(" + rand(-360, 360) + "deg)", opacity: 1 }
            ], { duration: dur, delay: rand(0, 900), easing: "ease-in", fill: "both" });
            a.onfinish = () => s.remove();
        }
    }
    function floatText(x, y, text) {
        if (RM) return;
        particle(text, x, y, 0, -46, 0, 1500, "ftxt");
    }

    /* ---------------------------------------------------------
       1. Transisi halaman premium
       --------------------------------------------------------- */
    function initTransition() {
        const root = document.documentElement;
        if (RM) { root.classList.remove("sf-entering"); store.del("sf_t", true); return; }

        const cur = document.createElement("div");
        cur.className = "sf-curtain";
        cur.setAttribute("aria-hidden", "true");
        cur.innerHTML = "<i></i><i></i><i></i><i></i><i></i><div class=\"sf-curtain-logo\"><b>🐔</b><small>Farm Smart Chicken</small></div>";
        document.body.appendChild(cur);

        const open = () => {
            cur.classList.remove("closing", "covered");
            cur.classList.add("opening");
            setTimeout(() => cur.classList.remove("opening"), 1000);
        };

        if (root.classList.contains("sf-entering")) {
            // Datang dari halaman lain: tirai sudah menutup layar, sekarang dibuka
            cur.classList.add("covered");
            root.classList.remove("sf-entering");
            store.del("sf_t", true);
            requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(open, 120)));
        }

        let leaving = false;
        document.addEventListener("click", e => {
            const a = e.target.closest && e.target.closest("a[href]");
            if (!a || e.defaultPrevented || leaving) return;
            const href = a.getAttribute("href");
            if (!href || href.charAt(0) === "#" || a.target === "_blank" || a.hasAttribute("download")) return;
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
            const url = new URL(a.href, location.href);
            if (url.protocol !== location.protocol || url.host !== location.host) return;
            if (url.pathname === location.pathname && url.search === location.search && url.hash) return;

            e.preventDefault();
            leaving = true;
            store.set("sf_t", "1", true);
            cur.classList.remove("opening", "covered");
            cur.classList.add("closing");
            setTimeout(() => { location.href = a.href; }, 640);
        });

        // Tombol "kembali" browser (cache): buka tirai lagi
        window.addEventListener("pageshow", ev => {
            if (ev.persisted) { leaving = false; open(); }
        });
    }

    /* ---------------------------------------------------------
       2. Hero animasi: headline, daun, ayam 3D
       --------------------------------------------------------- */
    function heroHeadline(grid) {
        const h1 = $(".hero-title", grid);
        if (!h1 || RM) return;
        // app.js memberi efek "reveal" pada h1; di sini diganti animasi kata per kata
        h1.classList.remove("reveal", "reveal-left", "reveal-right", "reveal-zoom");
        h1.style.transitionDelay = "";
        let i = 0;
        Array.from(h1.childNodes).forEach(n => {
            if (n.nodeType === 3) {
                const words = n.textContent.trim().split(/\s+/).filter(Boolean);
                const frag = document.createDocumentFragment();
                words.forEach(w => {
                    const o = document.createElement("em");
                    o.className = "hw";
                    const inner = document.createElement("em");
                    inner.className = "hw-i";
                    inner.style.setProperty("--i", i++);
                    inner.textContent = w;
                    o.appendChild(inner);
                    frag.appendChild(o);
                    frag.appendChild(document.createTextNode(" "));
                });
                n.replaceWith(frag);
            } else if (n.nodeType === 1 && n.tagName === "SPAN") {
                n.classList.add("hl-line");
            }
        });
    }

    function heroLeaves(grid) {
        if (RM) return;
        const box = document.createElement("div");
        box.className = "hero-leaves";
        box.setAttribute("aria-hidden", "true");
        const cols = ["#10B981", "#34D399", "#059669", "#6EE7B7", "#84CC16"];
        const leaf = c => '<svg viewBox="0 0 40 40"><path d="M6 34C4 18 14 5 35 5c1 20-8 31-26 31z" fill="' + c + '"/>' +
            '<path d="M7 33C14 24 22 16 31 9" stroke="rgba(255,255,255,.55)" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
        for (let i = 0; i < 9; i++) {
            const l = document.createElement("span");
            l.className = "leaf";
            const size = rand(22, 46);
            l.style.cssText = "left:" + rand(0, 96).toFixed(1) + "%;top:" + rand(0, 92).toFixed(1) + "%;width:" + size.toFixed(0) + "px;height:" + size.toFixed(0) +
                "px;--dx:" + rand(-26, 26).toFixed(0) + "px;--dy:" + rand(-30, 30).toFixed(0) + "px;--r:" + rand(-40, 40).toFixed(0) +
                "deg;animation-duration:" + rand(7, 13).toFixed(1) + "s;animation-delay:-" + rand(0, 10).toFixed(1) + "s;opacity:" + rand(0.4, 0.8).toFixed(2);
            l.innerHTML = leaf(cols[i % cols.length]);
            box.appendChild(l);
        }
        grid.appendChild(box);
    }

    function loadThree() {
        if (window.THREE) return Promise.resolve(window.THREE);
        return new Promise((resolve, reject) => {
            const s = document.createElement("script");
            s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
            s.onload = () => (window.THREE ? resolve(window.THREE) : reject(new Error("THREE kosong")));
            s.onerror = () => reject(new Error("gagal memuat three.js"));
            document.head.appendChild(s);
            setTimeout(() => reject(new Error("timeout")), 9000);
        });
    }

    function chicken3D(grid) {
        const visual = $(".hero-visual", grid);
        if (!visual) return;
        const box = document.createElement("div");
        box.className = "hero-chick3d";
        box.setAttribute("role", "img");
        box.setAttribute("aria-label", "Ayam 3D beranimasi. Klik untuk membuatnya melompat.");
        visual.appendChild(box);

        const place = () => {
            const card = $(".floating-telemetry", visual);
            box.style.bottom = (card ? card.offsetHeight + 20 - 22 : 24) + "px";
        };
        place();
        window.addEventListener("resize", place);

        loadThree().then(THREE => build3D(THREE, box)).catch(() => fallback2D(box));
    }

    function fallback2D(box) {
        box.innerHTML = chickenSVG("");
        box.addEventListener("pointerdown", () => {
            const r = box.getBoundingClientRect();
            floatText(r.left + r.width / 2 - 20, r.top, "Kluk! 🐥");
        });
    }

    function build3D(THREE, box) {
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        } catch (err) {
            return fallback2D(box);
        }
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setClearColor(0x000000, 0);
        box.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
        camera.position.set(0, 0.15, 7.6);
        camera.lookAt(0, 0, 0);

        const resize = () => {
            const w = box.clientWidth || 200, h = box.clientHeight || 200;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        };
        resize();
        window.addEventListener("resize", resize);

        scene.add(new THREE.AmbientLight(0xffffff, 0.85));
        const key = new THREE.DirectionalLight(0xffffff, 0.9);
        key.position.set(3, 5, 5);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xa7f3d0, 0.5);
        rim.position.set(-4, 2, -4);
        scene.add(rim);

        const mat = (c, r) => new THREE.MeshStandardMaterial({ color: c, roughness: r == null ? 0.8 : r, metalness: 0 });
        const white = mat(0xfffbef), wingC = mat(0xf7e6be), orange = mat(0xf59e0b, 0.6), amber = mat(0xfbbf24),
            cream = mat(0xfde68a), red = mat(0xef4444, 0.6), dark = mat(0x1f2937, 0.4), pink = mat(0xfca5a5);
        const sph = (r, m, sx, sy, sz) => {
            const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), m);
            mesh.scale.set(sx || 1, sy || 1, sz || 1);
            return mesh;
        };

        const chick = new THREE.Group();
        scene.add(chick);
        const bodyG = new THREE.Group();
        chick.add(bodyG);

        // Badan
        bodyG.add(sph(1, white, 0.95, 0.9, 1.2));

        // Ekor (3 bulu)
        const tail = new THREE.Group();
        tail.position.set(0, 0.3, -1.05);
        bodyG.add(tail);
        [[-0.45, orange], [0, amber], [0.45, cream]].forEach(pair => {
            const piv = new THREE.Object3D();
            piv.rotation.x = -0.93;
            const g = new THREE.ConeGeometry(0.24, 1, 10);
            g.translate(0, 0.5, 0);
            const c = new THREE.Mesh(g, pair[1]);
            c.rotation.z = pair[0];
            piv.add(c);
            tail.add(piv);
        });

        // Leher + kepala (berputar di leher agar bisa mematuk)
        const neck = new THREE.Group();
        neck.position.set(0, 0.7, 0.6);
        bodyG.add(neck);
        const hd = new THREE.Group();
        hd.position.set(0, 0.3, 0.3);
        neck.add(hd);
        hd.add(sph(0.52, white));
        const beakGeo = new THREE.ConeGeometry(0.17, 0.42, 14);
        beakGeo.rotateX(Math.PI / 2);
        beakGeo.translate(0, 0, 0.21);
        const beak = new THREE.Mesh(beakGeo, orange);
        beak.position.set(0, -0.05, 0.46);
        hd.add(beak);
        [[0.18, 0.46, 0.15], [0, 0.52, 0.18], [-0.18, 0.45, 0.14]].forEach(p => {
            const c = sph(p[2], red, 0.6, 1, 0.9);
            c.position.set(0, p[1], p[0]);
            hd.add(c);
        });
        const wattle = sph(0.12, red, 0.6, 1.3, 0.6);
        wattle.position.set(0, -0.38, 0.42);
        hd.add(wattle);
        const eyes = [];
        [-1, 1].forEach(s => {
            const eye = sph(0.07, dark);
            eye.position.set(s * 0.3, 0.12, 0.38);
            hd.add(eye);
            eyes.push(eye);
            const shine = sph(0.025, mat(0xffffff, 0.2));
            shine.position.set(s * 0.3 + 0.012, 0.15, 0.435);
            hd.add(shine);
            const cheek = sph(0.09, pink, 1, 0.8, 0.5);
            cheek.position.set(s * 0.34, -0.1, 0.33);
            hd.add(cheek);
        });

        // Sayap
        const wings = [];
        [1, -1].forEach(s => {
            const piv = new THREE.Group();
            piv.position.set(s * 0.82, 0.5, 0);
            const w = sph(0.6, wingC, 0.16, 0.6, 0.85);
            w.position.set(s * 0.06, -0.4, -0.02);
            piv.add(w);
            bodyG.add(piv);
            wings.push(piv);
        });

        // Kaki + jari (tidak ikut naik-turun napas)
        [-1, 1].forEach(s => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.7, 10), orange);
            leg.position.set(s * 0.38, -1.2, 0.1);
            chick.add(leg);
            [-1, 0, 1].forEach(t => {
                const toe = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.06, 0.34), orange);
                toe.position.set(s * 0.38 + t * 0.1, -1.54, 0.2);
                toe.rotation.y = t * 0.45;
                chick.add(toe);
            });
        });

        // Bayangan di lantai
        const shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.16 }));
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = -1.57;
        shadow.scale.set(1.1, 0.7, 1);
        scene.add(shadow);

        // Animasi
        const clock = new THREE.Clock();
        let px = 0, hopP = -1, flap = 0, yaw = -0.55, visible = true;
        window.addEventListener("pointermove", e => { px = (e.clientX / window.innerWidth) * 2 - 1; }, { passive: true });
        box.addEventListener("pointerdown", () => {
            hopP = 0;
            flap = 1;
            const r = box.getBoundingClientRect();
            floatText(r.left + r.width / 2 - 24, r.top + 10, pick(["Kluk kluk! 🐥", "Kukuruyuk! 🐓", "Halo! 👋"]));
        });
        if ("IntersectionObserver" in window) {
            new IntersectionObserver(en => { visible = en[0].isIntersecting; }).observe(box);
        }

        function update(t, dt) {
            const peck = Math.pow(Math.max(0, Math.sin(t * 1.5)), 16);
            let hopY = 0;
            if (hopP >= 0) {
                hopP += dt * 1.7;
                if (hopP >= 1) hopP = -1; else hopY = Math.sin(hopP * Math.PI) * 0.85;
            }
            flap = Math.max(0, flap - dt * 0.7);
            chick.position.y = hopY + Math.sin(t * 2.2) * 0.03;
            bodyG.scale.y = 1 + Math.sin(t * 2.2) * 0.014;
            yaw += ((-0.55 + px * 0.45) - yaw) * Math.min(1, dt * 3);
            chick.rotation.y = yaw;
            neck.rotation.x = peck * 0.8 + (hopP >= 0 ? -0.25 * Math.sin(hopP * Math.PI) : 0) + Math.sin(t * 1.1) * 0.03;
            const fl = flap > 0 ? (0.5 + 0.5 * Math.sin(t * 34)) * flap : 0;
            const wa = 0.14 + Math.sin(t * 2.5) * 0.02 + fl * 0.9;
            wings[0].rotation.z = wa;
            wings[1].rotation.z = -wa;
            tail.rotation.y = Math.sin(t * 2.6) * 0.12;
            const bl = (t % 3.9) < 0.13 ? 0.12 : 1;
            eyes[0].scale.y = bl;
            eyes[1].scale.y = bl;
        }

        if (RM) {
            update(0, 0);
            renderer.render(scene, camera);
            return;
        }
        (function frame() {
            requestAnimationFrame(frame);
            if (!visible || document.hidden) return;
            const dt = Math.min(0.05, clock.getDelta());
            update(clock.elapsedTime, dt);
            renderer.render(scene, camera);
        })();
    }

    function initHero() {
        const grid = $(".hero-grid");
        if (!grid) return;
        heroHeadline(grid);
        heroLeaves(grid);
        chicken3D(grid);
    }

    /* ---------------------------------------------------------
       4. Maskot ayam interaktif (jalan, lompat, menyapa, klik)
       --------------------------------------------------------- */
    const TIPS = {
        "index.html": "Halo! Yuk intip suhu kandang di bagian bawah 🌡️",
        "produk.html": "Cari telur omega-3? Pakai filter Telur Organik ya 🥚",
        "detail.html": "Stoknya terbatas lho, jangan kelamaan mikir 😄",
        "checkout.html": "Belanja Rp 100 rb ke atas gratis ongkir! 🚚",
        "menu.html": "Bingung masak apa hari ini? Aku bantu cari ide 🍳",
        "quiz.html": "Tantang Si Jago! Kamu pasti bisa 🧠",
        "game.html": "Tangkap telur segar, hindari yang busuk! 🥚",
        "reward.html": "Roda keberuntungan bisa diputar seminggu sekali 🎡"
    };
    const CHAT = [
        "Kluk kluk! 🐔", "Halo, sahabat peternak!", "Sudah cek sensor kandang hari ini?",
        "Kluuuk! Geli ih 😆", "Ayo belanja yang segar-segar!", "Jangan lupa minum air putih 💧",
        "Aku jaga kandang, kamu jaga dapur 👩‍🍳"
    ];

    const Mascot = (function () {
        const root = document.createElement("div");
        root.className = "sf-mascot";
        root.innerHTML =
            '<div class="sf-bubble" role="status" aria-live="polite"></div>' +
            '<div class="sf-mc-lift"><button type="button" class="sf-mc-btn" aria-label="Maskot ayam Farm Smart. Klik untuk menyapa">' +
            '<span class="sf-mc-flip">' + chickenSVG("") + '</span></button></div>' +
            '<button type="button" class="sf-mc-hide" aria-label="Sembunyikan maskot" title="Sembunyikan maskot">×</button>';
        document.body.appendChild(root);

        const egg = document.createElement("button");
        egg.type = "button";
        egg.className = "sf-mc-egg";
        egg.setAttribute("aria-label", "Panggil maskot ayam");
        egg.title = "Panggil maskot";
        egg.textContent = "🥚";
        document.body.appendChild(egg);

        const bubble = $(".sf-bubble", root);
        const lift = $(".sf-mc-lift", root);
        const btn = $(".sf-mc-btn", root);
        const flip = $(".sf-mc-flip", root);
        const svg = $("svg", root);
        const calm = PAGE === "game.html"; // di halaman game maskot tidak keliling sendiri

        let x = parseFloat(store.get("sf_mx", true));
        if (!isFinite(x)) x = 16;
        let dir = 1, target = null, speed = 60, raf = 0, lastT = 0, onArrive = null;
        let busy = false, hidden = store.get("sf_mascot_off") === "1", danceRun = false;
        let thinkT = 0, bubbleT = 0, clicks = [], actIdx = Math.floor(Math.random() * 6);

        const maxX = () => Math.max(0, window.innerWidth - root.offsetWidth - 4);
        function setX(v) {
            x = Math.max(0, Math.min(maxX(), v));
            root.style.transform = "translate3d(" + x + "px,0,0)";
        }
        function setDir(d) {
            dir = d;
            flip.style.transform = d < 0 ? "scaleX(-1)" : "";
        }
        const centerOf = () => { const r = root.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top }; };

        function say(text, ms) {
            clearTimeout(bubbleT);
            bubble.textContent = text;
            bubble.classList.remove("align-left", "align-right");
            if (x < 70) bubble.classList.add("align-left");
            else if (x > window.innerWidth - root.offsetWidth - 70) bubble.classList.add("align-right");
            bubble.classList.add("show");
            bubbleT = setTimeout(() => bubble.classList.remove("show"), ms || 3600);
        }
        function playClass(el, cls, ms) {
            if (RM) return;
            el.classList.remove(cls);
            void el.offsetWidth;
            el.classList.add(cls);
            setTimeout(() => el.classList.remove(cls), ms);
        }
        const jump = () => playClass(lift, "jump", 720);
        const wave = () => playClass(root, "wave", 2100);
        const peckAnim = () => playClass(root, "peck", 1700);
        const spin = () => playClass(svg, "spin", 820);

        // Berjalan
        function stopWalk() {
            target = null;
            onArrive = null;
            root.classList.remove("walk");
        }
        function walkTo(tx, sp, done) {
            if (RM) { if (done) done(); return; }
            target = Math.max(0, Math.min(maxX(), tx));
            speed = sp || 60;
            onArrive = done || null;
            setDir(target >= x ? 1 : -1);
            root.classList.add("walk");
            if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(step); }
        }
        function step(now) {
            const dt = Math.min(0.05, (now - lastT) / 1000);
            lastT = now;
            if (target == null) { raf = 0; return; }
            const d = target - x, mv = speed * dt;
            if (Math.abs(d) <= mv) {
                setX(target);
                target = null;
                raf = 0;
                root.classList.remove("walk");
                const cb = onArrive;
                onArrive = null;
                if (cb) cb();
                return;
            }
            setX(x + Math.sign(d) * mv);
            raf = requestAnimationFrame(step);
        }

        // "Otak" maskot: berjalan, melompat, mematuk secara acak
        function schedule() {
            clearTimeout(thinkT);
            thinkT = setTimeout(think, rand(3500, 7500));
        }
        function think() {
            if (busy || hidden || document.hidden || target != null || calm || RM) return schedule();
            const r = Math.random();
            if (r < 0.55) walkTo(x + rand(120, 360) * (Math.random() < 0.5 ? -1 : 1), rand(48, 70));
            else if (r < 0.72) jump();
            else if (r < 0.88) peckAnim();
            else wave();
            schedule();
        }

        // Reaksi klik
        function layEgg() {
            const c = centerOf();
            jump();
            say("Satu telur virtual untukmu! 🥚", 2800);
            if (!RM) {
                const s = document.createElement("span");
                s.textContent = "🥚";
                layer().appendChild(s);
                const x0 = c.x - 10, y0 = c.y + 30;
                const a = s.animate([
                    { transform: "translate(" + x0 + "px," + y0 + "px)", opacity: 1 },
                    { transform: "translate(" + (x0 + 26 * dir) + "px," + (y0 + 30) + "px)", opacity: 1, offset: 0.55 },
                    { transform: "translate(" + (x0 + 34 * dir) + "px," + (y0 + 14) + "px)", opacity: 1, offset: 0.75 },
                    { transform: "translate(" + (x0 + 40 * dir) + "px," + (y0 + 34) + "px)", opacity: 0 }
                ], { duration: 1600, easing: "ease-in-out", fill: "forwards" });
                a.onfinish = () => s.remove();
            }
        }
        const ACTS = [
            () => { wave(); say(pick(CHAT)); },
            () => { jump(); say(pick(CHAT)); },
            () => { spin(); say("Wheee! 🌀", 2400); },
            () => { const c = centerOf(); jump(); burst(["❤️", "💚", "💛"], c.x, c.y + 10, 7, 70); say("Kluk kluk, makasih! 💚", 2600); },
            () => { peckAnim(); say("Nyam, cari biji-bijian 🌾", 2800); },
            layEgg
        ];
        function dizzy() {
            const c = centerOf();
            playClass(lift, "dizzy", 1900);
            burst(["💫", "⭐"], c.x, c.y, 6, 50);
            say("Pusing... kluk... 😵‍💫", 2600);
        }
        btn.addEventListener("click", () => {
            if (danceRun) { say("Lagi asyik menari! 💃", 1800); return; }
            stopWalk();
            const now = performance.now();
            clicks = clicks.filter(t => now - t < 2600);
            clicks.push(now);
            if (clicks.length >= 6) { clicks = []; dizzy(); return; }
            actIdx = (actIdx + 1) % ACTS.length;
            ACTS[actIdx]();
            if (!busy) { clearTimeout(thinkT); thinkT = setTimeout(think, 5000); }
        });
        root.addEventListener("pointerenter", e => {
            if (e.pointerType === "mouse" && target != null && !busy) { stopWalk(); wave(); }
        });

        // Mata mengikuti kursor
        if (!COARSE) {
            let ticking = false, px = 0, py = 0;
            window.addEventListener("pointermove", e => {
                px = e.clientX;
                py = e.clientY;
                if (ticking) return;
                ticking = true;
                requestAnimationFrame(() => {
                    ticking = false;
                    if (hidden) return;
                    const r = btn.getBoundingClientRect();
                    const dx = px - (r.left + r.width * 0.74), dy = py - (r.top + r.height * 0.28);
                    const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 220);
                    let ex = (dx / d) * 2.4 * k;
                    const ey = (dy / d) * 2.0 * k;
                    if (dir < 0) ex = -ex;
                    root.style.setProperty("--ex", ex.toFixed(2) + "px");
                    root.style.setProperty("--ey", ey.toFixed(2) + "px");
                });
            }, { passive: true });
        }

        // Sembunyikan / panggil maskot
        function hide(persist) {
            hidden = true;
            stopWalk();
            root.style.display = "none";
            egg.style.display = "block";
            if (persist) store.set("sf_mascot_off", "1");
        }
        function show(temp) {
            hidden = false;
            root.style.display = "";
            egg.style.display = "none";
            if (!temp) store.del("sf_mascot_off");
        }
        $(".sf-mc-hide", root).addEventListener("click", () => hide(true));
        egg.addEventListener("click", () => {
            show(false);
            setX(x);
            jump();
            say("Halo lagi! Aku kembali 🐔", 2600);
            schedule();
        });

        // Chicken dance
        function dance(msg) {
            if (RM) { say(msg || "Yeay, selamat! 🎉", 4500); return; }
            if (danceRun) return;
            danceRun = true;
            const wasHidden = hidden;
            if (hidden) show(true);
            stopWalk();
            busy = true;
            clearTimeout(thinkT);
            const home = x;
            const bigW = window.innerWidth <= 700 ? 104 : 132;

            walkTo((window.innerWidth - bigW) / 2, 340, start);

            function start() {
                setDir(1);
                root.classList.add("big", "dance");
                say(msg || "Yeay, kamu berhasil! Ayo menari! 🕺", 5200);
                rain(["🎉", "🎊", "⭐", "✨"], 28);
                const iv = setInterval(() => {
                    const c = centerOf();
                    burst(["♪", "♫", "🎵", "✨"], c.x + rand(-50, 50), c.y + 10, 2, 70);
                }, 300);
                setTimeout(spin, 2600);
                setTimeout(() => {
                    clearInterval(iv);
                    root.classList.remove("dance", "big");
                    walkTo(home, 150, () => {
                        busy = false;
                        danceRun = false;
                        if (wasHidden) hide(false);
                        schedule();
                    });
                }, 6200);
            }
        }

        // Bereaksi saat barang masuk keranjang
        const badges = document.querySelectorAll(".cart-badge");
        if (badges.length && "MutationObserver" in window) {
            const readCount = () => parseInt(badges[0].textContent, 10) || 0;
            let last = readCount();
            const born = Date.now();
            const mo = new MutationObserver(() => {
                const c = readCount();
                if (Date.now() - born > 1500 && c > last && !busy && !hidden) {
                    stopWalk();
                    jump();
                    const p = centerOf();
                    burst(["🥚", "🛒"], p.x, p.y + 10, 4, 50);
                    say(pick(["Masuk keranjang! 🛒", "Pilihan bagus, segar-segar! 🐔", "Siap diantar dingin-dingin ❄️"]), 2600);
                }
                last = c;
            });
            badges.forEach(b => mo.observe(b, { childList: true, characterData: true, subtree: true }));
        }

        // Awal
        setX(x);
        setDir(1);
        window.addEventListener("resize", () => setX(x));
        window.addEventListener("pagehide", () => store.set("sf_mx", String(x), true));
        if (hidden) { root.style.display = "none"; egg.style.display = "block"; }
        else {
            setTimeout(() => {
                if (hidden || busy) return;
                wave();
                const first = !store.get("sf_greeted", true);
                store.set("sf_greeted", "1", true);
                say(first ? "Halo! Aku Kluk, maskot Farm Smart 🐔 Klik aku ya!" : (TIPS[PAGE] || TIPS["index.html"]), 4200);
            }, 1700);
            schedule();
        }

        return { say, jump, wave, dance, burst, busy: () => busy };
    })();

    window.SFMascot = { say: Mascot.say, jump: Mascot.jump, wave: Mascot.wave, dance: Mascot.dance };

    /* ---------------------------------------------------------
       5. Peekaboo: ayam mengintip saat pengunjung diam
       --------------------------------------------------------- */
    function initPeek() {
        if (RM) return;
        const IDLE = 9000, GAP = 15000;
        let last = Date.now(), nextOk = 0, peeking = false, hideT = 0, textT = 0;

        const el = document.createElement("div");
        el.className = "sf-peek";
        el.setAttribute("aria-hidden", "true");
        el.innerHTML = '<div class="sf-peek-in">' + chickenSVG("") + "</div>";
        document.body.appendChild(el);

        function hidePeek(quick) {
            clearTimeout(hideT);
            clearTimeout(textT);
            if (!peeking) return;
            peeking = false;
            el.classList.toggle("quick", !!quick);
            el.classList.remove("on");
            nextOk = Date.now() + GAP;
        }
        function activity(e) {
            if (e && e.target && e.target.closest && e.target.closest(".sf-peek")) return;
            last = Date.now();
            if (peeking) hidePeek(true);
        }
        ["pointermove", "pointerdown", "keydown", "scroll", "touchstart", "wheel"].forEach(ev =>
            window.addEventListener(ev, activity, { passive: true, capture: true }));

        function showPeek() {
            const edges = COARSE ? ["bottom", "left"] : ["bottom", "bottom", "left", "right"];
            const edge = pick(edges), W = window.innerWidth, H = window.innerHeight;
            el.className = "sf-peek edge-" + edge;
            el.style.cssText = "";
            let tx, ty;
            if (edge === "bottom") {
                tx = rand(W * 0.3, Math.max(W * 0.3 + 1, W * 0.75 - 110));
                el.style.left = tx + "px";
                el.style.bottom = "0";
                ty = H - 90;
            } else {
                // Tepi kanan dijauhkan dari tombol chat (Tanya AI) dan tombol kembali ke atas
                const yMax = edge === "right" ? H - 290 : H - 150;
                const y = rand(H * 0.2, Math.max(H * 0.2 + 1, yMax));
                el.style.transformOrigin = "0 0";
                if (edge === "left") {
                    el.style.left = "78px";
                    el.style.top = y + "px";
                    el.style.transform = "rotate(90deg)";
                    tx = 90; ty = y + 30;
                } else {
                    el.style.left = (W - 78) + "px";
                    el.style.top = (y + 110) + "px";
                    el.style.transform = "rotate(-90deg)";
                    tx = W - 190; ty = y + 30;
                }
            }
            void el.offsetWidth;
            el.classList.add("on");
            peeking = true;
            textT = setTimeout(() => { if (peeking) floatText(tx, ty - 10, "Peekaboo! 👀"); }, 1900);
            hideT = setTimeout(() => hidePeek(false), 5200);
        }

        el.addEventListener("click", () => {
            if (!peeking) return;
            const r = el.getBoundingClientRect();
            burst(["🪶", "✨", "🥚"], r.left + r.width / 2, r.top + r.height / 2, 7, 60);
            floatText(r.left + r.width / 2 - 36, r.top - 6, "Ketahuan! 🙈");
            hidePeek(false);
        });

        setInterval(() => {
            if (peeking || document.hidden || Mascot.busy()) return;
            const now = Date.now();
            if (now - last > IDLE && now > nextOk) showPeek();
        }, 1000);
    }

    /* ---------------------------------------------------------
       3. Ventilasi: kipas berputar saat status aktif
       --------------------------------------------------------- */
    function bladesSVG() {
        let s = "";
        for (let i = 0; i < 5; i++) {
            s += '<path d="M50 50C38 36 40 14 56 12C66 26 62 40 50 50Z" transform="rotate(' + (i * 72) + ' 50 50)"/>';
        }
        return s;
    }

    function initVent() {
        const banner = $("#iot-section");
        const unit = $("#vent-unit");

        const readFan = () => {
            try { return !!JSON.parse(store.get("smartfarm_iot")).fan; } catch (e) { return false; }
        };
        const isOn = () => (banner ? banner.classList.contains("fan-on") : readFan());

        // Kipas mini di top bar (semua halaman)
        let top = null;
        const topLeft = $(".top-bar-left");
        if (topLeft) {
            top = document.createElement("span");
            top.className = "top-vent";
            top.innerHTML = 'Ventilasi: <svg class="mini-fan" viewBox="0 0 100 100" aria-hidden="true"><g class="mf-b">' + bladesSVG() +
                '</g><circle cx="50" cy="50" r="8" fill="#E5E7EB"/></svg> <strong>Standby</strong>';
            topLeft.appendChild(top);
        }

        // Kipas besar di panel IoT (beranda)
        let blades = null, blur = null, rpmEl = null, stateEl = null;
        let omega = 0, targetW = 0, ang = 0, raf = 0, lt = 0, lastText = "";
        const MAXW = 1100; // derajat per detik

        if (unit) {
            blades = $("#vent-blades");
            blur = $("#vent-blur");
            rpmEl = $("#vent-rpm");
            stateEl = $("#vent-state");
        }
        function paint() {
            if (!unit) return;
            blades.setAttribute("transform", "rotate(" + ang.toFixed(1) + " 50 50)");
            blur.style.opacity = (omega / MAXW * 0.55).toFixed(2);
            rpmEl.textContent = Math.round(omega / MAXW * 1450).toLocaleString("id-ID") + " RPM";
            const txt = targetW > 0 ? (omega < MAXW * 0.9 ? "Kipas mulai berputar..." : "Aktif, membuang udara panas")
                : (omega > 20 ? "Melambat..." : "Standby");
            if (txt !== lastText) { lastText = txt; stateEl.textContent = txt; }
        }
        function loop(now) {
            const dt = Math.min(0.05, (now - lt) / 1000);
            lt = now;
            const k = targetW > omega ? 1.4 : 0.55; // naik cepat, melambat pelan (inersia)
            omega += (targetW - omega) * Math.min(1, dt * k);
            if (targetW === 0 && omega < 3) { omega = 0; paint(); raf = 0; return; }
            ang = (ang + omega * dt) % 360;
            paint();
            raf = requestAnimationFrame(loop);
        }

        let prev = null;
        function sync() {
            const on = isOn();
            if (top) {
                top.classList.toggle("on", on);
                $("strong", top).textContent = on ? "Aktif" : "Standby";
            }
            if (unit) {
                unit.classList.toggle("on", on);
                targetW = on ? MAXW : 0;
                if (RM) {
                    omega = on ? MAXW : 0;
                    paint();
                } else if (!raf) {
                    lt = performance.now();
                    raf = requestAnimationFrame(loop);
                }
            }
            if (prev !== null && prev !== on) {
                Mascot.say(on ? "Ahh, sejuk! Kipas ventilasi menyala 🌀" : "Kipas dimatikan. Suhu tetap kupantau ya 👀", 3200);
            }
            prev = on;
        }

        sync();
        if (banner && "MutationObserver" in window) {
            new MutationObserver(sync).observe(banner, { attributes: true, attributeFilter: ["class"] });
        }
        window.addEventListener("storage", e => { if (e.key === "smartfarm_iot") sync(); });
    }

    /* ---------------------------------------------------------
       Mulai
       --------------------------------------------------------- */
    function start() {
        initTransition();
        initHero();
        initVent();
        initPeek();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
