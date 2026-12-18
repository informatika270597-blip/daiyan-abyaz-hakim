/* =========================================================
   Farm Smart Rewards (simulasi, data di localStorage: smartfarm_rewards)
   - Shopping Rewards : Rp1.000 belanja = 1 poin, poin ditukar voucher
   - Surprise Box     : kotak misteri setelah pesanan dibuat
   - Lucky Spin       : roda hadiah, 1x per 7 hari
   Dimuat SETELAH app.js di setiap halaman.
   ========================================================= */
   (function () {
    "use strict";

    const KEY = "smartfarm_rewards";
    const WEEK = 7 * 24 * 60 * 60 * 1000;
    const $ = id => document.getElementById(id);
    const money = n => (typeof formatRp === "function" ? formatRp(n) : "Rp " + n.toLocaleString("id-ID"));
    const toast = m => { if (typeof showToast === "function") showToast(m); };
    const esc = s => (typeof escapeHtml === "function" ? escapeHtml(s) : String(s));
    const pick = a => a[Math.floor(Math.random() * a.length)];
    const rid = () => Math.random().toString(36).slice(2, 8).toUpperCase();

    /* ---------- Katalog ---------- */
    const VOUCHERS = {
        d5:   { label: "Diskon 5%",          kind: "pct",  value: 5,     min: 0,     max: 25000, cost: 100, icon: "🏷️" },
        d10:  { label: "Diskon 10%",         kind: "pct",  value: 10,    min: 50000, max: 25000, cost: 200, icon: "🏷️" },
        ship: { label: "Gratis Ongkir",      kind: "ship",              min: 0,                   cost: 75,  icon: "🚚" },
        rp5:  { label: "Voucher Rp5.000",    kind: "rp",   value: 5000,  min: 30000,               cost: 60,  icon: "🎟️" },
        rp15: { label: "Voucher Rp15.000",   kind: "rp",   value: 15000, min: 75000,               cost: 250, icon: "🎟️" }
    };
    const SHOP_ORDER = ["ship", "rp5", "d5", "d10", "rp15"];

    const BADGES = [
        { id: "baru",     i: "🐣", n: "Pelanggan Baru",   d: "Selesaikan pesanan pertama" },
        { id: "setia",    i: "🌟", n: "Pelanggan Setia",  d: "Selesaikan 3 pesanan" },
        { id: "sultan",   i: "👑", n: "Sultan Farm Smart", d: "Kumpulkan total 500 poin" },
        { id: "pencinta", i: "🍗", n: "Pencinta Ayam",    d: "Hadiah Kotak Misteri" },
        { id: "kolektor", i: "🥚", n: "Kolektor Telur",   d: "Hadiah Kotak Misteri" },
        { id: "pemburu",  i: "🎯", n: "Pemburu Diskon",   d: "Hadiah Kotak Misteri" }
    ];
    const GIFTS = [
        { id: "topi",   i: "🎩", n: "Topi Jago Keren" },
        { id: "anak",   i: "🐥", n: "Anak Ayam Emas" },
        { id: "bunga",  i: "🌻", n: "Bunga Matahari Kandang" },
        { id: "piala",  i: "🏆", n: "Piala Peternak Teladan" },
        { id: "telur",  i: "🥚", n: "Telur Emas Virtual" },
        { id: "jagung", i: "🌽", n: "Jagung Premium Virtual" }
    ];
    const TIERS = [
        { n: "Bronze", i: "🥉", from: 0 },
        { n: "Silver", i: "🥈", from: 200 },
        { n: "Gold",   i: "🥇", from: 500 }
    ];
    const SEGMENTS = [
        { t: "Diskon 5%",     c: "#34D399", type: "v", key: "d5",   w: 22 },
        { t: "Bonus 25 Poin", c: "#FBBF24", type: "p", n: 25,       w: 22 },
        { t: "Gratis Ongkir", c: "#60A5FA", type: "v", key: "ship", w: 18 },
        { t: "Diskon 10%",    c: "#F97316", type: "v", key: "d10",  w: 8 },
        { t: "Coba Lagi",     c: "#CBD5E1", type: "n",              w: 20 },
        { t: "Bonus 50 Poin", c: "#A78BFA", type: "p", n: 50,       w: 10 }
    ];

    /* ---------- State ---------- */
    function load() {
        let s = null;
        try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* abaikan */ }
        if (!s || typeof s !== "object") s = {};
        return {
            points: +s.points || 0,
            lifetime: +s.lifetime || 0,
            orders: +s.orders || 0,
            vouchers: Array.isArray(s.vouchers) ? s.vouchers : [],
            badges: Array.isArray(s.badges) ? s.badges : [],
            gifts: Array.isArray(s.gifts) ? s.gifts : [],
            boxes: Array.isArray(s.boxes) ? s.boxes : [],
            history: Array.isArray(s.history) ? s.history : [],
            lastSpin: +s.lastSpin || 0,
            applied: s.applied || null
        };
    }
    function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* abaikan */ } }

    function addPoints(s, n, text) {
        s.points += n;
        if (n > 0) s.lifetime += n;
        s.history.unshift({ t: new Date().toISOString(), text, pts: n });
        s.history = s.history.slice(0, 30);
    }
    function addVoucher(s, key, src) {
        const v = { id: "v" + Date.now().toString(36) + rid(), code: "SF-" + rid(), key, src, at: new Date().toISOString(), used: false };
        s.vouchers.unshift(v);
        return v;
    }
    function giveBadge(s, id) {
        if (s.badges.includes(id)) return null;
        s.badges.push(id);
        return BADGES.find(b => b.id === id);
    }
    function checkAutoBadges(s) {
        const got = [];
        if (s.orders >= 1) got.push(giveBadge(s, "baru"));
        if (s.orders >= 3) got.push(giveBadge(s, "setia"));
        if (s.lifetime >= 500) got.push(giveBadge(s, "sultan"));
        return got.filter(Boolean);
    }
    const tierOf = pts => TIERS.reduce((t, x) => (pts >= x.from ? x : t), TIERS[0]);
    const unusedVouchers = s => s.vouchers.filter(v => !v.used);
    const vMin = d => (d.min ? ` · min. belanja ${money(d.min)}` : "");
    const vDesc = key => {
        const d = VOUCHERS[key];
        if (d.kind === "pct") return `Potongan ${d.value}% dari subtotal (maks. ${money(d.max)})${vMin(d)}`;
        if (d.kind === "rp") return `Potongan ${money(d.value)}${vMin(d)}`;
        return `Ongkos kirim cold-chain jadi gratis${vMin(d)}`;
    };
    function weighted(list) {
        let r = Math.random() * list.reduce((a, x) => a + x.w, 0);
        for (const x of list) { r -= x.w; if (r <= 0) return x; }
        return list[list.length - 1];
    }
    function confetti() { if (typeof launchConfetti === "function") launchConfetti(); }

    /* ---------- Kotak Misteri ---------- */
    function openBox(boxId) {
        const s = load();
        const idx = s.boxes.findIndex(b => b.id === boxId);
        if (idx < 0) return null;
        s.boxes.splice(idx, 1);
        const kind = weighted([{ k: "poin", w: 35 }, { k: "voucher", w: 25 }, { k: "badge", w: 20 }, { k: "gift", w: 20 }]).k;
        let res;
        if (kind === "badge") {
            const left = BADGES.filter(b => !["baru", "setia", "sultan"].includes(b.id) && !s.badges.includes(b.id));
            if (left.length) {
                const b = pick(left); giveBadge(s, b.id);
                res = { icon: b.i, title: "Badge Pelanggan: " + b.n, desc: "Badge baru masuk ke koleksimu!" };
                s.history.unshift({ t: new Date().toISOString(), text: "Kotak Misteri: badge " + b.n, pts: 0 });
            }
        } else if (kind === "gift") {
            const g = pick(GIFTS);
            if (s.gifts.includes(g.id)) {
                addPoints(s, 15, "Kotak Misteri: hadiah ganda " + g.n + " jadi poin");
                res = { icon: g.i, title: g.n + " (sudah punya)", desc: "Hadiah ganda otomatis dikonversi menjadi +15 poin." };
            } else {
                s.gifts.push(g.id);
                res = { icon: g.i, title: "Hadiah Virtual: " + g.n, desc: "Hadiah kejutan masuk ke koleksi virtualmu!" };
                s.history.unshift({ t: new Date().toISOString(), text: "Kotak Misteri: hadiah virtual " + g.n, pts: 0 });
            }
        } else if (kind === "voucher") {
            const key = weighted([{ k: "d5", w: 40 }, { k: "rp5", w: 25 }, { k: "ship", w: 25 }, { k: "d10", w: 10 }]).k;
            addVoucher(s, key, "Kotak Misteri");
            res = { icon: VOUCHERS[key].icon, title: "Voucher " + VOUCHERS[key].label, desc: "Voucher belanja sudah masuk ke \"Voucher Saya\"." };
            s.history.unshift({ t: new Date().toISOString(), text: "Kotak Misteri: voucher " + VOUCHERS[key].label, pts: 0 });
        }
        if (!res) {
            const n = pick([10, 20, 30, 50]);
            addPoints(s, n, "Kotak Misteri: bonus poin");
            res = { icon: "⭐", title: "Bonus " + n + " Poin", desc: "Poin langsung ditambahkan ke saldomu." };
        }
        const nb = checkAutoBadges(s);
        save(s);
        if (nb.length) res.desc += " 🏅 Badge baru: " + nb.map(b => b.n).join(", ") + ".";
        refreshNavBadge();
        return res;
    }

    /* ---------- Tombol 🎁 di navbar (semua halaman) ---------- */
    function spinReady(s) { return Date.now() - s.lastSpin >= WEEK; }
    function refreshNavBadge() {
        const b = document.querySelector("#rewards-nav-btn .orders-badge");
        if (!b) return;
        const s = load();
        const n = s.boxes.length + (spinReady(s) ? 1 : 0);
        b.textContent = n; b.hidden = n === 0;
        const a = $("rewards-nav-btn");
        if (a) a.title = `Farm Smart Rewards · ${s.points} poin`;
    }
    function initNav() {
        const actions = document.querySelector(".nav-actions");
        if (!actions || $("rewards-nav-btn")) return;
        const a = document.createElement("a");
        a.id = "rewards-nav-btn";
        a.href = "reward.html";
        a.className = "cart-icon-btn orders-nav-btn";
        a.setAttribute("aria-label", "Farm Smart Rewards");
        a.innerHTML = `🎁 <span class="orders-badge" hidden>0</span>`;
        actions.insertBefore(a, actions.querySelector(".cart-icon-btn"));
        refreshNavBadge();
    }

    /* ---------- Integrasi Checkout ---------- */
    const onCheckout = () => !!$("co-total");

    if (typeof calcTotals === "function") {
        const origCalc = window.calcTotals;
        window.calcTotals = function (cart) {
            const t = origCalc(cart);
            if (!onCheckout() || t.subtotal === 0) return t;
            const s = load();
            const v = s.vouchers.find(x => x.id === s.applied && !x.used);
            const d = v && VOUCHERS[v.key];
            if (!d || t.subtotal < d.min) return t;
            if (d.kind === "ship" && t.shipping === 0) return t;
            let discount = 0, shipping = t.shipping;
            if (d.kind === "pct") discount = Math.min(Math.round(t.subtotal * d.value / 100), d.max);
            else if (d.kind === "rp") discount = Math.min(d.value, t.subtotal);
            else shipping = 0;
            return { subtotal: t.subtotal, shipping, discount, total: t.subtotal - discount + shipping, voucher: v, voucherLabel: d.label };
        };
    }

    function ensureCheckoutUi() {
        if (!onCheckout() || $("rw-co")) return;
        const sub = $("co-subtotal");
        const shipLine = $("co-shipping") && $("co-shipping").closest(".calc-line");
        const wrap = sub && sub.closest(".calc-line") && sub.closest(".calc-line").parentElement;
        if (!wrap || !shipLine) return;
        const box = document.createElement("div");
        box.id = "rw-co";
        box.className = "rw-co";
        box.innerHTML = `<div class="rw-co-head"><strong>🎁 Voucher & Poin Reward</strong><a href="reward.html">Kelola</a></div>
            <select id="rw-co-select" aria-label="Pilih voucher"></select>
            <small id="rw-co-note"></small>`;
        wrap.parentElement.insertBefore(box, wrap);
        const line = document.createElement("div");
        line.className = "calc-line";
        line.id = "rw-discount-line";
        line.hidden = true;
        line.innerHTML = `<span id="rw-discount-label">Diskon Voucher</span><strong id="rw-discount-val" style="color: var(--emerald-600);">-Rp 0</strong>`;
        shipLine.parentElement.insertBefore(line, shipLine);
        $("rw-co-select").addEventListener("change", e => {
            const s = load(); s.applied = e.target.value || null; save(s);
            if (typeof renderCheckout === "function") renderCheckout();
        });
    }
    function updateCheckoutUi() {
        ensureCheckoutUi();
        const sel = $("rw-co-select");
        if (!sel) return;
        const s = load();
        const list = unusedVouchers(s);
        if (s.applied && !list.some(v => v.id === s.applied)) { s.applied = null; save(s); }
        sel.innerHTML = `<option value="">${list.length ? "Tanpa voucher" : "Belum ada voucher"}</option>` +
            list.map(v => `<option value="${v.id}"${v.id === s.applied ? " selected" : ""}>${VOUCHERS[v.key].icon} ${esc(VOUCHERS[v.key].label)} (${v.code})</option>`).join("");
        sel.disabled = !list.length;
        const cart = typeof getCart === "function" ? getCart() : [];
        const t = window.calcTotals(cart);
        const note = $("rw-co-note");
        const line = $("rw-discount-line");
        const applied = list.find(v => v.id === s.applied);
        let msg = "";
        if (applied && t.subtotal > 0 && !t.voucher) {
            const ad = VOUCHERS[applied.key];
            msg = t.subtotal < ad.min
                ? `<span class="rw-warn">⚠️ Voucher ini butuh belanja minimal ${money(ad.min)}.</span> `
                : `<span class="rw-warn">ℹ️ Ongkir pesanan ini sudah gratis, voucher tidak dipakai.</span> `;
        }
        if (t.total > 0) msg += `Pesanan ini memberi kamu <strong>+${Math.floor(t.total / 1000)} poin</strong> (Rp1.000 = 1 poin). Saldo: ${s.points} poin.`;
        else msg += `Saldo poin: ${s.points}. ${list.length ? "" : "Tukar poin atau putar Lucky Spin untuk dapat voucher."}`;
        note.innerHTML = msg;
        if (t.voucher && t.discount > 0) {
            line.hidden = false;
            $("rw-discount-label").textContent = "Voucher " + t.voucherLabel;
            $("rw-discount-val").textContent = "-" + money(t.discount);
        } else line.hidden = true;
        if (t.voucher && t.discount === 0) {
            const shipEl = $("co-shipping");
            if (shipEl) shipEl.textContent = "GRATIS (Voucher)";
        }
    }
    if (typeof renderCheckout === "function") {
        const origRender = window.renderCheckout;
        window.renderCheckout = function () {
            const r = origRender.apply(this, arguments);
            updateCheckoutUi();
            return r;
        };
    }
    if (typeof buildWhatsAppUrl === "function") {
        const origWA = window.buildWhatsAppUrl;
        window.buildWhatsAppUrl = function (data, cart, totals) {
            const url = origWA.apply(this, arguments);
            if (!totals || !totals.voucher) return url;
            try {
                const u = new URL(url);
                let text = u.searchParams.get("text") || "";
                const line = totals.discount > 0 ? `Voucher ${totals.voucherLabel}: -${money(totals.discount)}` : `Voucher ${totals.voucherLabel} dipakai`;
                text = text.replace(/(Subtotal: [^\n]*)/, "$1\n" + line);
                return u.origin + u.pathname + "?text=" + encodeURIComponent(text);
            } catch (e) { return url; }
        };
    }

    function injectModalBox(boxId, pts, s, newBadges) {
        const card = document.querySelector(".modal-backdrop .modal-card");
        if (!card || card.querySelector(".rw-modal")) return;
        const anchor = card.querySelector(".modal-list");
        const el = document.createElement("div");
        el.className = "rw-modal";
        el.innerHTML = `
            <div class="rw-earn"><strong>⭐ +${pts} poin Farm Smart Rewards</strong><span>Saldo poinmu sekarang: ${s.points} poin</span></div>
            ${newBadges.length ? `<p class="rw-newbadge">🏅 Badge baru: ${newBadges.map(b => b.i + " " + esc(b.n)).join(", ")}</p>` : ""}
            <button type="button" class="rw-gift" aria-label="Buka kotak misteri">🎁</button>
            <p class="rw-gift-hint">Ketuk kotak misteri untuk membuka hadiah kejutanmu!</p>
            <div class="rw-result" hidden></div>
            <a class="rw-link" href="reward.html">Lihat semua reward →</a>`;
        anchor.insertAdjacentElement("afterend", el);
        const btn = el.querySelector(".rw-gift");
        btn.addEventListener("click", () => {
            if (btn.dataset.done) return;
            btn.dataset.done = "1";
            btn.classList.add("shake");
            setTimeout(() => {
                const res = openBox(boxId);
                btn.classList.remove("shake");
                btn.classList.add("opened");
                btn.textContent = res ? res.icon : "🎉";
                el.querySelector(".rw-gift-hint").hidden = true;
                const r = el.querySelector(".rw-result");
                r.hidden = false;
                r.innerHTML = res ? `<strong>${esc(res.title)}</strong><span>${esc(res.desc)}</span>` : `<span>Kotak ini sudah dibuka sebelumnya.</span>`;
                confetti();
            }, 750);
        });
    }

    if (typeof handleCheckoutSubmit === "function") {
        const origSubmit = window.handleCheckoutSubmit;
        window.handleCheckoutSubmit = function (e) {
            const before = (getOrders()[0] || {}).id;
            const tot = window.calcTotals(getCart());
            const r = origSubmit.apply(this, arguments);
            const order = getOrders()[0];
            if (order && order.id !== before) {
                const s = load();
                if (tot.voucher) {
                    const v = s.vouchers.find(x => x.id === tot.voucher.id);
                    if (v) { v.used = true; v.usedOn = order.id; }
                    s.applied = null;
                    try {
                        const list = getOrders();
                        list[0].discount = tot.discount || 0;
                        list[0].voucher = tot.voucherLabel;
                        saveOrders(list);
                    } catch (err) { /* abaikan */ }
                }
                const pts = Math.floor(order.total / 1000);
                s.orders += 1;
                if (pts > 0) addPoints(s, pts, "Belanja " + order.id + " (" + money(order.total) + ")");
                const nb = checkAutoBadges(s);
                const boxId = "b" + Date.now().toString(36) + rid();
                s.boxes.push({ id: boxId, orderId: order.id });
                save(s);
                refreshNavBadge();
                injectModalBox(boxId, pts, s, nb);
            }
            return r;
        };
    }

    /* ---------- Halaman reward.html ---------- */
    function fmtDate(iso) {
        const d = new Date(iso);
        return isNaN(d) ? "" : d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    }
    function cooldownText(s) {
        const ms = s.lastSpin + WEEK - Date.now();
        const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
        return d > 0 ? `${d} hari ${h} jam` : h > 0 ? `${h} jam ${m} menit` : `${Math.max(1, m)} menit`;
    }

    function initPage() {
        if (!$("rw-page")) return;
        let rot = 0, spinning = false, boxResult = null, spinMsg = null;

        const canvas = $("rw-wheel-canvas");
        const ctx = canvas.getContext("2d");
        const R = 150, arc = Math.PI * 2 / SEGMENTS.length;
        canvas.width = canvas.height = R * 2;
        SEGMENTS.forEach((sg, i) => {
            const a0 = -Math.PI / 2 + i * arc;
            ctx.beginPath(); ctx.moveTo(R, R); ctx.arc(R, R, R - 3, a0, a0 + arc); ctx.closePath();
            ctx.fillStyle = sg.c; ctx.fill();
            ctx.lineWidth = 3; ctx.strokeStyle = "#fff"; ctx.stroke();
            ctx.save(); ctx.translate(R, R); ctx.rotate(a0 + arc / 2);
            ctx.textAlign = "right"; ctx.fillStyle = "#1E293B"; ctx.font = "800 14px sans-serif";
            ctx.fillText(sg.t, R - 16, 5);
            ctx.restore();
        });
        ctx.beginPath(); ctx.arc(R, R, 22, 0, 6.283); ctx.fillStyle = "#fff"; ctx.fill();
        ctx.font = "22px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("🐔", R, R + 1);

        function render() {
            const s = load();
            const tier = tierOf(s.lifetime), next = TIERS.find(t => t.from > s.lifetime);
            const pct = next ? Math.round((s.lifetime - tier.from) / (next.from - tier.from) * 100) : 100;
            $("rw-summary").innerHTML = `
                <div class="rw-stat rw-stat-main"><small>SALDO POIN</small><strong>${s.points}</strong><span>Rp1.000 belanja = 1 poin</span></div>
                <div class="rw-stat"><small>LEVEL MEMBER</small><strong>${tier.i} ${tier.n}</strong>
                    <div class="rw-bar"><i style="width:${pct}%"></i></div>
                    <span>${next ? `${next.from - s.lifetime} poin lagi ke ${next.i} ${next.n}` : "Level tertinggi tercapai!"}</span></div>
                <div class="rw-stat"><small>VOUCHER AKTIF</small><strong>🎟️ ${unusedVouchers(s).length}</strong><span>Pakai saat checkout</span></div>
                <div class="rw-stat"><small>KOTAK MISTERI</small><strong>🎁 ${s.boxes.length}</strong><span>${s.orders} pesanan selesai</span></div>`;

            const ready = spinReady(s);
            const btn = $("rw-spin-btn");
            btn.disabled = spinning || !ready;
            btn.textContent = spinning ? "Memutar..." : ready ? "🎡 Putar Roda Sekarang!" : "🔒 Sudah diputar minggu ini";
            $("rw-spin-note").innerHTML = spinning ? "" : spinMsg ? spinMsg : ready
                ? "Kamu punya <strong>1 kesempatan</strong> minggu ini. Semoga beruntung!"
                : `Kesempatan berikutnya dalam <strong>${cooldownText(s)}</strong>.`;

            $("rw-shop").innerHTML = SHOP_ORDER.map(k => {
                const d = VOUCHERS[k], ok = s.points >= d.cost;
                return `<div class="rw-item"><div class="rw-item-ico">${d.icon}</div>
                    <div class="rw-item-body"><strong>${d.label}</strong><small>${vDesc(k)}</small></div>
                    <button type="button" class="btn ${ok ? "btn-emerald" : "btn-outline"}" data-redeem="${k}" ${ok ? "" : "disabled"} style="padding:.5rem .9rem;font-size:.8rem;white-space:nowrap">${d.cost} poin</button></div>`;
            }).join("");

            $("rw-boxes").innerHTML = (s.boxes.length
                ? `<div class="rw-boxrow">${s.boxes.map(b => `<button type="button" class="rw-gift rw-gift-sm" data-box="${b.id}" title="Pesanan ${esc(b.orderId)}" aria-label="Buka kotak misteri">🎁</button>`).join("")}</div>
                   <p class="rw-sub">Ketuk kotak untuk membuka hadiahnya!</p>`
                : `<p class="rw-sub">Belum ada kotak misteri. Selesaikan pesanan di <a href="produk.html" style="color:var(--emerald-600);font-weight:700">toko</a> untuk mendapatkannya.</p>`)
                + (boxResult ? `<div class="rw-result"><span class="rw-res-ico">${boxResult.icon}</span><strong>${esc(boxResult.title)}</strong><span>${esc(boxResult.desc)}</span></div>` : "");

            const vs = s.vouchers.slice(0, 20);
            $("rw-vouchers").innerHTML = vs.length ? vs.map(v => {
                const d = VOUCHERS[v.key];
                return `<div class="rw-ticket${v.used ? " used" : ""}"><div class="rw-item-ico">${d.icon}</div>
                    <div class="rw-item-body"><strong>${d.label}</strong><small>${vDesc(v.key)}</small><small>Kode ${v.code} · dari ${esc(v.src)} · ${fmtDate(v.at)}</small></div>
                    <span class="rw-tag">${v.used ? "Terpakai" : "Aktif"}</span></div>`;
            }).join("") + `<a class="btn btn-emerald" href="checkout.html" style="margin-top:.8rem;padding:.6rem 1.2rem;font-size:.82rem">Pakai di Checkout →</a>`
                : `<p class="rw-sub">Belum ada voucher. Tukar poin, putar roda, atau buka kotak misteri.</p>`;

            $("rw-collection").innerHTML = `<h4 class="rw-h">BADGE PELANGGAN</h4><div class="rw-coll">${BADGES.map(b => {
                const own = s.badges.includes(b.id);
                return `<div class="rw-coll-item${own ? "" : " locked"}" title="${esc(b.d)}"><span>${own ? b.i : "🔒"}</span><small>${esc(b.n)}</small></div>`;
            }).join("")}</div>
                <h4 class="rw-h">HADIAH KEJUTAN VIRTUAL</h4><div class="rw-coll">${GIFTS.map(g => {
                const own = s.gifts.includes(g.id);
                return `<div class="rw-coll-item${own ? "" : " locked"}"><span>${own ? g.i : "❔"}</span><small>${own ? esc(g.n) : "Belum didapat"}</small></div>`;
            }).join("")}</div>`;

            $("rw-history").innerHTML = s.history.length ? s.history.slice(0, 12).map(h =>
                `<li><span>${esc(h.text)}<small>${fmtDate(h.t)}</small></span><strong class="${h.pts < 0 ? "neg" : ""}">${h.pts > 0 ? "+" : ""}${h.pts ? h.pts + " poin" : "🎁"}</strong></li>`).join("")
                : `<li><span>Belum ada aktivitas poin.</span></li>`;
            refreshNavBadge();
        }

        $("rw-spin-btn").addEventListener("click", () => {
            const s = load();
            if (spinning || !spinReady(s)) return;
            const idx = SEGMENTS.indexOf(weighted(SEGMENTS)), seg = SEGMENTS[idx];
            // Hasil langsung disimpan agar tidak bisa dicurangi dengan refresh
            s.lastSpin = Date.now();
            let msg;
            if (seg.type === "p") {
                addPoints(s, seg.n, "Lucky Spin: bonus " + seg.n + " poin");
                msg = `🎉 Selamat! Kamu dapat <strong>${seg.t}</strong>. Poin sudah masuk ke saldomu.`;
            } else if (seg.type === "v") {
                addVoucher(s, seg.key, "Lucky Spin");
                s.history.unshift({ t: new Date().toISOString(), text: "Lucky Spin: voucher " + VOUCHERS[seg.key].label, pts: 0 });
                msg = `🎉 Selamat! Kamu dapat voucher <strong>${VOUCHERS[seg.key].label}</strong>. Cek di "Voucher Saya".`;
            } else {
                s.history.unshift({ t: new Date().toISOString(), text: "Lucky Spin: coba lagi", pts: 0 });
                msg = `😅 Belum beruntung kali ini. <strong>Coba lagi</strong> minggu depan ya!`;
            }
            save(s);
            const center = (idx + .5) * (360 / SEGMENTS.length);
            const want = (360 - center + (Math.random() * 40 - 20) + 360) % 360;
            const delta = (want - rot % 360 + 360) % 360;
            rot += 360 * 5 + delta;
            spinning = true; spinMsg = null; render();
            $("rw-wheel").style.transform = `rotate(${rot}deg)`;
            setTimeout(() => {
                spinning = false; spinMsg = msg; render();
                if (seg.type !== "n") confetti();
            }, 4600);
        });

        $("rw-page").addEventListener("click", e => {
            const rb = e.target.closest("[data-redeem]");
            if (rb) {
                const s = load(), k = rb.dataset.redeem, d = VOUCHERS[k];
                if (!d || s.points < d.cost) return;
                addPoints(s, -d.cost, "Tukar voucher " + d.label);
                addVoucher(s, k, "Tukar Poin");
                save(s); render(); toast(`🎟️ Voucher ${d.label} berhasil ditukar!`);
                return;
            }
            const bb = e.target.closest("[data-box]");
            if (bb) {
                bb.classList.add("shake");
                setTimeout(() => { boxResult = openBox(bb.dataset.box); render(); confetti(); }, 700);
                return;
            }
            if (e.target.closest("#rw-reset") && confirm("Hapus semua data rewards (poin, voucher, badge, riwayat, dan jadwal spin)?")) {
                try { localStorage.removeItem(KEY); } catch (err) { /* abaikan */ }
                boxResult = null; spinMsg = null; render();
            }
        });

        render();
        setInterval(() => { if (!spinning) render(); }, 30000);
    }

    document.addEventListener("DOMContentLoaded", () => {
        initNav();
        updateCheckoutUi();
        initPage();
    });
})();