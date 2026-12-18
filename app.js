// Data Produk Farm Smart Chicken
const products = [
    {
        id: 1,
        name: "Ayam Karkas Broiler Probiotik Segar",
        category: "Ayam Segar",
        weight: "1.0 - 1.2 kg",
        rating: "4.9",
        reviews: 142,
        oldPrice: 55000,
        price: 48000,
        stock: 32,
        image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Ayam broiler sehat dipelihara dalam kandang bersuhu terkontrol IoT, bebas antibiotik kimia dan hormon...",
        fullDesc: "Ayam karkas broiler probiotik dari Farm Smart dipelihara di kandang closed-house dengan pemantauan suhu 28.6°C dan kelembapan otomatis. Dipotong di RPU bersertifikat Halal MUI dan langsung didinginkan pada suhu 2°C agar bebas bau anyir dan tetap empuk."
    },
    {
        id: 2,
        name: "Telur Ayam Organik Omega-3 & DHA (Pack 10 Butir)",
        category: "Telur Organik",
        weight: "650 gram",
        rating: "4.95",
        reviews: 98,
        oldPrice: 42000,
        price: 36000,
        stock: 50,
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Telur segar dari ayam petelur bahagia dengan asupan alami mikroalga kaya Omega-3 dan vitamin E murni.",
        fullDesc: "Dihasilkan dari ayam petelur sehat dengan pakan herbal probiotik dan ekstrak mikroalga. Kuning telur berwarna oranye pekat, tinggi DHA, bebas bakteri Salmonella, dan aman untuk MPASI maupun konsumsi keluarga."
    },
    {
        id: 3,
        name: "IoT Smart Coop Guardian Sensor Node v2.4",
        category: "Alat & Sensor IoT",
        weight: "320 gram",
        rating: "4.88",
        reviews: 47,
        oldPrice: 580000,
        price: 495000,
        stock: 14,
        image: "https://neosensors.com/wp-content/uploads/2026/03/NeoSensors-IIOT-Node-Flow-Sensor-Monitoring-1.png",
        shortDesc: "Modul sensor industri telemetri suhu, kelembapan, dan amonia kandang dengan koneksi Wi-Fi & Bluetooth...",
        fullDesc: "Perangkat sensor IoT presisi tinggi untuk kandang ayam modern. Mengukur suhu udara, kelembapan relatif (RH), dan kadar gas amonia secara real-time dengan notifikasi peringatan dini serta relay otomatis kipas pendingin."
    },
    {
        id: 4,
        name: "Fillet Dada Ayam Boneless Cold-Chain (500g)",
        category: "Ayam Segar",
        weight: "500 gram",
        rating: "4.92",
        reviews: 115,
        oldPrice: 40000,
        price: 34000,
        stock: 40,
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Potongan dada ayam tanpa tulang dan tanpa kulit, dikemas vakum kedap udara untuk menjaga kesegaran...",
        fullDesc: "Fillet dada ayam tinggi protein dan rendah lemak dari ayam probiotik Farm Smart. Dikemas dalam plastik vakum food-grade dan dikirim menggunakan kurir berpendingin (cold-chain) 2°C."
    },
    {
        id: 5,
        name: "Paha Ayam Bawah Drumstick Segar (500g)",
        category: "Ayam Segar",
        weight: "500 gram",
        rating: "4.87",
        reviews: 84,
        oldPrice: 33000,
        price: 28000,
        stock: 28,
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Paha bawah pilihan bertekstur juicy dan gurih alami, higienis tanpa bahan pengawet maupun klorin.",
        fullDesc: "Paha ayam bawah segar diproses dengan sanitasi air ozon ramah lingkungan. Sangat cocok untuk hidangan panggang, goreng tepung renyah, maupun sup ayam bening."
    },
    {
        id: 6,
        name: "Pakan Unggas Fermentasi Probiotik Starter (5kg)",
        category: "Alat & Sensor IoT",
        weight: "5.0 kg",
        rating: "4.91",
        reviews: 63,
        oldPrice: 95000,
        price: 82000,
        stock: 22,
        image: "https://lzd-img-global.slatic.net/g/p/528de34c36bbc313378862e56e39480d.png_720x720q80.png",
        shortDesc: "Formulasi pakan alami diperkaya bakteri baik asam laktat dan rempah herbal untuk daya tahan unggas.",
        fullDesc: "Pakan fermentasi berbasis jagung pilihan, bungkil kedelai, dan probiotik aktif. Meningkatkan efisiensi pencernaan ayam, mengurangi bau amonia kotoran, serta menjaga ayam tetap sehat tanpa antibiotik."
    },
    {
        id: 7,
        name: "Ayam Kampung Organik Utuh Siap Masak",
        category: "Ayam Segar",
        weight: "0.8 - 1.0 kg",
        rating: "4.93",
        reviews: 76,
        oldPrice: 85000,
        price: 74000,
        stock: 18,
        image: "https://images.unsplash.com/photo-1672787153720-e85fe802fd9f?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Ayam kampung umur 70 hari dengan daging padat dan kaldu gurih alami, sudah dibersihkan dan siap diolah.",
        fullDesc: "Ayam kampung organik dari peternak mitra Farm Smart yang diumbar di area terbuka berpagar dan diberi pakan herbal tanpa antibiotik. Dagingnya padat dan rendah lemak, sangat cocok untuk opor, soto, maupun ayam bakar. Sudah dibersihkan dari bulu dan jeroan."
    },
    {
        id: 8,
        name: "Ayam Potong 8 Bagian Probiotik (Pack 1 Ekor)",
        category: "Ayam Segar",
        weight: "1.0 - 1.1 kg",
        rating: "4.89",
        reviews: 131,
        oldPrice: 58000,
        price: 51000,
        stock: 35,
        image: "https://images.unsplash.com/photo-1759493321741-883fbf9f433c?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Satu ekor ayam broiler probiotik dipotong rapi menjadi 8 bagian, praktis langsung masuk wajan.",
        fullDesc: "Ayam broiler probiotik dipotong 8 bagian (2 dada, 2 sayap, 2 paha atas, 2 paha bawah) oleh juru sembelih bersertifikat Halal MUI. Dikemas tray food-grade dan dikirim dengan rantai dingin 2°C agar tetap segar hingga ke dapur Anda."
    },
    {
        id: 9,
        name: "Dada Ayam Utuh dengan Kulit (1 kg)",
        category: "Ayam Segar",
        weight: "1.0 kg",
        rating: "4.86",
        reviews: 69,
        oldPrice: 62000,
        price: 54000,
        stock: 26,
        image: "https://images.unsplash.com/photo-1633096013004-e2cb4023b560?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Dada ayam utuh berkulit bertekstur lembut, ideal untuk ayam panggang, bakar madu, atau steak ayam.",
        fullDesc: "Dada ayam utuh dengan kulit dari ayam broiler probiotik Farm Smart. Kulit menjaga daging tetap juicy saat dipanggang. Diproses higienis dengan sanitasi air ozon tanpa klorin dan dikemas vakum."
    },
    {
        id: 10,
        name: "Paha Atas Fillet Boneless (Thigh) 500g",
        category: "Ayam Segar",
        weight: "500 gram",
        rating: "4.94",
        reviews: 102,
        oldPrice: 39000,
        price: 33000,
        stock: 30,
        image: "https://images.unsplash.com/photo-1682991136736-a2b44623eeba?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Paha atas tanpa tulang yang lebih juicy dari dada ayam, cocok untuk teriyaki, katsu, dan ayam geprek.",
        fullDesc: "Fillet paha atas boneless dengan kandungan lemak alami yang membuat daging tetap lembut dan tidak kering saat dimasak. Dikemas vakum food-grade dan dikirim menggunakan kurir berpendingin cold-chain 2°C."
    },
    {
        id: 11,
        name: "Ayam Broiler Utuh Siap Panggang (Whole Roaster)",
        category: "Ayam Segar",
        weight: "1.3 - 1.5 kg",
        rating: "4.9",
        reviews: 58,
        oldPrice: 72000,
        price: 63000,
        stock: 20,
        image: "https://images.unsplash.com/photo-1672787153655-0c19308dcc60?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Ayam utuh ukuran jumbo yang pas untuk dipanggang di oven, rotisserie, maupun ayam bakar utuh.",
        fullDesc: "Ayam broiler probiotik ukuran besar yang dipilih khusus untuk dipanggang utuh. Kulitnya tipis dan renyah setelah dipanggang, dagingnya empuk dan tidak berbau anyir. Dipotong di RPU bersertifikat Halal MUI dan NKV Level 1."
    },
    {
        id: 12,
        name: "Telur Ayam Kampung Asli (Pack 10 Butir)",
        category: "Telur Organik",
        weight: "450 gram",
        rating: "4.96",
        reviews: 87,
        oldPrice: 32000,
        price: 28000,
        stock: 45,
        image: "https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Telur ayam kampung asli dari induk yang diumbar bebas, cocok untuk jamu, MPASI, dan menu sehat keluarga.",
        fullDesc: "Telur ayam kampung asli dari induk yang diumbar di area terbuka dan diberi pakan alami. Ukurannya lebih kecil dengan kuning telur pekat dan rasa gurih khas. Setiap telur sudah dicek dengan candling dan dibersihkan secara kering."
    },
    {
        id: 13,
        name: "Telur Ayam Probiotik Tray Isi 30 Butir",
        category: "Telur Organik",
        weight: "1.8 kg",
        rating: "4.92",
        reviews: 154,
        oldPrice: 72000,
        price: 64000,
        stock: 38,
        image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Hemat untuk kebutuhan keluarga dan usaha kuliner, telur segar dipanen setiap pagi dari kandang closed-house.",
        fullDesc: "Telur ayam ras dari ayam petelur yang diberi pakan probiotik. Dipanen setiap pagi, disortir berdasarkan ukuran, dan dikemas dalam tray karton isi 30 butir. Cangkang tebal dan kuat sehingga tidak mudah retak selama pengiriman."
    },
    {
        id: 14,
        name: "Telur Ayam Mix Grade A Premium (Pack 15 Butir)",
        category: "Telur Organik",
        weight: "900 gram",
        rating: "4.88",
        reviews: 61,
        oldPrice: 40000,
        price: 35000,
        stock: 33,
        image: "https://images.unsplash.com/photo-1536816579748-4ecb3f03d72a?auto=format&fit=crop&w=700&q=80",
        shortDesc: "Perpaduan telur cangkang cokelat dan putih ukuran Grade A, lolos uji kesegaran dan bebas Salmonella.",
        fullDesc: "Telur pilihan Grade A berukuran seragam (60-65 gram per butir) dari ayam petelur sehat Farm Smart. Setiap batch lolos uji laboratorium bebas Salmonella dan residu antibiotik. Cocok untuk kue, roti, maupun konsumsi harian."
    },
    {
        id: 15,
        name: "Smart Feeder Tempat Pakan Otomatis Kapasitas 10kg",
        category: "Alat & Sensor IoT",
        weight: "2.4 kg",
        rating: "4.85",
        reviews: 39,
        oldPrice: 425000,
        price: 365000,
        stock: 12,
        image: "https://es.topchickencage.com/wp-content/uploads/2024/04/automatic-broiler-feeding-system-4.jpg",
        shortDesc: "Tempat pakan pintar dengan jadwal otomatis dan sensor sisa pakan yang terhubung ke aplikasi melalui Wi-Fi.",
        fullDesc: "Smart feeder untuk kandang ayam dengan wadah 10 kg, motor dispenser terjadwal, dan sensor berat untuk memantau sisa pakan secara real-time. Peternak mendapat notifikasi di HP saat pakan hampir habis sehingga ayam tidak pernah kelaparan."
    },
    {
        id: 16,
        name: "Kamera CCTV Kandang Wi-Fi Night Vision",
        category: "Alat & Sensor IoT",
        weight: "410 gram",
        rating: "4.83",
        reviews: 44,
        oldPrice: 389000,
        price: 329000,
        stock: 16,
        image: "https://th.bing.com/th/id/OIP.5HXBNOy2bkAyFJ6Fchq1mQHaHa?w=221&h=228&c=7&r=0&o=7&pid=1.7&rm=3",
        shortDesc: "Pantau kondisi ayam di kandang 24 jam dari HP, dilengkapi mode malam inframerah dan deteksi gerakan.",
        fullDesc: "Kamera pengawas khusus kandang dengan bodi tahan debu dan lembap, resolusi Full HD, serta inframerah untuk pemantauan malam hari. Terintegrasi dengan dasbor sensor Farm Smart sehingga peternak bisa melihat suhu, kelembapan, dan video kandang dalam satu aplikasi."
    }
];

// Gambar cadangan jika foto produk gagal dimuat (misalnya internet lambat)
const FALLBACK_IMG = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="700" height="500" viewBox="0 0 700 500">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ECFDF5"/><stop offset="1" stop-color="#D1FAE5"/></linearGradient></defs>' +
    '<rect width="700" height="500" fill="url(#g)"/>' +
    '<text x="350" y="260" font-size="120" text-anchor="middle">🐔</text>' +
    '<text x="350" y="340" font-family="sans-serif" font-size="26" font-weight="700" fill="#047857" text-anchor="middle">Farm Smart Chicken</text>' +
    '</svg>'
);

document.addEventListener("error", e => {
    const img = e.target;
    if (img.tagName === "IMG" && !img.dataset.fallback) {
        img.dataset.fallback = "1";
        img.src = FALLBACK_IMG;
    }
}, true);

// Jika pengguna mematikan animasi di perangkatnya, semua animasi JS dilewati
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   Utilitas
   ========================================================= */
function formatRp(num) {
    return "Rp " + num.toLocaleString("id-ID");
}

/* Pengaturan toko */
const WA_NUMBER = "6281227120203";   // Nomor WhatsApp toko (format internasional tanpa + atau 0 di depan)
const FREE_SHIP_MIN = 100000;        // Minimal belanja untuk gratis ongkir
const SHIP_COST = 15000;             // Ongkos kirim cold-chain

// Data pembayaran (GANTI dengan data toko yang asli)
const BANK_ACCOUNTS = [
    { bank: "BCA",     number: "1234567890",      name: "Farm Smart Chicken Indonesia" },
    { bank: "BRI",     number: "0123 01 004567 50 3", name: "Farm Smart Chicken Indonesia" },
    { bank: "Mandiri", number: "1300012345678",   name: "Farm Smart Chicken Indonesia" }
];
const QRIS_IMAGE = "https://d1sl9yfvy1doaw.cloudfront.net/assets/media/images/qr_code_15.png";       // Ganti dengan file gambar QRIS toko (mis. qris.png)

// HTML petunjuk pembayaran sesuai metode yang dipilih
function payInfoHtml(metode, totalText) {
    if (metode.startsWith("Transfer")) {
        const rows = BANK_ACCOUNTS.map(b => `
            <div class="bank-row">
                <div class="bank-name">${escapeHtml(b.bank)}</div>
                <div class="bank-detail">
                    <strong class="bank-number">${escapeHtml(b.number)}</strong>
                    <small>a.n. ${escapeHtml(b.name)}</small>
                </div>
                <button type="button" class="copy-btn" data-copy="${escapeHtml(b.number.replace(/\s/g, ""))}">Salin</button>
            </div>`).join("");
        return `
            <div class="pay-box">
                <h4>🏦 Transfer ke salah satu rekening</h4>
                ${rows}
                ${totalText ? `<p class="pay-total">Nominal transfer: <strong>${escapeHtml(totalText)}</strong></p>` : ""}
                <p class="pay-note">Setelah transfer, kirim bukti pembayaran lewat WhatsApp.</p>
            </div>`;
    }
    if (metode.startsWith("QRIS")) {
        return `
            <div class="pay-box pay-qris">
                <h4>📱 Scan QRIS untuk membayar</h4>
                <img src="${QRIS_IMAGE}" alt="Kode QRIS Farm Smart Chicken" class="qris-img">
                ${totalText ? `<p class="pay-total">Nominal bayar: <strong>${escapeHtml(totalText)}</strong></p>` : ""}
                <p class="pay-note">Bisa dengan GoPay, Dana, OVO, ShopeePay, atau m-banking. Kirim bukti bayar lewat WhatsApp.</p>
            </div>`;
    }
    return `
        <div class="pay-box pay-cod">
            <h4>🚚 Bayar di Tempat (COD)</h4>
            <p class="pay-note">Siapkan uang pas saat kurir tiba. Tidak perlu transfer sekarang.</p>
        </div>`;
}

// Tombol "Salin" nomor rekening
function copyText(text) {
    const done = () => showToast("✓ Nomor rekening disalin: " + text);
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(() => showToast("Gagal menyalin, salin manual ya."));
        return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (err) { showToast("Gagal menyalin, salin manual ya."); }
    ta.remove();
}

document.addEventListener("click", e => {
    const btn = e.target.closest(".copy-btn");
    if (btn) copyText(btn.dataset.copy);
});

// Hitung subtotal, ongkir, dan total dari isi keranjang
function calcTotals(cart) {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP_MIN ? 0 : SHIP_COST;
    return { subtotal, shipping, total: subtotal + shipping };
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

// Memutar ulang animasi CSS pada elemen
function restartAnim(el, cls) {
    if (!el || REDUCED_MOTION) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}

/* =========================================================
   Keranjang (localStorage)
   ========================================================= */
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("smartfarm_cart")) || [];
    } catch (err) {
        return [];
    }
}

function saveCart(cart, animateBadge = true) {
    localStorage.setItem("smartfarm_cart", JSON.stringify(cart));
    updateCartCount(animateBadge);
}

function updateCartCount(animate = false) {
    const total = getCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll(".cart-badge").forEach(el => {
        el.textContent = total;
        if (animate) restartAnim(el, "bump");
    });
}

function showToast(msg) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Animasi gambar produk "terbang" ke ikon keranjang
function flyToCart(sourceImg) {
    if (REDUCED_MOTION || !sourceImg || !sourceImg.animate) return Promise.resolve();
    const target = [...document.querySelectorAll(".cart-icon-btn")].find(el => el.offsetParent !== null);
    if (!target) return Promise.resolve();

    const s = sourceImg.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const size = Math.min(s.width, s.height, 160);
    const startX = s.left + s.width / 2 - size / 2;
    const startY = s.top + s.height / 2 - size / 2;

    const clone = sourceImg.cloneNode();
    clone.removeAttribute("class");
    clone.className = "fly-img";
    Object.assign(clone.style, {
        left: startX + "px",
        top: startY + "px",
        width: size + "px",
        height: size + "px"
    });
    document.body.appendChild(clone);

    const dx = t.left + t.width / 2 - (startX + size / 2);
    const dy = t.top + t.height / 2 - (startY + size / 2);

    const anim = clone.animate([
        { transform: "translate(0, 0) scale(1)", opacity: 1, borderRadius: "16px" },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 90}px) scale(0.55)`, opacity: 0.95, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.1)`, opacity: 0.3, borderRadius: "50%" }
    ], { duration: 850, easing: "cubic-bezier(0.45, 0, 0.55, 1)" });

    return anim.finished.then(() => clone.remove()).catch(() => clone.remove());
}

function addToCart(id, qty = 1) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    // Cari gambar produk dari tombol yang diklik (untuk animasi terbang)
    const active = document.activeElement;
    const scope = active && active.closest ? active.closest(".product-card, .detail-layout") : null;
    const sourceImg = scope ? scope.querySelector("img") : null;

    const cart = getCart();
    const existing = cart.find(item => item.id === id);
    const room = getStock(id) - (existing ? existing.qty : 0);
    if (room <= 0) {
        showToast(getStock(id) === 0
            ? `⚠️ ${product.name} sedang habis.`
            : `⚠️ Stok ${product.name} tinggal ${getStock(id)} dan semuanya sudah ada di keranjang.`);
        return;
    }
    const limited = qty > room;
    if (limited) qty = room;
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            weight: product.weight,
            qty: qty
        });
    }
    localStorage.setItem("smartfarm_cart", JSON.stringify(cart));
    const left = getStock(id);
    showToast(`✓ ${product.name} ditambahkan ke keranjang!`
        + (limited ? ` Dibatasi sesuai stok (${qty}).` : "")
        + (left <= LOW_STOCK ? ` ⚠️ Stok tinggal ${left}.` : ""));
    flyToCart(sourceImg).then(() => updateCartCount(true));
}

function createProductCard(p) {
    return `
        <div class="product-card">
            <div class="product-thumb">
                <span class="cat-badge">${p.category}</span>
                ${wishBtnHtml(p.id)}
                <img src="${p.image}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-body">
                <div class="rating-line"><span>★ ${ratingOf(p).avg}</span> · ${ratingOf(p).count} ulasan · ${p.weight}</div>
                <div class="stock-line ${stockClass(p.id)}" data-stock-id="${p.id}">${stockText(p.id)}</div>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-short-desc">${p.shortDesc}</p>
                <div class="product-footer">
                    <div>
                        <span class="old-price">${formatRp(p.oldPrice)}</span>
                        <span class="current-price">${formatRp(p.price)}</span>
                    </div>
                    <div class="card-btns">
                        <a href="detail.html?id=${p.id}" class="btn btn-outline">Detail</a>
                        <button onclick="addToCart(${p.id}, 1)" class="btn btn-emerald" data-add-id="${p.id}"${getStock(p.id) === 0 ? " disabled" : ""}>${getStock(p.id) === 0 ? "Habis" : "+ Keranjang"}</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

/* =========================================================
   Animasi: Scroll Reveal
   ========================================================= */
let revealObserver = null;

function getRevealObserver() {
    if (revealObserver) return revealObserver;
    revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            revealObserver.unobserve(el);
            el.classList.add("in");
            const delay = parseFloat(el.style.transitionDelay) || 0;
            // Setelah muncul, kelas dibersihkan agar efek hover kembali normal
            setTimeout(() => {
                el.classList.remove("reveal", "in", "reveal-left", "reveal-right", "reveal-zoom");
                el.style.transitionDelay = "";
            }, delay + 900);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    return revealObserver;
}

function reveal(target, variant = "", stagger = 0, baseDelay = 0) {
    if (REDUCED_MOTION || !("IntersectionObserver" in window)) return;
    const els = typeof target === "string" ? document.querySelectorAll(target) : target;
    [...els].forEach((el, i) => {
        el.classList.add("reveal");
        if (variant) el.classList.add(variant);
        el.style.transitionDelay = (baseDelay + i * stagger) + "ms";
        getRevealObserver().observe(el);
    });
}

function initPageReveals() {
    // Hero
    reveal(".hero-grid > div:first-child > *", "", 110);
    reveal(".hero-visual", "reveal-right", 0, 250);
    // Judul-judul section
    reveal(".section-center, main > .section-row-header, section > .section-row-header");
    // Kartu & blok
    reveal(".std-card", "", 100);
    reveal(".dark-iot-banner", "reveal-zoom");
    reveal(".iot-stat", "", 90, 250);
    reveal(".review-card", "", 120);
    reveal(".shop-controls");
    reveal(".panel-card", "", 140);
    // Footer
    reveal(".strip-item", "", 90);
    reveal(".footer-col", "", 90);
}

/* =========================================================
   Animasi: Angka berhitung (hero metrics)
   ========================================================= */
function animateCounter(el) {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2];
    if (REDUCED_MOTION || target === 0) return;

    const duration = 1500;
    const start = performance.now();
    const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = raw;
    };
    requestAnimationFrame(tick);
}

function initCounters() {
    const els = document.querySelectorAll(".metric-item strong");
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            io.unobserve(entry.target);
            animateCounter(entry.target);
        });
    }, { threshold: 0.6 });
    els.forEach(el => io.observe(el));
}

/* =========================================================
   Simulasi sensor IoT live di top bar
   ========================================================= */
/* Data dasar tiap blok kandang & efek perangkat pendingin (simulasi) */
const IOT_BLOCKS = {
    A: { temp: 28.6, hum: 64.2, nh3: 8 },
    B: { temp: 30.2, hum: 60.5, nh3: 12 },
    C: { temp: 27.8, hum: 68.0, nh3: 6 }
};
const IOT_EFFECT = {
    fan:  { temp: -1.2, hum: -3, nh3: 0.6 },   // kipas: suhu turun, udara lebih kering, amonia terbuang
    mist: { temp: -1.8, hum: 8,  nh3: 0.9 }    // kabut: suhu turun lebih besar, kelembapan naik
};
const IOT_KEY = "smartfarm_iot";

function loadIotState() {
    try {
        const s = JSON.parse(localStorage.getItem(IOT_KEY));
        if (s && IOT_BLOCKS[s.blok]) return { blok: s.blok, fan: !!s.fan, mist: !!s.mist };
    } catch (err) { /* abaikan */ }
    return { blok: "A", fan: false, mist: false };
}

function iotTarget(st) {
    const b = IOT_BLOCKS[st.blok];
    let temp = b.temp, hum = b.hum, nh3 = b.nh3;
    ["fan", "mist"].forEach(k => {
        if (!st[k]) return;
        temp += IOT_EFFECT[k].temp;
        hum += IOT_EFFECT[k].hum;
        nh3 *= IOT_EFFECT[k].nh3;
    });
    return { temp, hum: Math.min(hum, 88), nh3 };
}

function startLiveSensor() {
    if (!document.querySelector(".live-temp, .live-hum")) return;

    const state = loadIotState();
    let cur = null, raf = 0;

    const paint = (t, hu) => {
        document.querySelectorAll(".live-temp").forEach(el => { el.textContent = `${t.toFixed(1)}°C`; });
        document.querySelectorAll(".live-hum").forEach(el => { el.textContent = `${hu.toFixed(1)}% RH`; });
    };
    // Angka bergeser mulus ke nilai baru
    const tween = (t, hu, dur) => {
        cancelAnimationFrame(raf);
        if (REDUCED_MOTION || !cur || dur <= 0) { cur = { t, h: hu }; paint(t, hu); return; }
        const from = { ...cur }, t0 = performance.now();
        const frame = now => {
            const k = Math.min((now - t0) / dur, 1), ease = 1 - Math.pow(1 - k, 3);
            cur = { t: from.t + (t - from.t) * ease, h: from.h + (hu - from.h) * ease };
            paint(cur.t, cur.h);
            if (k < 1) raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
    };
    const flashAll = () => document.querySelectorAll(".live-temp, .live-hum").forEach(el => restartAnim(el, "flash"));

    const statusOf = temp => temp <= 29.5 ? { key: "ok", label: "Optimal" }
        : temp <= 30.5 ? { key: "warn", label: "Waspada" }
        : { key: "hot", label: "Terlalu Panas" };

    // Bagian lain yang ikut berubah: label blok, status, amonia, tombol, tampilan banner
    const syncUi = v => {
        const st = statusOf(v.temp);

        document.querySelectorAll(".live-blok").forEach(el => { el.textContent = state.blok; });

        const topStatus = document.querySelector(".top-bar strong.text-emerald");
        if (topStatus) {
            topStatus.textContent = st.label;
            topStatus.classList.toggle("status-warn", st.key === "warn");
            topStatus.classList.toggle("status-hot", st.key === "hot");
        }

        const nh3 = Math.round(v.nh3);
        const nh3El = document.querySelector(".iot-nh3");
        if (nh3El) {
            const lvl = nh3 < 10 ? ["Aman", ""] : nh3 < 20 ? ["Waspada", "status-warn"] : ["Bahaya", "status-hot"];
            nh3El.textContent = `${nh3} ppm (${lvl[0]})`;
            nh3El.classList.remove("status-warn", "status-hot");
            if (lvl[1]) nh3El.classList.add(lvl[1]);
        }

        const autoEl = document.querySelector(".iot-auto");
        if (autoEl) {
            autoEl.textContent = state.fan && state.mist ? "Kipas + Mist ON"
                : state.fan ? "Kipas ON" : state.mist ? "Mist ON" : "24/7 Aktif";
        }

        const banner = document.getElementById("iot-section");
        if (banner) {
            banner.classList.toggle("cooling", state.fan || state.mist);
            banner.classList.toggle("fan-on", state.fan);
            banner.classList.toggle("mist-on", state.mist);
        }
        document.querySelectorAll(".iot-seg-btn").forEach(btn => {
            btn.setAttribute("aria-pressed", String(btn.dataset.blok === state.blok));
        });
        document.querySelectorAll(".iot-switch").forEach(btn => {
            btn.setAttribute("aria-checked", String(!!state[btn.dataset.dev]));
        });

        const msgEl = document.getElementById("iot-status");
        if (msgEl) {
            const drop = IOT_BLOCKS[state.blok].temp - v.temp;
            msgEl.textContent = (state.fan || state.mist)
                ? `❄️ Pendinginan aktif di Blok ${state.blok}: suhu turun ${drop.toFixed(1)}°C dari kondisi awal.${state.mist ? " Kelembapan naik karena kabut air." : ""}`
                : st.key !== "ok"
                    ? `⚠️ Blok ${state.blok} cukup hangat (${v.temp.toFixed(1)}°C). Coba aktifkan kipas atau mist cooling.`
                    : `✅ Blok ${state.blok} dalam kondisi optimal. Coba aktifkan kipas atau mist cooling untuk simulasi.`;
        }
    };

    const apply = (animate) => {
        const v = iotTarget(state);
        tween(v.temp, v.hum, animate ? 900 : 0);
        syncUi(v);
    };

    // Tampilan awal tanpa animasi
    apply(false);

    // Kontrol di banner IoT
    const ctl = document.getElementById("iot-controls");
    if (ctl) {
        ctl.addEventListener("click", e => {
            const seg = e.target.closest("[data-blok]");
            const sw = e.target.closest("[data-dev]");
            if (seg) state.blok = seg.dataset.blok;
            else if (sw) state[sw.dataset.dev] = !state[sw.dataset.dev];
            else return;
            try { localStorage.setItem(IOT_KEY, JSON.stringify(state)); } catch (err) { /* abaikan */ }
            apply(true);
            flashAll();
        });
    }

    // Fluktuasi kecil di sekitar nilai target
    setInterval(() => {
        const v = iotTarget(state);
        tween(v.temp + (Math.random() - 0.5) * 0.4, v.hum + (Math.random() - 0.5) * 0.8, 600);
        flashAll();
    }, 3500);
}

/* =========================================================
   Interaksi UI tambahan
   ========================================================= */
// Progress bar baca, header saat scroll, tombol kembali ke atas
function initScrollUI() {
    const header = document.querySelector("header");

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);

    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top";
    topBtn.setAttribute("aria-label", "Kembali ke atas");
    topBtn.textContent = "↑";
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" }));
    document.body.appendChild(topBtn);

    let ticking = false;
    const update = () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
        if (header) header.classList.toggle("scrolled", y > 40);
        topBtn.classList.toggle("show", y > 500);
        ticking = false;
    };
    window.addEventListener("scroll", () => {
        if (!ticking) {
            requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });
    update();
}

// Menu hamburger untuk HP & tablet
function initMobileNav() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;
    const links = navbar.querySelector(".nav-links");
    const actions = navbar.querySelector(".nav-actions");
    if (!links || !actions) return;

    // Tombol "Sensor IoT Kandang" ikut masuk ke menu di layar kecil
    const pill = actions.querySelector(".iot-pill");
    if (pill) {
        const li = document.createElement("li");
        li.className = "mobile-only";
        li.appendChild(pill.cloneNode(true));
        links.appendChild(li);
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-toggle";
    btn.setAttribute("aria-label", "Buka menu");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = "<span></span><span></span><span></span>";
    actions.appendChild(btn);

    const setOpen = open => {
        navbar.classList.toggle("open", open);
        btn.setAttribute("aria-expanded", String(open));
    };
    btn.addEventListener("click", () => setOpen(!navbar.classList.contains("open")));
    links.addEventListener("click", e => {
        if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") setOpen(false);
    });
}

// Efek riak (ripple) saat tombol ditekan
function initRipple() {
    if (REDUCED_MOTION) return;
    document.addEventListener("pointerdown", e => {
        const btn = e.target.closest(".btn, .filter-tab, .qty-box button");
        if (!btn) return;
        const r = btn.getBoundingClientRect();
        const size = Math.max(r.width, r.height) * 2;
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = (e.clientX - r.left - size / 2) + "px";
        ripple.style.top = (e.clientY - r.top - size / 2) + "px";
        btn.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
    });
}

// Gambar hero sedikit miring mengikuti kursor (desktop)
function initHeroTilt() {
    const visual = document.querySelector(".hero-visual");
    if (!visual || REDUCED_MOTION || !window.matchMedia("(pointer: fine)").matches) return;
    visual.addEventListener("mousemove", e => {
        const r = visual.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        visual.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    visual.addEventListener("mouseleave", () => {
        visual.style.transform = "";
    });
}

// Transisi halus saat pindah halaman
function initPageTransitions() {
    if (REDUCED_MOTION || window.SF_FX) return; // fx.js menangani transisi tirai
    document.addEventListener("click", e => {
        const a = e.target.closest("a[href]");
        if (!a || e.defaultPrevented) return;
        const href = a.getAttribute("href");
        if (!href || href.startsWith("#") || a.target === "_blank") return;
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;

        const url = new URL(a.href, window.location.href);
        if (url.origin !== window.location.origin) return;
        // Link ke bagian di halaman yang sama (mis. index.html#iot-section) dibiarkan scroll biasa
        if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;

        e.preventDefault();
        document.body.classList.add("page-leave");
        setTimeout(() => { window.location.href = a.href; }, 240);
    });
    window.addEventListener("pageshow", () => document.body.classList.remove("page-leave"));
}

/* =========================================================
   Inisialisasi halaman
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    startLiveSensor();
    initScrollUI();
    initMobileNav();
    initRipple();
    initHeroTilt();
    initPageTransitions();
    initPageReveals();
    initCounters();
    initCameraFeeds();
    renderLastOrder();

    // 1. Beranda (index.html) - 3 Produk Terlaris
    const homeProducts = document.getElementById("home-featured-products");
    if (homeProducts) {
        homeProducts.innerHTML = products.slice(0, 3).map(createProductCard).join("");
        reveal(homeProducts.children, "", 120);
    }

    // 2. Katalog Produk (produk.html)
    const shopGrid = document.getElementById("shop-products-grid");
    if (shopGrid) {
        let activeCategory = "Semua";
        let searchQuery = "";
        let sortBy = "default";

        // Fungsi pembanding untuk tiap pilihan urutan
        const sorters = {
            termurah: (a, b) => a.price - b.price,
            termahal: (a, b) => b.price - a.price,
            rating: (a, b) => ratingOf(b).avg - ratingOf(a).avg || ratingOf(b).count - ratingOf(a).count
        };

        const renderShop = () => {
            const filtered = products.filter(p => {
                const matchCat = activeCategory === "Semua" || p.category === activeCategory;
                const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
                return matchCat && matchSearch;
            });
            if (sorters[sortBy]) filtered.sort(sorters[sortBy]);

            const countEl = document.getElementById("shop-count");
            if (countEl) countEl.textContent = `Menampilkan ${filtered.length} dari ${products.length} produk`;
            shopGrid.innerHTML = filtered.length
                ? filtered.map(createProductCard).join("")
                : `<p style="grid-column: 1/-1; text-align:center; color:#64748B; padding:2rem;">Produk tidak ditemukan.</p>`;
            reveal(shopGrid.children, "reveal-zoom", 70);
        };

        renderShop();

        document.querySelectorAll(".filter-tab").forEach(tab => {
            tab.addEventListener("click", () => {
                document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
                tab.classList.add("active");
                activeCategory = tab.dataset.cat;
                renderShop();
            });
        });

        const sortSelect = document.getElementById("shop-sort");
        if (sortSelect) {
            sortSelect.addEventListener("change", e => {
                sortBy = e.target.value;
                renderShop();
            });
        }

        const searchInput = document.getElementById("shop-search");
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                searchQuery = e.target.value;
                renderShop();
            });
        }
    }

    // 3. Detail Produk (detail.html)
    const detailRoot = document.getElementById("detail-product-root");
    if (detailRoot) {
        const params = new URLSearchParams(window.location.search);
        const productId = parseInt(params.get("id")) || 1;
        const product = products.find(p => p.id === productId) || products[0];
        let qty = 1;

        detailRoot.innerHTML = `
            <div class="detail-layout">
                <div>
                    <img src="${product.image}" alt="${product.name}" class="detail-image">
                </div>
                <div>
                    <span class="pill-tag">${product.category}</span>
                    <h2 style="font-size: 1.9rem; font-weight: 800; margin-bottom: 0.5rem; line-height: 1.25; letter-spacing: -0.5px;">${product.name}</h2>
                    <div class="rating-line" style="font-size: 0.9rem; margin-bottom: 1rem;">
                        <span id="detail-rating">★ ${ratingOf(product).avg}</span> (<span id="detail-rcount">${ratingOf(product).count}</span> ulasan) · <span class="stock-inline ${stockClass(product.id)}" data-stock-id="${product.id}">${stockText(product.id)}</span>
                    </div>
                    <div style="margin-bottom: 1.2rem;">
                        <span class="old-price" style="font-size: 0.9rem;">${formatRp(product.oldPrice)}</span>
                        <span style="font-size: 2rem; font-weight: 800; color: var(--emerald-600);">${formatRp(product.price)}</span>
                    </div>
                    <p style="color: var(--gray-500); font-size: 0.95rem; line-height: 1.7;">${product.fullDesc}</p>

                    <div class="spec-grid">
                        <div class="spec-item">
                            <small>Berat / Kemasan</small>
                            <strong>${product.weight}</strong>
                        </div>
                        <div class="spec-item">
                            <small>Sertifikasi</small>
                            <strong>Halal MUI & NKV Level 1</strong>
                        </div>
                        <div class="spec-item">
                            <small>Suhu Penyimpanan</small>
                            <strong>Cold-Chain 2°C</strong>
                        </div>
                        <div class="spec-item">
                            <small>Asal Peternakan</small>
                            <strong>Farm Smart Blok A - Malang</strong>
                        </div>
                    </div>

                    <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; margin-top: 1.5rem;">
                        <div class="qty-box">
                            <button type="button" id="btn-dec">-</button>
                            <span id="detail-qty">1</span>
                            <button type="button" id="btn-inc">+</button>
                        </div>
                        <button type="button" id="btn-add-detail" class="btn btn-emerald" style="flex: 1; min-width: 200px;">
                            + Tambah ke Keranjang
                        </button>
                        <a href="checkout.html" class="btn btn-outline">Checkout Sekarang</a>
                    </div>
                </div>
            </div>
        `;

        reveal(".detail-layout > div:first-child", "reveal-left");
        reveal(".detail-layout > div:last-child", "reveal-right", 0, 120);
        reveal(".spec-item", "", 80, 400);

        const qtyEl = document.getElementById("detail-qty");
        document.getElementById("btn-dec").onclick = () => {
            if (qty > 1) {
                qty--;
                qtyEl.textContent = qty;
                restartAnim(qtyEl, "bump");
            }
        };
        document.getElementById("btn-inc").onclick = () => {
            const room = getStock(product.id) - cartQtyOf(product.id);
            if (qty < room) {
                qty++;
                qtyEl.textContent = qty;
                restartAnim(qtyEl, "bump");
            } else {
                showToast(`⚠️ Stok tersedia hanya ${Math.max(room, 0)} lagi.`);
            }
        };
        document.getElementById("btn-add-detail").onclick = () => addToCart(product.id, qty);

        const relatedEl = document.getElementById("related-products");
        if (relatedEl) {
            relatedEl.innerHTML = products.filter(p => p.id !== product.id).slice(0, 3).map(createProductCard).join("");
            reveal(relatedEl.children, "", 120);
        }
    }

    // 4. Checkout (checkout.html)
    if (document.getElementById("checkout-cart-list")) {
        renderCheckout(true);

        const metodeEl = document.getElementById("co-metode");
        const payEl = document.getElementById("pay-info");
        if (metodeEl && payEl) {
            const updatePay = () => {
                payEl.innerHTML = payInfoHtml(metodeEl.value, document.getElementById("co-total").textContent);
                restartAnim(payEl, "pay-in");
            };
            metodeEl.addEventListener("change", updatePay);
            updatePay();
            // nominal ikut berubah saat isi keranjang diubah
            payEl._refresh = () => { payEl.innerHTML = payInfoHtml(metodeEl.value, document.getElementById("co-total").textContent); };
        }
    }

    // Stok, tombol pesanan, dan pemantau status pesanan
    refreshStockUi();
    initOrdersNav();
    startOrderWatcher();
});

/* =========================================================
   Checkout
   ========================================================= */
function setTotalText(el, text) {
    if (el.textContent !== text) {
        el.textContent = text;
        restartAnim(el, "bump");
    }
}

function renderCheckout(animateRows = false) {
    if (syncCartWithStock()) showToast("⚠️ Jumlah beberapa produk disesuaikan dengan stok terbaru.");
    const cart = getCart();
    const listEl = document.getElementById("checkout-cart-list");
    const subEl = document.getElementById("co-subtotal");
    const shipEl = document.getElementById("co-shipping");
    const totalEl = document.getElementById("co-total");

    if (!cart.length) {
        listEl.innerHTML = `
            <div class="empty-state" style="text-align: center; padding: 2.5rem 1rem;">
                <p style="color: var(--gray-500); margin-bottom: 1rem;">Keranjang belanja Anda masih kosong.</p>
                <a href="produk.html" class="btn btn-emerald">Lihat Katalog Produk</a>
            </div>
        `;
        subEl.textContent = "Rp 0";
        shipEl.textContent = "Rp 0";
        totalEl.textContent = "Rp 0";
        renderShipProgress(0);
        return;
    }

    listEl.innerHTML = cart.map((item, idx) => {
        const animClass = animateRows ? " row-in" : "";
        const animDelay = animateRows ? ` style="animation-delay:${idx * 90}ms"` : "";
        return `
            <div class="cart-row${animClass}"${animDelay}>
                <img src="${item.image}" alt="${item.name}">
                <div style="flex: 1;">
                    <h4 style="font-size: 0.95rem; font-weight: 700;">${item.name}</h4>
                    <small style="color: var(--gray-500);">${formatRp(item.price)} · ${item.weight}${cartStockNote(item.id)}</small>
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <button type="button" onclick="changeCartQty(${idx}, -1)" style="width:28px;height:28px;border:1px solid #E2E8F0;background:#F8FAFC;border-radius:8px;cursor:pointer;font-weight:700;">-</button>
                    <strong style="min-width:20px;text-align:center;display:inline-block;">${item.qty}</strong>
                    <button type="button" onclick="changeCartQty(${idx}, 1)" style="width:28px;height:28px;border:1px solid #E2E8F0;background:#F8FAFC;border-radius:8px;cursor:pointer;font-weight:700;">+</button>
                    <button type="button" onclick="removeCartItem(${idx})" style="margin-left:8px;background:none;border:none;color:#DC2626;font-size:0.8rem;font-weight:700;cursor:pointer;">Hapus</button>
                </div>
            </div>
        `;
    }).join("");

    const { subtotal, shipping, total } = calcTotals(cart);

    setTotalText(subEl, formatRp(subtotal));
    setTotalText(shipEl, shipping === 0 ? "GRATIS (Cold-Chain)" : formatRp(shipping));
    setTotalText(totalEl, formatRp(total));
    renderShipProgress(subtotal);
    const payEl = document.getElementById("pay-info");
    if (payEl && payEl._refresh) payEl._refresh();
}

// Bar progres "gratis ongkir": struktur dibuat sekali, lalu hanya diperbarui agar animasinya mulus
function renderShipProgress(subtotal) {
    const el = document.getElementById("ship-progress");
    if (!el) return;
    if (subtotal <= 0) {
        el.hidden = true;
        return;
    }
    if (!el.dataset.ready) {
        el.innerHTML = `
            <div class="ship-text">
                <span class="ship-msg"></span>
                <a href="produk.html" class="ship-link">+ Tambah produk</a>
            </div>
            <div class="ship-track" role="progressbar" aria-label="Progres menuju gratis ongkir" aria-valuemin="0" aria-valuemax="100">
                <div class="ship-fill"><span class="ship-truck" aria-hidden="true">🚚</span></div>
            </div>
            <div class="ship-scale"><span>Rp 0</span><span>${formatRp(FREE_SHIP_MIN)}</span></div>
        `;
        el.dataset.ready = "1";
    }

    const remain = Math.max(FREE_SHIP_MIN - subtotal, 0);
    const pct = Math.min((subtotal / FREE_SHIP_MIN) * 100, 100);
    const done = remain === 0;
    const wasDone = el.classList.contains("done");

    el.hidden = false;
    el.classList.toggle("done", done);
    el.querySelector(".ship-msg").innerHTML = done
        ? "🎉 <strong>Selamat!</strong> Pesananmu sudah <strong>gratis ongkir</strong>."
        : `Tambah <strong>${formatRp(remain)}</strong> lagi untuk <strong>gratis ongkir</strong>!`;
    el.querySelector(".ship-link").hidden = done;
    el.querySelector(".ship-fill").style.width = Math.max(pct, 4) + "%";
    const track = el.querySelector(".ship-track");
    track.setAttribute("aria-valuenow", Math.round(pct));

    if (done && !wasDone) restartAnim(el, "ship-celebrate");
}

// Baris keranjang meluncur keluar sebelum dihapus
function animateRowOut(idx, done) {
    const row = document.querySelectorAll("#checkout-cart-list .cart-row")[idx];
    if (!row || REDUCED_MOTION) return done();
    if (row.classList.contains("row-out")) return;
    row.classList.add("row-out");
    row.addEventListener("animationend", done, { once: true });
}

function changeCartQty(idx, delta) {
    const cart = getCart();
    if (!cart[idx]) return;

    if (cart[idx].qty + delta <= 0) {
        animateRowOut(idx, () => {
            const fresh = getCart();
            fresh.splice(idx, 1);
            saveCart(fresh);
            renderCheckout();
        });
        return;
    }

    if (delta > 0 && cart[idx].qty + delta > getStock(cart[idx].id)) {
        showToast(`⚠️ Stok ${cart[idx].name} tinggal ${getStock(cart[idx].id)}.`);
        return;
    }

    cart[idx].qty += delta;
    saveCart(cart);
    renderCheckout();
    const qtyEl = document.querySelectorAll("#checkout-cart-list .cart-row strong")[idx];
    restartAnim(qtyEl, "bump");
}

function removeCartItem(idx) {
    animateRowOut(idx, () => {
        const cart = getCart();
        cart.splice(idx, 1);
        saveCart(cart);
        renderCheckout();
    });
}

function launchConfetti() {
    if (REDUCED_MOTION) return;
    const colors = ["#10B981", "#34D399", "#059669", "#F97316", "#FBBF24", "#A7F3D0"];
    for (let i = 0; i < 80; i++) {
        const c = document.createElement("span");
        c.className = "confetti";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = colors[i % colors.length];
        c.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
        c.style.animationDelay = (Math.random() * 0.5) + "s";
        c.style.setProperty("--drift", (Math.random() * 240 - 120) + "px");
        c.style.setProperty("--rot", (360 + Math.random() * 1080) + "deg");
        document.body.appendChild(c);
        c.addEventListener("animationend", () => c.remove());
    }
}

// Pop-up konfirmasi pesanan (isi sama dengan versi alert sebelumnya)
function showOrderModal(data) {
    const lowStockHtml = data.lowStock && data.lowStock.length
        ? `<p class="modal-note" style="color:#B45309;font-weight:700;">⚠️ Stok hampir habis: ${data.lowStock.map(x => `${escapeHtml(x.name)} (sisa ${x.left})`).join(", ")}.</p>`
        : "";
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="order-modal-title">
            <div class="modal-check">
                <svg viewBox="0 0 52 52" aria-hidden="true"><path d="M14 27 L22 35 L38 17"/></svg>
            </div>
            <h3 id="order-modal-title">PESANAN FARM SMART CHICKEN BERHASIL!</h3>
            <div class="modal-list">
                <div><span>No. Pesanan</span><strong>${escapeHtml(data.orderId)}</strong></div>
                <div><span>Pemesan</span><strong>${escapeHtml(data.nama)}</strong></div>
                <div><span>WhatsApp</span><strong>${escapeHtml(data.hp)}</strong></div>
                <div><span>Alamat</span><strong>${escapeHtml(data.alamat)}</strong></div>
                <div><span>Pembayaran</span><strong>${escapeHtml(data.metode)}</strong></div>
                <div><span>Jadwal Kirim</span><strong>${escapeHtml(data.jadwal || "-")}</strong></div>
                <div><span>Ongkos Kirim</span><strong>${escapeHtml(data.ongkir)}</strong></div>
                <div class="modal-total"><span>Total Tagihan</span><strong>${escapeHtml(data.total)}</strong></div>
            </div>
            ${payInfoHtml(data.metode, data.total)}
            ${lowStockHtml}<p class="modal-note">Kirim rincian pesanan ke WhatsApp kami agar segera kami proses dari ruang pendingin Cold-Chain 2°C.</p>
            <p class="modal-note">📦 Pantau status pesanan lewat ikon 📦 di menu atas atau di Beranda.</p>
            <a class="btn btn-wa" href="${data.waUrl}" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z"/><path d="M9 8.5c.3 2.700 2.800 5.200 5.500 5.500l1.400-1.300-2-1-.9.800c-.9-.4-1.700-1.200-2.100-2.100l.8-.9-1-2z"/></svg>
                Kirim Pesanan via WhatsApp
            </a>
            <button type="button" class="btn btn-outline modal-ok">Selesai & Kembali ke Beranda</button>
        </div>
    `;
    document.body.appendChild(backdrop);
    launchConfetti();

    const okBtn = backdrop.querySelector(".modal-ok");
    okBtn.addEventListener("click", () => {
        window.location.href = "index.html";
    });
    backdrop.querySelector(".btn-wa").focus();
}

// Susun teks pesanan WhatsApp lalu bungkus jadi tautan wa.me
function buildWhatsAppUrl(data, cart, totals) {
    const lines = cart.map((item, i) =>
        `${i + 1}. ${item.name}\n    ${item.qty} x ${formatRp(item.price)} = ${formatRp(item.price * item.qty)}`
    );
    const text = [
        "*PESANAN BARU - Farm Smart Chicken*",
        data.orderId ? `No. Pesanan: ${data.orderId}` : "",
        "",
        "*Data Pemesan*",
        `Nama: ${data.nama}`,
        `WhatsApp: ${data.hp}`,
        `Alamat: ${data.alamat}`,
        `Pembayaran: ${data.metode}`,
        data.jadwal ? `Jadwal Kirim: ${data.jadwal}` : "",
        "",
        "*Daftar Pesanan*",
        ...lines,
        "",
        `Subtotal: ${formatRp(totals.subtotal)}`,
        `Ongkir: ${totals.shipping === 0 ? "GRATIS" : formatRp(totals.shipping)}`,
        `*Total: ${formatRp(totals.total)}*`,
        "",
        data.metode.startsWith("COD")
            ? "Saya akan bayar di tempat (COD)."
            : "Bukti pembayaran saya lampirkan di chat ini.",
        "Mohon konfirmasi pesanan saya. Terima kasih!"
    ].join("\n");
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    const cart = getCart();
    if (!cart.length) {
        showToast("⚠️ Keranjang masih kosong! Pilih produk dulu.");
        return;
    }

    // Cek stok terbaru sebelum pesanan dibuat
    const short = cart.filter(it => it.qty > getStock(it.id));
    if (short.length) {
        syncCartWithStock();
        renderCheckout();
        showToast(`⚠️ Stok ${short[0].name} berubah. Jumlah di keranjang sudah disesuaikan, silakan cek lagi.`);
        return;
    }

    const data = {
        nama: document.getElementById("co-nama").value.trim(),
        hp: document.getElementById("co-hp").value.trim(),
        alamat: document.getElementById("co-alamat").value.trim(),
        metode: document.getElementById("co-metode").value
    };

    // Jadwal pengiriman wajib dipilih dan slotnya harus masih tersedia
    const sched = getSelectedSchedule();
    if (!sched) {
        showToast("⚠️ Pilih tanggal dan jam pengiriman dulu.");
        renderDeliverySchedule();
        return;
    }
    if (slotStatus(sched.date, sched.slotObj) !== "ok") {
        showToast("⚠️ Slot yang dipilih sudah tidak tersedia. Silakan pilih jadwal lain.");
        renderDeliverySchedule();
        return;
    }
    data.jadwal = sched.label;
    const totals = calcTotals(cart);
    const orderId = generateOrderId();
    const waUrl = buildWhatsAppUrl({ ...data, orderId }, cart, totals);

    // Stok berkurang otomatis; hasilnya memberi tahu produk yang hampir habis
    const lowStock = reduceStock(cart);

    // Ringkasan untuk Pesanan Saya (tanpa nama, nomor HP, dan alamat)
    saveOrder({
        id: orderId,
        time: new Date().toISOString(),
        items: cart.map(({ id, name, price, qty, weight, image }) => ({ id, name, price, qty, weight, image })),
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        total: totals.total,
        metode: data.metode,
        schedule: { date: sched.date, slot: sched.slotObj.id, label: sched.label },
        notified: 0
    });

    showOrderModal({
        ...data,
        orderId,
        ongkir: totals.shipping === 0 ? "GRATIS" : formatRp(totals.shipping),
        total: formatRp(totals.total),
        waUrl,
        lowStock
    });

    // Pesanan sudah dibuat: kosongkan keranjang agar tidak terkirim dobel
    saveCart([], false);
    renderLastOrder();
    refreshOrdersBadge();
}

/* =========================================================
   Live Camera Feeds (simulasi 6 kamera kandang)
   ========================================================= */
function initCameraFeeds() {
    const grid = document.getElementById("camera-grid");
    if (!grid) return;

    // Letakkan rekaman asli di folder videos/ (cam1.mp4 ... cam6.mp4).
    // Jika file ada, otomatis dipakai; jika tidak, tampil animasi kandang berulang buatan sendiri.
    const VIDEO_PATH = n => `videos/cam${n}.mp4`;

    const cams = [
        { name: "CAM 01 - Kiri Depan",      vx: 0.72, hz: 0.34 },
        { name: "CAM 02 - Tengah Depan",    vx: 0.50, hz: 0.30 },
        { name: "CAM 03 - Kanan Depan",     vx: 0.28, hz: 0.34 },
        { name: "CAM 04 - Kiri Belakang",   vx: 0.66, hz: 0.28 },
        { name: "CAM 05 - Tengah Belakang", vx: 0.50, hz: 0.27 },
        { name: "CAM 06 - Kanan Belakang",  vx: 0.34, hz: 0.28 }
    ];
    const cycles = { A: "Siklus 126 - Kandang 08", B: "Siklus 127 - Kandang 09", C: "Siklus 125 - Kandang 10" };

    /* ---------- Animasi kandang (canvas) ---------- */
    const mulberry32 = a => () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    function createScene(canvas, cam, seed) {
        const W = 640, H = 360;
        canvas.width = W; canvas.height = H;
        const ctx = canvas.getContext("2d");
        const rnd = mulberry32(seed * 7919);
        const hz = H * cam.hz, vx = W * cam.vx;

        // Latar statis: dinding, lampu, lantai sekam, jalur pakan & minum
        const bg = document.createElement("canvas");
        bg.width = W; bg.height = H;
        const b = bg.getContext("2d");

        let g = b.createLinearGradient(0, 0, 0, hz);
        g.addColorStop(0, "#464b48"); g.addColorStop(1, "#cfccc2");
        b.fillStyle = g; b.fillRect(0, 0, W, hz);

        g = b.createLinearGradient(0, hz, 0, H);
        g.addColorStop(0, "#a08865"); g.addColorStop(1, "#5c4731");
        b.fillStyle = g; b.fillRect(0, hz, W, H - hz);

        for (let n = 0; n < 3000; n++) {
            const y = hz + rnd() * (H - hz);
            b.fillStyle = rnd() < 0.5 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.09)";
            b.fillRect(rnd() * W, y, 2 + rnd() * 3, 1 + rnd() * 2);
        }

        // Lampu langit-langit yang menyempit ke titik hilang
        for (const lane of [-2.2, -0.8, 0.8, 2.2]) {
            for (let j = 1; j <= 8; j++) {
                const t = j / 8, t2 = t * t;
                const lx = vx + lane * W * 0.2 * (0.15 + t * 1.5);
                const ly = hz * (1 - t2 * 0.88);
                const r = 2 + t2 * 9;
                const rg = b.createRadialGradient(lx, ly, 0, lx, ly, r * 2.4);
                rg.addColorStop(0, "rgba(255,255,255,0.95)");
                rg.addColorStop(0.35, "rgba(255,255,240,0.45)");
                rg.addColorStop(1, "rgba(255,255,240,0)");
                b.fillStyle = rg;
                b.beginPath(); b.arc(lx, ly, r * 2.4, 0, 6.2832); b.fill();
            }
        }

        // Jalur pakan (kuning) & minum (merah) menuju titik hilang
        const lines = [[-2.4, "#d9a520"], [-1.0, "#c9381f"], [0, "#e6b422"], [1.0, "#c9381f"], [2.4, "#d9a520"]];
        for (const [lane, col] of lines) {
            const xFar = vx + lane * 6, xNear = vx + lane * W * 0.42;
            b.fillStyle = col; b.globalAlpha = 0.85;
            b.beginPath();
            b.moveTo(xFar - 0.6, hz); b.lineTo(xFar + 0.6, hz);
            b.lineTo(xNear + 5, H); b.lineTo(xNear - 5, H);
            b.closePath(); b.fill();
            b.globalAlpha = 1;
            for (let j = 1; j <= 7; j++) {
                const d = Math.pow(j / 7, 1.6);
                const px = xFar + (xNear - xFar) * d, py = hz + (H - hz) * d;
                const r = 1.5 + d * 9;
                b.fillStyle = "#e8b82a";
                b.beginPath(); b.ellipse(px, py, r * 1.5, r * 0.6, 0, 0, 6.2832); b.fill();
            }
        }

        // Vinyet tepi gambar
        const vg = b.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.65);
        vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.45)");
        b.fillStyle = vg; b.fillRect(0, 0, W, H);

        // Ayam
        const birds = [];
        const place = () => ({ u: rnd(), d: 0.03 + Math.pow(rnd(), 0.8) * 0.97 });
        for (let n = 0; n < 150; n++) {
            const p = place();
            birds.push({
                u: p.u, d: p.d, tu: p.u, td: p.d,
                speed: 0.015 + rnd() * 0.03,
                wait: rnd() * 6, moving: false,
                dir: rnd() < 0.5 ? -1 : 1,
                phase: rnd() * 6.28, peck: rnd() < 0.6,
                tone: rnd() < 0.25 ? "#ece2d0" : "#f6f3ec"
            });
        }

        const scene = {
            visible: true, stopped: false,
            step(dt) {
                if (this.stopped) return;
                for (const c of birds) {
                    c.phase += dt * (c.moving ? 9 : 3);
                    if (c.moving) {
                        const du = c.tu - c.u, dd = c.td - c.d;
                        const dist = Math.hypot(du, dd);
                        if (dist < 0.01) { c.moving = false; c.wait = 1 + rnd() * 6; }
                        else {
                            c.u += du / dist * c.speed * dt;
                            c.d += dd / dist * c.speed * dt * 0.6;
                            if (Math.abs(du) > 0.002) c.dir = du > 0 ? 1 : -1;
                        }
                    } else {
                        c.wait -= dt;
                        if (c.wait <= 0) {
                            c.moving = true;
                            c.tu = Math.min(1.05, Math.max(-0.05, c.u + (rnd() - 0.5) * 0.18));
                            c.td = Math.min(1, Math.max(0.03, c.d + (rnd() - 0.5) * 0.1));
                        }
                    }
                }
                birds.sort((p, q) => p.d - q.d);

                ctx.drawImage(bg, 0, 0);
                for (const c of birds) {
                    const sx = vx + (c.u - 0.5) * W * (0.2 + 1.5 * c.d);
                    const sy = hz + 3 + (H - hz - 6) * c.d;
                    if (sx < -30 || sx > W + 30) continue;
                    const s = 0.3 + 1.9 * c.d;
                    const rx = 6 * s, ry = 4.2 * s;
                    const bob = c.moving ? Math.abs(Math.sin(c.phase)) * s * 0.9 : 0;
                    const dip = (!c.moving && c.peck) ? Math.max(0, Math.sin(c.phase)) * ry * 0.9 : 0;

                    ctx.fillStyle = "rgba(0,0,0,0.2)";
                    ctx.beginPath(); ctx.ellipse(sx, sy + ry * 0.7, rx * 1.05, ry * 0.4, 0, 0, 6.2832); ctx.fill();

                    ctx.fillStyle = c.tone;
                    ctx.beginPath(); ctx.ellipse(sx, sy - bob, rx, ry, 0, 0, 6.2832); ctx.fill();

                    const hx = sx + c.dir * rx * 0.9, hy = sy - ry * 0.75 - bob + dip;
                    ctx.beginPath(); ctx.arc(hx, hy, rx * 0.4, 0, 6.2832); ctx.fill();
                    ctx.fillStyle = "#d33b2c";
                    ctx.beginPath(); ctx.arc(hx, hy - rx * 0.38, rx * 0.17, 0, 6.2832); ctx.fill();
                    ctx.fillStyle = "#e9a526";
                    ctx.fillRect(hx + c.dir * rx * 0.36 - (c.dir < 0 ? rx * 0.2 : 0), hy, rx * 0.2, Math.max(1, rx * 0.12));
                }
                // sedikit kedip pencahayaan khas kamera
                ctx.fillStyle = `rgba(255,255,255,${(Math.random() * 0.025).toFixed(3)})`;
                ctx.fillRect(0, 0, W, H);
            }
        };
        scene.step(0.016);
        return scene;
    }

    /* ---------- Pengatur animasi (satu loop untuk semua kamera) ---------- */
    const scenes = new Set();
    let lastTs = 0;
    const loop = ts => {
        requestAnimationFrame(loop);
        if (ts - lastTs < 66) return; // ~15 fps
        const dt = Math.min((ts - lastTs) / 1000, 0.2);
        lastTs = ts;
        scenes.forEach(s => { if (s.visible) s.step(dt); });
    };
    if (!REDUCED_MOTION) requestAnimationFrame(loop);

    const io = "IntersectionObserver" in window
        ? new IntersectionObserver(entries => entries.forEach(e => { e.target._scene.visible = e.isIntersecting; }))
        : null;

    /* ---------- Kartu kamera ---------- */
    const cardHtml = (c, i) => `
        <div class="cam-card" data-i="${i}">
            <div class="cam-head">
                <span><span class="live-dot"></span>${c.name}</span>
                <span class="cam-live">LIVE</span>
            </div>
            <div class="cam-view">
                <canvas aria-label="${c.name}"></canvas>
                <div class="cam-overlay">
                    <span>🌡️ <span class="cam-t">30.0°C</span></span>
                    <span class="sep">|</span>
                    <span>💧 <span class="cam-h">64%</span></span>
                    <span class="cam-clock">--:--:--</span>
                </div>
            </div>
        </div>`;

    // Pasang video asli (jika ada) di atas animasi
    function mountMedia(card, i, observe) {
        const canvas = card.querySelector("canvas");
        const scene = createScene(canvas, cams[i], i + 1);
        canvas._scene = scene;
        scenes.add(scene);
        if (observe && io) io.observe(canvas);

        const view = card.querySelector(".cam-view");
        const v = document.createElement("video");
        v.muted = true; v.loop = true; v.autoplay = true; v.preload = "auto";
        v.setAttribute("playsinline", "");
        v.style.opacity = "0";
        v.src = VIDEO_PATH(i + 1);
        v.addEventListener("loadeddata", () => {
            scene.stopped = true;
            canvas.style.display = "none";
            v.style.opacity = "1";
            v.play().catch(() => {});
        });
        v.addEventListener("error", () => v.remove());
        view.insertBefore(v, view.querySelector(".cam-overlay"));

        return () => { scenes.delete(scene); if (io) io.unobserve(canvas); };
    }

    grid.innerHTML = cams.map(cardHtml).join("");
    grid.querySelectorAll(".cam-card").forEach((card, i) => mountMedia(card, i, true));

    /* ---------- Jam & sensor ---------- */
    const pad = n => String(n).padStart(2, "0");
    const tickClock = () => {
        const d = new Date();
        const t = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
        document.querySelectorAll(".cam-clock").forEach(el => el.textContent = t);
    };
    const tickSensor = () => {
        document.querySelectorAll(".cam-card .cam-t").forEach(el => {
            el.textContent = (29.8 + Math.random() * 0.5).toFixed(1) + "°C";
        });
        document.querySelectorAll(".cam-card .cam-h").forEach(el => {
            el.textContent = Math.round(63 + Math.random() * 2) + "%";
        });
        const d = new Date();
        const bulan = ["JAN","FEB","MAR","APR","MEI","JUN","JUL","AGU","SEP","OKT","NOV","DES"];
        const hari = ["MIN","SEN","SEL","RAB","KAM","JUM","SAB"];
        document.getElementById("cam-updated").textContent =
            `${hari[d.getDay()]} ${d.getDate()} ${bulan[d.getMonth()]}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };
    tickClock(); tickSensor();
    setInterval(tickClock, 1000);
    setInterval(tickSensor, 3500);

    /* ---------- Kontrol ---------- */
    document.getElementById("cam-farm").addEventListener("change", e => {
        document.getElementById("cam-cycle").textContent = cycles[e.target.value];
        tickSensor();
    });
    document.getElementById("cam-layout").addEventListener("click", () => grid.classList.toggle("cols-2"));
    document.getElementById("cam-full").addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else if (grid.requestFullscreen) grid.requestFullscreen();
    });

    // Klik kamera untuk memperbesar
    grid.addEventListener("click", e => {
        const card = e.target.closest(".cam-card");
        if (!card) return;
        const i = +card.dataset.i;
        const backdrop = document.createElement("div");
        backdrop.className = "cam-zoom-backdrop";
        backdrop.innerHTML = cardHtml(cams[i], i);
        document.body.appendChild(backdrop);
        const dispose = mountMedia(backdrop.querySelector(".cam-card"), i, false);
        tickClock(); tickSensor();
        const close = () => { dispose(); backdrop.remove(); document.removeEventListener("keydown", onKey); };
        const onKey = ev => { if (ev.key === "Escape") close(); };
        backdrop.addEventListener("click", close);
        document.addEventListener("keydown", onKey);
    });
}


/* =========================================================
   Stok produk real-time (localStorage: smartfarm_stock)
   Stok awal diambil dari data produk, lalu berkurang otomatis setiap pesanan berhasil.
   ========================================================= */
const STOCK_KEY = "smartfarm_stock";
const LOW_STOCK = 10;   // di bawah/sama dengan angka ini dianggap "hampir habis"

const STOCK_DATE_KEY = "smartfarm_stock_date";
// true  = SEMUA produk kembali ke stok awal setiap hari baru
// false = hanya produk yang stoknya habis (0) yang kembali ke stok awal
const RESET_ALL_STOCK_DAILY = true;

// Jika tanggal sudah berganti, kembalikan stok ke stok awal (jam 00.00 waktu perangkat)
function resetStockIfNewDay() {
    const today = dateKey(new Date());
    let last = null;
    try { last = localStorage.getItem(STOCK_DATE_KEY); } catch (err) { return false; }
    if (last === today) return false;
    try {
        if (RESET_ALL_STOCK_DAILY) {
            localStorage.removeItem(STOCK_KEY);
        } else {
            const m = JSON.parse(localStorage.getItem(STOCK_KEY)) || {};
            Object.keys(m).forEach(id => { if (m[id] <= 0) delete m[id]; });
            localStorage.setItem(STOCK_KEY, JSON.stringify(m));
        }
        localStorage.setItem(STOCK_DATE_KEY, today);
    } catch (err) { /* abaikan */ }
    return true;
}

function getStockMap() {
    resetStockIfNewDay();
    try {
        const m = JSON.parse(localStorage.getItem(STOCK_KEY));
        return m && typeof m === "object" ? m : {};
    } catch (err) {
        return {};
    }
}

function getStock(id) {
    const p = products.find(x => x.id === id);
    if (!p) return 0;
    const v = getStockMap()[id];
    return typeof v === "number" ? Math.max(0, v) : p.stock;
}

function cartQtyOf(id) {
    const it = getCart().find(c => c.id === id);
    return it ? it.qty : 0;
}

function stockClass(id) {
    const n = getStock(id);
    return n === 0 ? "out" : n <= LOW_STOCK ? "low" : "";
}

function stockText(id) {
    const n = getStock(id);
    if (n === 0) return "Stok habis · tersedia lagi besok";
    if (n <= LOW_STOCK) return `⚠️ Stok hampir habis · sisa ${n}`;
    return `Stok: ${n} tersedia`;
}

function cartStockNote(id) {
    const n = getStock(id);
    return n <= LOW_STOCK ? ` · ⚠️ sisa ${n}` : "";
}

// Samakan isi keranjang dengan stok terbaru; true jika ada yang diubah
function syncCartWithStock() {
    const cart = getCart();
    let changed = false;
    const fixed = cart.filter(it => {
        const stock = getStock(it.id);
        if (it.qty > stock) { it.qty = stock; changed = true; }
        return it.qty > 0;
    });
    if (changed) saveCart(fixed, false);
    return changed;
}

// Kurangi stok setelah pesanan berhasil; kembalikan daftar produk yang hampir habis
function reduceStock(items) {
    const map = getStockMap();
    const low = [];
    items.forEach(it => {
        const left = Math.max(0, getStock(it.id) - it.qty);
        map[it.id] = left;
        if (left <= LOW_STOCK) low.push({ name: it.name, left });
    });
    try { localStorage.setItem(STOCK_KEY, JSON.stringify(map)); } catch (err) { /* abaikan */ }
    refreshStockUi();
    return low;
}

// Perbarui semua label stok & tombol di halaman yang sedang terbuka
function refreshStockUi() {
    document.querySelectorAll("[data-stock-id]").forEach(el => {
        const id = +el.dataset.stockId;
        el.textContent = stockText(id);
        el.classList.remove("low", "out");
        const c = stockClass(id);
        if (c) el.classList.add(c);
    });
    document.querySelectorAll("[data-add-id]").forEach(btn => {
        const out = getStock(+btn.dataset.addId) === 0;
        btn.disabled = out;
        btn.textContent = out ? "Habis" : "+ Keranjang";
    });
    const detailBtn = document.getElementById("btn-add-detail");
    const detailStock = document.querySelector(".stock-inline[data-stock-id]");
    if (detailBtn && detailStock) {
        const out = getStock(+detailStock.dataset.stockId) === 0;
        detailBtn.disabled = out;
        detailBtn.textContent = out ? "Stok Habis" : "+ Tambah ke Keranjang";
    }
}

/* =========================================================
   Pesanan Saya & Lacak Pesanan (localStorage: smartfarm_orders)
   ========================================================= */
const ORDERS_KEY = "smartfarm_orders";
const MAX_ORDERS = 10;

const TRACK_STEPS = [
    { key: "diterima", label: "Diterima", icon: "📥", desc: "Pesanan sudah masuk dan menunggu diproses." },
    { key: "diproses", label: "Diproses", icon: "⚙️", desc: "Tim Farm Smart sedang menyiapkan pesanan Anda." },
    { key: "dikemas",  label: "Dikemas",  icon: "📦", desc: "Pesanan dikemas vakum dan cold-chain 2°C." },
    { key: "dikirim",  label: "Dikirim",  icon: "🚚", desc: "Kurir cold-chain sedang menuju alamat Anda." },
    { key: "selesai",  label: "Selesai",  icon: "✅", desc: "Pesanan sudah sampai. Terima kasih sudah berbelanja!" }
];
// Menit sejak pesanan dibuat untuk tiap tahap (mode simulasi/demo).
// Untuk toko sungguhan, ganti jadi mis. [0, 30, 90, 180, 360] atau ambil status dari server.
const TRACK_MINUTES = [0, 1, 3, 6, 10];

function pad2(n) { return String(n).padStart(2, "0"); }

function generateOrderId() {
    const d = new Date();
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `SF-${String(d.getFullYear()).slice(2)}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}-${rand}`;
}

function getOrders() {
    try {
        const list = JSON.parse(localStorage.getItem(ORDERS_KEY));
        if (!Array.isArray(list)) return [];
        return list.filter(o => o && Array.isArray(o.items) && o.items.length).map(o => {
            if (o.id) return o;
            const d = new Date(o.time);   // pesanan versi lama belum punya nomor
            const tail = (isNaN(d) ? 0 : d.getTime()).toString(36).slice(-4).toUpperCase();
            return { ...o, id: `SF-${isNaN(d) ? "000000" : String(d.getFullYear()).slice(2) + pad2(d.getMonth() + 1) + pad2(d.getDate())}-${tail}` };
        });
    } catch (err) {
        return [];
    }
}

function saveOrders(list) {
    try { localStorage.setItem(ORDERS_KEY, JSON.stringify(list.slice(0, MAX_ORDERS))); } catch (err) { /* abaikan */ }
}

function saveOrder(order) {
    const list = getOrders();
    list.unshift(order);
    saveOrders(list);
}

function formatOrderDate(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "-";
    return d.toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function fmtClock(ms) {
    return new Date(ms).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

function getTrackStep(order) {
    if (typeof order.step === "number") return Math.min(Math.max(order.step, 0), TRACK_STEPS.length - 1);
    const mins = (Date.now() - new Date(order.time).getTime()) / 60000;
    let step = 0;
    TRACK_MINUTES.forEach((m, i) => { if (mins >= m) step = i; });
    return step;
}

// Untuk uji coba di konsol: setOrderStatus("SF-261214-AB12", "dikirim")
window.setOrderStatus = function (id, status) {
    const list = getOrders();
    const o = list.find(x => x.id === id);
    if (!o) return "Nomor pesanan tidak ditemukan";
    const i = typeof status === "number" ? status : TRACK_STEPS.findIndex(s => s.key === status);
    if (i < 0 || i >= TRACK_STEPS.length) return "Status tidak valid";
    o.step = i;
    saveOrders(list);
    renderLastOrder(); renderOrdersList(); refreshOrdersBadge();
    return "OK";
};

function trackerHtml(order) {
    const step = getTrackStep(order);
    const last = TRACK_STEPS.length - 1;
    const t0 = new Date(order.time).getTime();
    const items = TRACK_STEPS.map((s, i) => {
        const cls = step === last || i < step ? "done" : i === step ? "current" : "";
        const time = i <= step && !isNaN(t0) ? fmtClock(t0 + TRACK_MINUTES[i] * 60000) : "";
        return `<li class="${cls}"><span class="trk-dot">${cls === "done" ? "✓" : s.icon}</span><strong>${s.label}</strong><small>${time}</small></li>`;
    }).join("");
    return `<ol class="trk" aria-label="Status pesanan">${items}</ol><p class="trk-desc">${TRACK_STEPS[step].desc}</p>`;
}

function statusPillHtml(order) {
    const step = getTrackStep(order);
    const done = step === TRACK_STEPS.length - 1;
    return `<span class="ord-status${done ? " done" : ""}">${TRACK_STEPS[step].icon} ${TRACK_STEPS[step].label}</span>`;
}

function orderItemsHtml(o, limit) {
    const shown = limit ? o.items.slice(0, limit) : o.items;
    const more = limit && o.items.length > limit ? `<li class="lo-more-line">+ ${o.items.length - limit} produk lainnya</li>` : "";
    return `<ul class="lo-items">${shown.map(it =>
        `<li><span>${it.qty} × ${escapeHtml(it.name)}</span><strong>${formatRp(it.price * it.qty)}</strong></li>`).join("")}${more}</ul>`;
}

// Masukkan isi pesanan lama ke keranjang (harga terbaru, jumlah dibatasi stok)
function reorder(idx) {
    const order = getOrders()[idx];
    if (!order) return;
    const cart = getCart();
    let added = 0;
    const limitedNames = [];
    order.items.forEach(it => {
        const p = products.find(x => x.id === it.id);
        if (!p) return;
        const existing = cart.find(c => c.id === it.id);
        const room = Math.max(getStock(it.id) - (existing ? existing.qty : 0), 0);
        const take = Math.min(it.qty, room);
        if (take < it.qty) limitedNames.push(p.name);
        if (take <= 0) return;
        if (existing) existing.qty += take;
        else cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, weight: p.weight, qty: take });
        added++;
    });
    if (!added) {
        showToast("⚠️ Produk di pesanan ini sedang habis.");
        return;
    }
    saveCart(cart);
    closeOrdersModal();

    const note = limitedNames.length
        ? ` Jumlah ${limitedNames[0]}${limitedNames.length > 1 ? " dan lainnya" : ""} disesuaikan dengan stok.`
        : "";
    if (document.getElementById("checkout-cart-list")) {
        renderCheckout(true);
        showToast("✓ Pesanan sebelumnya dimasukkan ke keranjang." + note);
        const layout = document.querySelector(".checkout-layout");
        if (layout) layout.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
    } else {
        window.location.href = "checkout.html";
    }
}

function handleOrderAction(btn) {
    const act = btn.dataset.act;
    if (act === "reorder") reorder(+btn.dataset.idx);
    else if (act === "track") openOrdersModal(btn.dataset.id);
    else if (act === "clear") {
        if (!window.confirm("Hapus semua riwayat pesanan di perangkat ini?")) return;
        try { localStorage.removeItem(ORDERS_KEY); } catch (err) { /* abaikan */ }
        renderLastOrder(); renderOrdersList(); refreshOrdersBadge();
    }
}

/* ---------- Kotak "Pesanan Terakhir Anda" (Beranda & Checkout) ---------- */
function renderLastOrder() {
    const onCheckout = document.querySelector(".checkout-layout");
    const onHome = document.querySelector(".hero-grid");
    if (!onCheckout && !onHome) return;

    let box = document.getElementById("last-order-box");
    const orders = getOrders();
    if (!orders.length) { if (box) box.remove(); return; }

    if (!box) {
        box = document.createElement("section");
        box.id = "last-order-box";
        box.className = "last-order";
        box.addEventListener("click", e => {
            const btn = e.target.closest("[data-act]");
            if (btn) handleOrderAction(btn);
        });
        if (onCheckout) onCheckout.before(box); else onHome.after(box);
    }

    const o = orders[0];
    box.innerHTML = `
        <div class="lo-head">
            <div>
                <h3>🧾 Pesanan Terakhir Anda</h3>
                <small>${escapeHtml(o.id)} · ${escapeHtml(formatOrderDate(o.time))}</small>
            </div>
            ${statusPillHtml(o)}
        </div>
        ${trackerHtml(o)}
        ${deliveryInfoHtml(o)}
        ${orderItemsHtml(o, 3)}
        <div class="lo-sum">
            <div><span>Pembayaran</span><strong>${escapeHtml(o.metode)}</strong></div>
            <div class="lo-total"><span>Total</span><strong>${formatRp(o.total)}</strong></div>
        </div>
        <div class="lo-actions">
            <button type="button" class="btn btn-emerald" data-act="track" data-id="${escapeHtml(o.id)}">📦 Lacak Pesanan</button>
            <button type="button" class="btn btn-outline" data-act="reorder" data-idx="0">🔁 Pesan Lagi</button>
            ${orders.length > 1 ? `<button type="button" class="lo-clear" data-act="track" data-id="">Lihat semua pesanan (${orders.length})</button>` : ""}
        </div>
    `;
    updateCourierMaps();
}

/* ---------- Jendela "Pesanan Saya" ---------- */
let ordersModal = null;

function orderCardHtml(o, idx, open) {
    const step = getTrackStep(o);
    const done = step === TRACK_STEPS.length - 1;
    const qty = o.items.reduce((s, i) => s + i.qty, 0);
    const wa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo Farm Smart, saya ingin menanyakan pesanan ${o.id}.`)}`;
    return `
        <article class="ord-card${done ? " is-done" : ""}" id="ord-${escapeHtml(o.id)}">
            <div class="ord-head">
                <div>
                    <strong class="ord-id">${escapeHtml(o.id)}</strong>
                    <small>${escapeHtml(formatOrderDate(o.time))} · ${qty} item</small>
                </div>
                ${statusPillHtml(o)}
            </div>
            ${trackerHtml(o)}
            ${deliveryInfoHtml(o)}
            <details class="ord-items"${open ? " open" : ""}>
                <summary>Rincian pesanan · ${formatRp(o.total)}</summary>
                ${orderItemsHtml(o)}
                ${orderReviewLinksHtml(o, done)}
                <div class="lo-sum">
                    <div><span>Ongkir</span><strong>${o.shipping === 0 ? "GRATIS" : formatRp(o.shipping)}</strong></div>
                    <div><span>Pembayaran</span><strong>${escapeHtml(o.metode)}</strong></div>
                    <div class="lo-total"><span>Total</span><strong>${formatRp(o.total)}</strong></div>
                </div>
            </details>
            <div class="ord-actions">
                <button type="button" class="btn btn-emerald" data-act="reorder" data-idx="${idx}">🔁 Pesan Lagi</button>
                <a class="btn btn-outline" href="${wa}" target="_blank" rel="noopener">💬 Tanya via WhatsApp</a>
            </div>
        </article>`;
}

function renderOrdersList() {
    const listEl = document.getElementById("orders-list");
    if (!listEl || !ordersModal) return;
    const qEl = document.getElementById("orders-q");
    const q = (qEl ? qEl.value : "").trim().toLowerCase();
    const all = getOrders();
    const rows = all.map((o, idx) => ({ o, idx })).filter(({ o }) => !q || o.id.toLowerCase().includes(q));

    if (!all.length) {
        listEl.innerHTML = `<div class="orders-empty"><p>Belum ada pesanan di perangkat ini.</p><a href="produk.html" class="btn btn-emerald">Mulai Belanja</a></div>`;
    } else if (!rows.length) {
        listEl.innerHTML = `<div class="orders-empty"><p>Tidak ada pesanan dengan nomor tersebut.</p></div>`;
    } else {
        listEl.innerHTML = rows.map(({ o, idx }) => orderCardHtml(o, idx, o.id === ordersModal.focusId)).join("");
    }
    updateCourierMaps();
}

function openOrdersModal(focusId) {
    if (ordersModal) {
        ordersModal.focusId = focusId || "";
        renderOrdersList();
        return;
    }
    const backdrop = document.createElement("div");
    backdrop.className = "orders-backdrop";
    backdrop.innerHTML = `
        <div class="orders-modal" role="dialog" aria-modal="true" aria-labelledby="orders-title">
            <div class="orders-top">
                <div>
                    <h3 id="orders-title">📦 Pesanan Saya</h3>
                    <small>Lacak status dan lihat riwayat pesanan Anda</small>
                </div>
                <button type="button" class="orders-close" aria-label="Tutup">✕</button>
            </div>
            <div class="orders-search">
                <input type="search" id="orders-q" placeholder="Cari nomor pesanan, mis. SF-261214-AB12" autocomplete="off">
            </div>
            <div class="orders-list" id="orders-list"></div>
            <div class="orders-foot">
                <small>Status diperbarui otomatis.</small>
                <button type="button" class="lo-clear" data-act="clear">Hapus semua riwayat</button>
            </div>
        </div>`;
    document.body.appendChild(backdrop);

    const onKey = ev => { if (ev.key === "Escape") closeOrdersModal(); };
    document.addEventListener("keydown", onKey);
    ordersModal = { el: backdrop, focusId: focusId || "", onKey };

    backdrop.addEventListener("click", e => {
        if (e.target === backdrop || e.target.closest(".orders-close")) { closeOrdersModal(); return; }
        const btn = e.target.closest("[data-act]");
        if (btn) handleOrderAction(btn);
    });
    backdrop.querySelector("#orders-q").addEventListener("input", renderOrdersList);

    renderOrdersList();
    if (focusId) {
        const card = document.getElementById("ord-" + focusId);
        if (card) card.scrollIntoView({ block: "nearest" });
    }
}

function closeOrdersModal() {
    if (!ordersModal) return;
    document.removeEventListener("keydown", ordersModal.onKey);
    ordersModal.el.remove();
    ordersModal = null;
}

/* ---------- Tombol 📦 di menu & pemantau status ---------- */
function refreshOrdersBadge() {
    const badge = document.querySelector(".orders-badge");
    if (!badge) return;
    const active = getOrders().filter(o => getTrackStep(o) < TRACK_STEPS.length - 1).length;
    badge.textContent = active;
    badge.hidden = active === 0;
}

function initOrdersNav() {
    const actions = document.querySelector(".nav-actions");
    if (!actions || document.getElementById("orders-nav-btn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "orders-nav-btn";
    btn.className = "cart-icon-btn orders-nav-btn";
    btn.title = "Lacak Pesanan";
    btn.setAttribute("aria-label", "Lacak Pesanan");
    btn.innerHTML = `📦 <span class="orders-badge" hidden>0</span>`;
    btn.addEventListener("click", () => openOrdersModal());
    actions.insertBefore(btn, actions.querySelector(".cart-icon-btn"));
    refreshOrdersBadge();
}

function startOrderWatcher() {
    const check = () => {
        const list = getOrders();
        let dirty = false, news = null;
        list.forEach(o => {
            const step = getTrackStep(o);
            if (typeof o.notified !== "number") { o.notified = step; dirty = true; return; }
            if (step > o.notified) {
                o.notified = step;
                dirty = true;
                if (!news) news = { o, step };
            }
        });
        if (dirty) saveOrders(list);
        if (news) showToast(`${TRACK_STEPS[news.step].icon} Pesanan ${news.o.id}: ${TRACK_STEPS[news.step].label}`);
        if (news) { renderLastOrder(); renderOrdersList(); }
        refreshOrdersBadge();
        refreshStockUi();
    };
    check();
    setInterval(check, 10000);

    // Perubahan dari tab/jendela lain ikut tampil langsung
    window.addEventListener("storage", e => {
        if (e.key === STOCK_KEY || e.key === "smartfarm_cart") refreshStockUi();
        if (e.key === ORDERS_KEY) { renderLastOrder(); renderOrdersList(); refreshOrdersBadge(); }
    });
}


/* =========================================================
   Jadwal Pengiriman (pilih tanggal & jam di Checkout)
   ========================================================= */
const DELIVERY_SLOTS = [
    { id: "s1", start: 6,  end: 9 },
    { id: "s2", start: 9,  end: 12 },
    { id: "s3", start: 12, end: 15 },
    { id: "s4", start: 15, end: 18 },
    { id: "s5", start: 18, end: 20 }     // jam operasional 06.00 - 20.00 WIB
];
const DELIVERY_DAYS = 7;          // berapa hari ke depan yang bisa dipilih
const DELIVERY_LEAD_MIN = 120;    // pesanan butuh waktu dikemas: slot hari ini baru buka 2 jam sebelum mulai
const SLOT_CAPACITY = 5;          // maks. pesanan per slot (dihitung dari riwayat di perangkat ini; untuk toko sungguhan hitung di server)

function dateKey(d) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
function slotLabel(slot) { return `${pad2(slot.start)}.00–${pad2(slot.end)}.00 WIB`; }
function parseDateKey(key) { const [y, m, d] = key.split("-").map(Number); return new Date(y, m - 1, d); }

// "ok" = bisa dipilih, "lewat" = terlalu mepet/sudah lewat, "penuh" = kuota habis
function slotStatus(key, slot) {
    const d = parseDateKey(key);
    d.setHours(slot.start, 0, 0, 0);
    if (d.getTime() - Date.now() < DELIVERY_LEAD_MIN * 60000) return "lewat";
    const used = getOrders().filter(o => o.schedule && o.schedule.date === key && o.schedule.slot === slot.id).length;
    return used >= SLOT_CAPACITY ? "penuh" : "ok";
}

function scheduleDateText(key, long) {
    return parseDateKey(key).toLocaleDateString("id-ID", long
        ? { weekday: "long", day: "numeric", month: "long", year: "numeric" }
        : { weekday: "short", day: "numeric", month: "short" });
}

function getSelectedSchedule() {
    const root = document.getElementById("delivery-schedule");
    if (!root) return null;
    const dEl = root.querySelector('input[name="ds-date"]:checked');
    const sEl = root.querySelector('input[name="ds-slot"]:checked');
    if (!dEl || !sEl) return null;
    const slotObj = DELIVERY_SLOTS.find(s => s.id === sEl.value);
    if (!slotObj) return null;
    return { date: dEl.value, slotObj, label: `${scheduleDateText(dEl.value, true)}, ${slotLabel(slotObj)}` };
}

function renderDeliverySchedule() {
    const root = document.getElementById("delivery-schedule");
    if (!root) return;

    const prevDate = (root.querySelector('input[name="ds-date"]:checked') || {}).value;
    const prevSlot = (root.querySelector('input[name="ds-slot"]:checked') || {}).value;

    const days = [];
    for (let i = 0; i < DELIVERY_DAYS; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i);
        const key = dateKey(d);
        const open = DELIVERY_SLOTS.some(s => slotStatus(key, s) === "ok");
        days.push({ key, open, tag: i === 0 ? "Hari ini" : i === 1 ? "Besok" : "" });
    }

    const firstOpen = days.find(d => d.open);
    if (!firstOpen) {
        root.innerHTML = `
            <div class="ds-title">🗓️ Jadwal Pengiriman</div>
            <p class="ds-empty">Belum ada slot pengiriman yang tersedia dalam ${DELIVERY_DAYS} hari ke depan. Silakan hubungi kami lewat WhatsApp.</p>`;
        return;
    }
    const chosen = days.find(d => d.key === prevDate && d.open) || firstOpen;

    root.innerHTML = `
        <div class="ds-title">🗓️ Jadwal Pengiriman</div>
        <div class="ds-dates" role="radiogroup" aria-label="Tanggal pengiriman">
            ${days.map(d => `
                <label class="ds-chip${d.open ? "" : " is-off"}">
                    <input type="radio" name="ds-date" value="${d.key}" ${d.open ? "" : "disabled"} ${d.key === chosen.key ? "checked" : ""} required>
                    <span><small>${d.tag || "&nbsp;"}</small><strong>${escapeHtml(scheduleDateText(d.key))}</strong></span>
                </label>`).join("")}
        </div>
        <div class="ds-slots" role="radiogroup" aria-label="Jam pengiriman"></div>
        <p class="ds-note">Jam operasional 06.00–20.00 WIB. Slot hari ini dibuka minimal 2 jam setelah pesanan agar sempat dikemas cold-chain.</p>`;

    const slotsEl = root.querySelector(".ds-slots");
    const fillSlots = (key, keepSlot) => {
        const statuses = DELIVERY_SLOTS.map(s => ({ s, st: slotStatus(key, s) }));
        const pick = statuses.find(x => x.s.id === keepSlot && x.st === "ok") || statuses.find(x => x.st === "ok");
        slotsEl.innerHTML = statuses.map(({ s, st }) => `
            <label class="ds-chip ds-slot${st === "ok" ? "" : " is-off"}">
                <input type="radio" name="ds-slot" value="${s.id}" ${st === "ok" ? "" : "disabled"} ${pick && pick.s.id === s.id ? "checked" : ""} required>
                <span><strong>${slotLabel(s)}</strong><small>${st === "ok" ? "Tersedia" : st === "penuh" ? "Penuh" : "Tidak tersedia"}</small></span>
            </label>`).join("");
    };
    fillSlots(chosen.key, prevSlot);

    root.querySelectorAll('input[name="ds-date"]').forEach(inp =>
        inp.addEventListener("change", () => fillSlots(inp.value, (root.querySelector('input[name="ds-slot"]:checked') || {}).value)));
}

function initDeliverySchedule() {
    if (!document.getElementById("delivery-schedule")) return;
    renderDeliverySchedule();
    setInterval(renderDeliverySchedule, 60000);   // slot yang waktunya lewat ikut nonaktif
}

/* =========================================================
   Peta Pengiriman (posisi kurir & perjalanan pesanan)
   ========================================================= */
// Isi dengan alamat API pelacakan kurir bila sudah punya, mis. "https://api.tokoanda.com/track".
// Diminta: GET {TRACKING_API}?order=SF-xxxx  →  { "progress": 0..1, "etaMin": 12 }
// Jika kosong / gagal, peta memakai simulasi berdasarkan status pesanan.
const TRACKING_API = "";
const courierLive = {};   // id pesanan -> { progress, etaMin, ts }

function courierState(o) {
    const step = getTrackStep(o);
    const last = TRACK_STEPS.length - 1;
    const live = courierLive[o.id];
    if (step === last) return { step, progress: 1, etaMin: 0 };
    if (step < 3) return { step, progress: 0, etaMin: null };
    if (live && Date.now() - live.ts < 90000) return { step, progress: live.progress, etaMin: live.etaMin };
    if (typeof o.step === "number") return { step, progress: 0.5, etaMin: 5 };   // status diatur manual
    const mins = (Date.now() - new Date(o.time).getTime()) / 60000;
    const span = TRACK_MINUTES[last] - TRACK_MINUTES[3];
    const p = Math.min(Math.max((mins - TRACK_MINUTES[3]) / span, 0), 1);
    return { step, progress: p, etaMin: Math.max(Math.ceil(TRACK_MINUTES[last] - mins), 1) };
}

function courierStatusText(o, st) {
    if (st.step === TRACK_STEPS.length - 1) return "✅ Pesanan sudah tiba di alamat Anda.";
    if (st.step < 3) return `⏳ Kurir belum berangkat. ${TRACK_STEPS[st.step].desc}`;
    return `🚚 Kurir menuju alamat Anda · estimasi ±${st.etaMin} menit lagi`;
}

function deliveryInfoHtml(o) {
    const st = courierState(o);
    const sched = o.schedule
        ? `<div class="dl-sched">🗓️ <span>Jadwal kirim</span> <strong>${escapeHtml(o.schedule.label)}</strong></div>`
        : "";
    return `
        ${sched}
        <details class="ord-map"${st.step === 3 ? " open" : ""}>
            <summary>🗺️ Peta Pengiriman</summary>
            <div class="dmap" data-oid="${escapeHtml(o.id)}">
                <svg viewBox="0 0 320 170" role="img" aria-label="Peta perjalanan kurir dari kandang Farm Smart ke alamat Anda">
                    <rect width="320" height="170" class="dm-bg"/>
                    <g class="dm-roads">
                        <path d="M0 40H320M0 95H320M0 145H320M55 0V170M140 0V170M225 0V170M290 0V170"/>
                    </g>
                    <rect x="146" y="102" width="72" height="36" rx="8" class="dm-park"/>
                    <path class="dm-route-base" d="M36 130 C80 130 90 74 140 82 S210 120 244 78 S268 50 284 46"/>
                    <path class="dm-route-done" d="M36 130 C80 130 90 74 140 82 S210 120 244 78 S268 50 284 46"/>
                    <g transform="translate(36 130)"><circle r="14" class="dm-pin dm-pin-farm"/><text class="dm-emoji" text-anchor="middle" dy="5">🐔</text></g>
                    <g transform="translate(284 46)"><circle r="14" class="dm-pin dm-pin-home"/><text class="dm-emoji" text-anchor="middle" dy="5">🏠</text></g>
                    <g class="dm-courier"><circle r="15" class="dm-courier-bg"/><text class="dm-emoji" text-anchor="middle" dy="5">🚚</text></g>
                </svg>
                <div class="dm-legend"><span>🐔 Kandang Farm Smart</span><span>🏠 Alamat Anda</span></div>
                <p class="dm-status"></p>
            </div>
        </details>`;
}

function updateCourierMaps() {
    const maps = document.querySelectorAll(".dmap[data-oid]");
    if (!maps.length) return;
    const orders = getOrders();
    maps.forEach(m => {
        const o = orders.find(x => x.id === m.dataset.oid);
        if (!o) return;
        const st = courierState(o);
        const txt = m.querySelector(".dm-status");
        if (txt) txt.textContent = courierStatusText(o, st);

        const route = m.querySelector(".dm-route-done");
        const courier = m.querySelector(".dm-courier");
        if (!route || !courier) return;
        let len = 0;
        try { len = route.getTotalLength(); } catch (err) { len = 0; }
        if (!len) return;   // peta sedang tersembunyi (details tertutup)
        const pt = route.getPointAtLength(len * st.progress);
        route.style.strokeDasharray = len;
        route.style.strokeDashoffset = len * (1 - st.progress);
        courier.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
        courier.classList.toggle("is-idle", st.step < 3);
        if (!m.classList.contains("is-ready")) requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add("is-ready")));
    });
}

// Ambil posisi kurir dari sistem pelacakan (hanya jika TRACKING_API diisi)
function pollCourierApi() {
    if (!TRACKING_API) return;
    getOrders().filter(o => getTrackStep(o) === 3).forEach(o => {
        fetch(`${TRACKING_API}?order=${encodeURIComponent(o.id)}`)
            .then(r => r.ok ? r.json() : Promise.reject())
            .then(d => {
                if (typeof d.progress !== "number") return;
                courierLive[o.id] = { progress: Math.min(Math.max(d.progress, 0), 1), etaMin: Math.max(Math.round(d.etaMin || 1), 1), ts: Date.now() };
                updateCourierMaps();
            })
            .catch(() => { /* pakai simulasi */ });
    });
}

function initCourierMaps() {
    // Peta di dalam <details> baru bisa dihitung setelah dibuka
    document.addEventListener("toggle", e => {
        if (e.target.matches && e.target.matches("details.ord-map")) updateCourierMaps();
    }, true);
    updateCourierMaps();
    setInterval(updateCourierMaps, 3000);
    pollCourierApi();
    setInterval(pollCourierApi, 15000);
}

document.addEventListener("DOMContentLoaded", () => {
    initDeliverySchedule();
    initCourierMaps();
});


/* =========================================================
   Wishlist Produk Favorit (localStorage: smartfarm_wishlist)
   ========================================================= */
const WISH_KEY = "smartfarm_wishlist";
let wishModal = null;

function getWishlist() {
    try {
        const l = JSON.parse(localStorage.getItem(WISH_KEY));
        return Array.isArray(l) ? l.filter(id => products.some(p => p.id === id)) : [];
    } catch (err) {
        return [];
    }
}

function saveWishlist(list) {
    try { localStorage.setItem(WISH_KEY, JSON.stringify(list)); } catch (err) { /* abaikan */ }
}

function isWished(id) { return getWishlist().includes(id); }

function wishBtnHtml(id) {
    const on = isWished(id);
    return `<button type="button" class="wish-btn${on ? " is-on" : ""}" data-wish-id="${id}" aria-pressed="${on}" aria-label="${on ? "Hapus dari wishlist" : "Simpan ke wishlist"}" title="${on ? "Hapus dari wishlist" : "Simpan ke wishlist"}">${on ? "♥" : "♡"}</button>`;
}

function toggleWish(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    const list = getWishlist();
    const i = list.indexOf(id);
    if (i >= 0) {
        list.splice(i, 1);
        showToast(`💔 ${p.name} dihapus dari wishlist.`);
    } else {
        list.unshift(id);
        showToast(`❤️ ${p.name} disimpan ke wishlist.`);
    }
    saveWishlist(list);
    refreshWishUi();
}

function refreshWishUi() {
    const list = getWishlist();
    document.querySelectorAll("[data-wish-id]").forEach(btn => {
        const on = list.includes(+btn.dataset.wishId);
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", String(on));
        if (btn.classList.contains("wish-detail")) {
            btn.textContent = on ? "♥ Tersimpan di Wishlist" : "♡ Simpan ke Wishlist";
        } else {
            btn.textContent = on ? "♥" : "♡";
            btn.title = on ? "Hapus dari wishlist" : "Simpan ke wishlist";
            btn.setAttribute("aria-label", btn.title);
        }
    });
    const badge = document.querySelector(".wish-badge");
    if (badge) {
        badge.textContent = list.length;
        badge.hidden = list.length === 0;
    }
    renderWishList();
}

function renderWishList() {
    const listEl = document.getElementById("wish-list");
    if (!listEl || !wishModal) return;
    const items = getWishlist().map(id => products.find(p => p.id === id)).filter(Boolean);
    const addAll = document.getElementById("wish-add-all");
    if (addAll) addAll.hidden = items.length === 0;

    if (!items.length) {
        listEl.innerHTML = `
            <div class="orders-empty">
                <p>Wishlist masih kosong.<br>Ketuk ikon ♡ di produk untuk menyimpannya di sini.</p>
                <a href="produk.html" class="btn btn-emerald">Lihat Katalog Produk</a>
            </div>`;
        return;
    }
    listEl.innerHTML = items.map(p => {
        const r = ratingOf(p);
        const out = getStock(p.id) === 0;
        return `
            <article class="wish-item">
                <a href="detail.html?id=${p.id}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy"></a>
                <div class="wish-info">
                    <a href="detail.html?id=${p.id}" class="wish-name">${escapeHtml(p.name)}</a>
                    <div class="rating-line"><span>★ ${r.avg}</span> · ${r.count} ulasan · ${escapeHtml(p.weight)}</div>
                    <div class="wish-price"><span class="old-price">${formatRp(p.oldPrice)}</span> <strong>${formatRp(p.price)}</strong></div>
                    <div class="stock-line ${stockClass(p.id)}" data-stock-id="${p.id}">${stockText(p.id)}</div>
                </div>
                <div class="wish-actions">
                    <button type="button" class="btn btn-emerald" data-wish-cart="${p.id}"${out ? " disabled" : ""}>${out ? "Habis" : "+ Keranjang"}</button>
                    <button type="button" class="lo-clear" data-wish-id="${p.id}">Hapus</button>
                </div>
            </article>`;
    }).join("");
}

function openWishModal() {
    if (wishModal) return;
    const backdrop = document.createElement("div");
    backdrop.className = "orders-backdrop";
    backdrop.innerHTML = `
        <div class="orders-modal" role="dialog" aria-modal="true" aria-labelledby="wish-title">
            <div class="orders-top">
                <div>
                    <h3 id="wish-title">❤️ Wishlist Saya</h3>
                    <small>Produk favorit yang bisa Anda beli kapan saja</small>
                </div>
                <button type="button" class="orders-close" aria-label="Tutup">✕</button>
            </div>
            <div class="orders-list" id="wish-list"></div>
            <div class="orders-foot">
                <small>Disimpan di perangkat ini.</small>
                <button type="button" class="btn btn-emerald" id="wish-add-all">🛒 Masukkan Semua ke Keranjang</button>
            </div>
        </div>`;
    document.body.appendChild(backdrop);

    const onKey = ev => { if (ev.key === "Escape") closeWishModal(); };
    document.addEventListener("keydown", onKey);
    wishModal = { el: backdrop, onKey };

    backdrop.addEventListener("click", e => {
        if (e.target === backdrop || e.target.closest(".orders-close")) { closeWishModal(); return; }
        const addBtn = e.target.closest("[data-wish-cart]");
        if (addBtn) { addToCart(+addBtn.dataset.wishCart, 1); renderWishList(); return; }
        if (e.target.closest("#wish-add-all")) wishAddAll();
    });
    renderWishList();
}

function closeWishModal() {
    if (!wishModal) return;
    document.removeEventListener("keydown", wishModal.onKey);
    wishModal.el.remove();
    wishModal = null;
}

function wishAddAll() {
    let added = 0, skipped = 0;
    getWishlist().forEach(id => {
        const room = getStock(id) - cartQtyOf(id);
        if (room <= 0) { skipped++; return; }
        const p = products.find(x => x.id === id);
        const cart = getCart();
        const ex = cart.find(c => c.id === id);
        if (ex) ex.qty += 1;
        else cart.push({ id: p.id, name: p.name, price: p.price, image: p.image, weight: p.weight, qty: 1 });
        saveCart(cart);
        added++;
    });
    showToast(added
        ? `✓ ${added} produk wishlist masuk ke keranjang.` + (skipped ? ` ${skipped} produk dilewati (stok habis).` : "")
        : "⚠️ Tidak ada produk yang bisa ditambahkan (stok habis).");
    renderWishList();
}

function initWishlist() {
    document.addEventListener("click", e => {
        const btn = e.target.closest("[data-wish-id]");
        if (!btn) return;
        e.preventDefault();
        toggleWish(+btn.dataset.wishId);
        restartAnim(btn, "wish-pop");
    });

    const actions = document.querySelector(".nav-actions");
    if (actions && !document.getElementById("wish-nav-btn")) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = "wish-nav-btn";
        btn.className = "cart-icon-btn orders-nav-btn";
        btn.title = "Wishlist Saya";
        btn.setAttribute("aria-label", "Wishlist Saya");
        btn.innerHTML = `❤️ <span class="orders-badge wish-badge" hidden>0</span>`;
        btn.addEventListener("click", openWishModal);
        actions.insertBefore(btn, actions.querySelector(".cart-icon-btn"));
    }

    // Halaman detail: tombol wishlist di samping tombol keranjang
    const addDetail = document.getElementById("btn-add-detail");
    const stockEl = document.querySelector(".stock-inline[data-stock-id]");
    if (addDetail && stockEl && !document.querySelector(".wish-detail")) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "btn btn-outline wish-detail";
        b.dataset.wishId = stockEl.dataset.stockId;
        addDetail.after(b);
    }

    refreshWishUi();
    window.addEventListener("storage", e => { if (e.key === WISH_KEY) refreshWishUi(); });
}


/* =========================================================
   Review & Rating Pelanggan (localStorage: smartfarm_reviews)
   ========================================================= */
const REVIEWS_KEY = "smartfarm_reviews";
const REVIEW_NAME_KEY = "smartfarm_review_name";
// true  = hanya pelanggan yang pesanannya sudah "Selesai" yang bisa menulis ulasan
// false = semua pengunjung boleh menulis ulasan (berguna untuk demo)
const REVIEW_REQUIRES_PURCHASE = true;
const REVIEW_MAX_PHOTOS = 2;

function getReviews() {
    try {
        const l = JSON.parse(localStorage.getItem(REVIEWS_KEY));
        return Array.isArray(l) ? l : [];
    } catch (err) {
        return [];
    }
}

function saveReviews(list) {
    try {
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(list));
        return true;
    } catch (err) {
        return false;   // penyimpanan penuh
    }
}

function reviewsOf(pid) {
    return getReviews().filter(r => r.pid === pid).sort((a, b) => new Date(b.time) - new Date(a.time));
}

function getReview(pid) { return getReviews().find(r => r.pid === pid) || null; }

// Rating gabungan: nilai awal produk + ulasan baru dari pelanggan
function ratingOf(p) {
    const own = getReviews().filter(r => r.pid === p.id);
    const base = parseFloat(p.rating) || 0;
    const n = p.reviews + own.length;
    const sum = base * p.reviews + own.reduce((s, r) => s + r.stars, 0);
    return { avg: n ? +(sum / n).toFixed(2) : 0, count: n, written: own.length };
}

function hasDelivered(pid) {
    const last = TRACK_STEPS.length - 1;
    return getOrders().some(o => getTrackStep(o) === last && o.items.some(i => i.id === pid));
}

function hasPendingOrder(pid) {
    const last = TRACK_STEPS.length - 1;
    return getOrders().some(o => getTrackStep(o) < last && o.items.some(i => i.id === pid));
}

function starsHtml(n) {
    const full = Math.round(n);
    return `<span class="rv-stars" aria-label="${n} dari 5 bintang">${"★".repeat(full)}<span class="rv-off">${"★".repeat(5 - full)}</span></span>`;
}

function orderReviewLinksHtml(o, done) {
    if (!done) return "";
    const links = o.items.map(it =>
        `<a href="detail.html?id=${it.id}#reviews">${getReview(it.id) ? "✓ " : "⭐ "}${escapeHtml(it.name)}</a>`).join("");
    return `<div class="ord-rv"><small>Beri ulasan untuk produk yang sudah Anda terima:</small>${links}</div>`;
}

function compressImage(file, maxSide = 720, quality = 0.72) {
    return new Promise((resolve, reject) => {
        if (!file || !/^image\//.test(file.type)) { reject(new Error("bukan gambar")); return; }
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const k = Math.min(1, maxSide / Math.max(img.width, img.height));
            const c = document.createElement("canvas");
            c.width = Math.max(1, Math.round(img.width * k));
            c.height = Math.max(1, Math.round(img.height * k));
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            resolve(c.toDataURL("image/jpeg", quality));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("gagal dibaca")); };
        img.src = url;
    });
}

function formatReviewDate(iso) {
    const d = new Date(iso);
    return isNaN(d) ? "" : d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function openLightbox(src) {
    const bd = document.createElement("div");
    bd.className = "orders-backdrop rv-lightbox";
    bd.innerHTML = `<img src="${escapeHtml(src)}" alt="Foto ulasan pelanggan"><button type="button" class="orders-close" aria-label="Tutup">✕</button>`;
    const close = () => { document.removeEventListener("keydown", onKey); bd.remove(); };
    const onKey = ev => { if (ev.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    bd.addEventListener("click", close);
    document.body.appendChild(bd);
}

function initReviews() {
    const root = document.getElementById("detail-product-root");
    if (!root || document.getElementById("reviews")) return;
    const params = new URLSearchParams(window.location.search);
    const product = products.find(p => p.id === (parseInt(params.get("id")) || 1)) || products[0];
    const pid = product.id;
    let stars = 0;
    let photos = [];
    let editing = false;

    root.insertAdjacentHTML("beforeend", `
        <section class="rv-section" id="reviews">
            <div class="section-row-header">
                <h2 class="section-heading" style="font-size: 1.5rem; margin-bottom: 0;">Ulasan Pelanggan</h2>
            </div>
            <div class="rv-layout">
                <aside class="panel-card rv-summary" id="rv-summary"></aside>
                <div class="rv-main">
                    <div class="panel-card rv-form-card" id="rv-form-card"></div>
                    <div class="rv-list" id="rv-list"></div>
                </div>
            </div>
        </section>`);

    const summaryEl = document.getElementById("rv-summary");
    const formEl = document.getElementById("rv-form-card");
    const listEl = document.getElementById("rv-list");

    const renderSummary = () => {
        const r = ratingOf(product);
        const own = reviewsOf(pid);
        const bars = [5, 4, 3, 2, 1].map(n => {
            const c = own.filter(x => x.stars === n).length;
            const pct = own.length ? Math.round((c / own.length) * 100) : 0;
            return `<div class="rv-bar"><span>${n}★</span><div><i style="width:${pct}%"></i></div><small>${c}</small></div>`;
        }).join("");
        summaryEl.innerHTML = `
            <div class="rv-avg"><strong>${r.avg}</strong><span>/ 5</span></div>
            ${starsHtml(r.avg)}
            <p class="rv-count">${r.count} ulasan</p>
            <div class="rv-bars">${bars}</div>
            <small class="rv-note">Grafik di atas dihitung dari ${own.length} ulasan tertulis yang masuk di toko ini.</small>`;
        const hdr = document.getElementById("detail-rating");
        const cnt = document.getElementById("detail-rcount");
        if (hdr) hdr.textContent = `★ ${r.avg}`;
        if (cnt) cnt.textContent = r.count;
    };

    const renderPhotoPreview = () => {
        const box = document.getElementById("rv-previews");
        if (!box) return;
        box.innerHTML = photos.map((src, i) => `
            <div class="rv-thumb"><img src="${escapeHtml(src)}" alt="Foto ${i + 1}"><button type="button" data-rm-photo="${i}" aria-label="Hapus foto ${i + 1}">✕</button></div>`).join("");
        const pick = document.getElementById("rv-pick");
        if (pick) pick.hidden = photos.length >= REVIEW_MAX_PHOTOS;
    };

    const paintStars = () => {
        formEl.querySelectorAll(".rv-pick-star").forEach(b => {
            const on = +b.dataset.v <= stars;
            b.classList.toggle("on", on);
            b.setAttribute("aria-checked", String(+b.dataset.v === stars));
        });
        const lbl = document.getElementById("rv-star-label");
        if (lbl) lbl.textContent = ["Pilih bintang", "Sangat buruk", "Kurang puas", "Cukup", "Puas", "Sangat puas"][stars];
    };

    const renderForm = () => {
        const existing = getReview(pid);
        if (REVIEW_REQUIRES_PURCHASE && !hasDelivered(pid) && !existing) {
            formEl.innerHTML = `
                <h3 class="rv-form-title">✍️ Tulis Ulasan</h3>
                <p class="rv-locked">${hasPendingOrder(pid)
                    ? "Pesanan Anda untuk produk ini masih dalam proses. Ulasan bisa ditulis setelah status pesanan <strong>Selesai</strong>."
                    : "Ulasan dapat ditulis oleh pelanggan yang sudah menerima produk ini. Belanja dulu, lalu bagikan pengalaman Anda di sini."}</p>
                <div class="rv-locked-actions">
                    <button type="button" class="btn btn-outline" id="rv-open-orders">📦 Lihat Pesanan Saya</button>
                </div>`;
            return;
        }
        if (existing && !editing) {
            formEl.innerHTML = `
                <h3 class="rv-form-title">✅ Terima kasih atas ulasan Anda</h3>
                <p class="rv-locked">Ulasan Anda sudah tampil di bawah. Anda bisa memperbaruinya kapan saja.</p>
                <div class="rv-locked-actions"><button type="button" class="btn btn-outline" id="rv-edit">✏️ Edit Ulasan Saya</button></div>`;
            return;
        }
        if (existing && editing && !stars) {
            stars = existing.stars;
            photos = existing.photos.slice();
        }
        formEl.innerHTML = `
            <h3 class="rv-form-title">${existing ? "✏️ Edit Ulasan Anda" : "✍️ Tulis Ulasan"}</h3>
            <form id="rv-form" novalidate>
                <div class="form-field">
                    <label>Penilaian Anda</label>
                    <div class="rv-picker" role="radiogroup" aria-label="Pilih jumlah bintang">
                        ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="rv-pick-star" role="radio" aria-checked="false" data-v="${n}" aria-label="${n} bintang">★</button>`).join("")}
                        <span id="rv-star-label" class="rv-star-label">Pilih bintang</span>
                    </div>
                </div>
                <div class="form-field">
                    <label for="rv-name">Nama</label>
                    <input type="text" id="rv-name" maxlength="40" placeholder="Nama Anda" value="${escapeHtml(existing ? existing.name : (localStorage.getItem(REVIEW_NAME_KEY) || ""))}" required>
                </div>
                <div class="form-field">
                    <label for="rv-text">Pengalaman Anda</label>
                    <textarea id="rv-text" rows="4" maxlength="500" placeholder="Bagaimana kualitas, kesegaran, dan pengirimannya?" required>${escapeHtml(existing ? existing.text : "")}</textarea>
                </div>
                <div class="form-field">
                    <label>Foto produk (opsional, maks. ${REVIEW_MAX_PHOTOS})</label>
                    <div class="rv-photos">
                        <div id="rv-previews" class="rv-previews"></div>
                        <label class="rv-upload" id="rv-pick">📷 Tambah foto
                            <input type="file" id="rv-file" accept="image/*" multiple hidden>
                        </label>
                    </div>
                </div>
                <p class="rv-error" id="rv-error" role="alert" hidden></p>
                <div class="rv-form-actions">
                    <button type="submit" class="btn btn-emerald">${existing ? "Simpan Perubahan" : "Kirim Ulasan"}</button>
                    ${existing ? `<button type="button" class="btn btn-outline" id="rv-cancel">Batal</button>` : ""}
                </div>
            </form>`;
        paintStars();
        renderPhotoPreview();
    };

    const renderList = () => {
        const list = reviewsOf(pid);
        if (!list.length) {
            listEl.innerHTML = `<div class="rv-empty">Belum ada ulasan tertulis untuk produk ini.</div>`;
            return;
        }
        listEl.innerHTML = list.map(r => `
            <article class="rv-card" data-rv="${escapeHtml(r.id)}">
                <div class="rv-head">
                    <div class="rv-avatar" aria-hidden="true">${escapeHtml((r.name || "?").trim().charAt(0).toUpperCase())}</div>
                    <div>
                        <strong>${escapeHtml(r.name)}</strong>
                        ${r.verified ? `<span class="rv-verified">✓ Pembeli terverifikasi</span>` : ""}
                        <div class="rv-meta">${starsHtml(r.stars)} <small>${escapeHtml(formatReviewDate(r.time))}</small></div>
                    </div>
                </div>
                <p class="rv-text">${escapeHtml(r.text).replace(/\n/g, "<br>")}</p>
                ${r.photos && r.photos.length ? `<div class="rv-gallery">${r.photos.map(src => `<button type="button" data-zoom="${escapeHtml(src)}" aria-label="Perbesar foto"><img src="${escapeHtml(src)}" alt="Foto dari pelanggan" loading="lazy"></button>`).join("")}</div>` : ""}
                <div class="rv-card-actions">
                    <button type="button" class="lo-clear" data-rv-edit>Edit</button>
                    <button type="button" class="lo-clear" data-rv-del="${escapeHtml(r.id)}">Hapus</button>
                </div>
            </article>`).join("");
    };

    const renderAll = () => { renderSummary(); renderForm(); renderList(); };

    const showError = msg => {
        const el = document.getElementById("rv-error");
        if (!el) return;
        el.textContent = msg;
        el.hidden = !msg;
    };

    formEl.addEventListener("click", e => {
        const star = e.target.closest(".rv-pick-star");
        if (star) { stars = +star.dataset.v; paintStars(); showError(""); return; }
        const rm = e.target.closest("[data-rm-photo]");
        if (rm) { photos.splice(+rm.dataset.rmPhoto, 1); renderPhotoPreview(); return; }
        if (e.target.closest("#rv-open-orders")) { openOrdersModal(); return; }
        if (e.target.closest("#rv-edit")) { editing = true; stars = 0; renderForm(); return; }
        if (e.target.closest("#rv-cancel")) { editing = false; stars = 0; photos = []; renderForm(); }
    });

    formEl.addEventListener("change", async e => {
        if (e.target.id !== "rv-file") return;
        const files = [...e.target.files].slice(0, REVIEW_MAX_PHOTOS - photos.length);
        e.target.value = "";
        for (const f of files) {
            try { photos.push(await compressImage(f)); }
            catch (err) { showError("Foto tidak bisa dibaca. Gunakan format JPG, PNG, atau WebP."); }
        }
        renderPhotoPreview();
    });

    formEl.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById("rv-name").value.trim();
        const text = document.getElementById("rv-text").value.trim();
        if (!stars) return showError("Pilih jumlah bintang terlebih dahulu.");
        if (!name) return showError("Nama wajib diisi.");
        if (text.length < 10) return showError("Ulasan minimal 10 karakter ya.");

        const all = getReviews();
        const old = all.findIndex(r => r.pid === pid);
        const entry = {
            id: old >= 0 ? all[old].id : "rv-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
            pid, name, stars, text, photos: photos.slice(),
            time: new Date().toISOString(),
            verified: hasDelivered(pid)
        };
        if (old >= 0) all[old] = entry; else all.unshift(entry);
        if (!saveReviews(all)) return showError("Penyimpanan browser penuh. Coba kurangi foto atau hapus ulasan lama.");
        try { localStorage.setItem(REVIEW_NAME_KEY, name); } catch (err) { /* abaikan */ }

        showToast("⭐ Terima kasih! Ulasan Anda sudah tersimpan.");
        editing = false; stars = 0; photos = [];
        renderAll();
    });

    listEl.addEventListener("click", e => {
        const z = e.target.closest("[data-zoom]");
        if (z) { openLightbox(z.dataset.zoom); return; }
        if (e.target.closest("[data-rv-edit]")) {
            editing = true; stars = 0;
            renderForm();
            formEl.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "center" });
            return;
        }
        const del = e.target.closest("[data-rv-del]");
        if (del && window.confirm("Hapus ulasan ini?")) {
            saveReviews(getReviews().filter(r => r.id !== del.dataset.rvDel));
            editing = false; stars = 0; photos = [];
            renderAll();
            showToast("Ulasan dihapus.");
        }
    });

    renderAll();
    window.addEventListener("storage", ev => {
        if (ev.key === REVIEWS_KEY || ev.key === ORDERS_KEY) { if (!editing) renderAll(); }
    });
    if (window.location.hash === "#reviews") {
        setTimeout(() => document.getElementById("reviews").scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" }), 350);
    }
}

// Menutup jendela pesanan saat tautan "Beri ulasan" diklik
document.addEventListener("click", e => {
    if (e.target.closest(".ord-rv a")) closeOrdersModal();
});


/* =========================================================
   Farm Smart AI Assistant (chatbot berbasis aturan, tanpa server)
   ========================================================= */
const BOT_KEY = "smartfarm_chat";
const BOT_QUICK = ["💰 Daftar harga", "🍗 Rekomendasi potongan", "🛒 Cara pesan", "🚚 Ongkir & pengiriman", "💳 Pembayaran", "📦 Lacak pesanan"];

// Rekomendasi potongan ayam berdasarkan cara memasak (id produk + alasan singkat, sesuai deskripsi produk)
const BOT_COOK = [
    { words: ["goreng", "crispy", "katsu", "geprek", "tepung", "fried", "krispi"], title: "ayam goreng / katsu / geprek",
      picks: [[10, "juicy dan tidak mudah kering, cocok untuk katsu dan geprek"], [5, "enak digoreng tepung renyah"], [8, "sudah terpotong 8 bagian, langsung masuk wajan"]] },
    { words: ["bakar", "panggang", "oven", "rotisserie", "roast", "bbq"], title: "ayam bakar / panggang",
      picks: [[11, "ayam utuh ukuran jumbo untuk oven, rotisserie, atau bakar utuh"], [9, "kulitnya menjaga daging tetap juicy saat dipanggang"], [7, "daging padat, cocok juga untuk ayam bakar"]] },
    { words: ["sup", "soto", "opor", "kaldu", "bening", "rebus", "kuah"], title: "sup / soto / opor",
      picks: [[7, "kaldu gurih alami, pas untuk opor dan soto"], [5, "cocok untuk sup ayam bening"], [8, "praktis, sudah dipotong 8 bagian"]] },
    { words: ["diet", "protein", "gym", "fitness", "rendah lemak", "steak", "salad", "sehat"], title: "menu sehat / tinggi protein",
      picks: [[4, "tanpa tulang dan kulit, tinggi protein dan rendah lemak"], [9, "dada utuh berkulit untuk steak atau panggang"]] },
    { words: ["teriyaki", "tumis", "cah", "semur", "mpasi", "anak", "bayi", "balita"], title: "tumisan / teriyaki / menu anak",
      picks: [[10, "boneless dan lembut, mudah dipotong kecil"], [4, "fillet dada tanpa tulang, praktis diolah"], [2, "telur Omega-3 & DHA, aman untuk MPASI menurut deskripsi produk"]] },
    { words: ["keluarga", "banyak", "hajatan", "acara", "arisan", "kumpul", "pesta"], title: "porsi keluarga / acara",
      picks: [[8, "satu ekor terpotong 8 bagian, praktis dibagi"], [1, "ayam karkas utuh untuk diolah sendiri"], [13, "telur tray isi 30 butir untuk stok"]] }
];

function botLink(p) {
    return `<a href="detail.html?id=${p.id}">${escapeHtml(p.name)}</a>`;
}

function botProductLine(p, reason) {
    const stock = getStock(p.id);
    return `<div class="bot-prod">
        <div>${botLink(p)}<br><strong>${formatRp(p.price)}</strong> <span class="bot-muted">· ${escapeHtml(p.weight)} · ${stock === 0 ? "stok habis" : `stok ${stock}`}</span>${reason ? `<br><small>${escapeHtml(reason)}</small>` : ""}</div>
        ${stock > 0 ? `<button type="button" class="bot-mini" data-bot-add="${p.id}">+ Keranjang</button>` : ""}
    </div>`;
}

function botWaUrl(text) {
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

// Cocokkan kata di awal kata nama/kategori produk ("iot" tidak cocok dengan "probiotik")
function botScore(p, tokens) {
    const words = (p.name + " " + p.category).toLowerCase().split(/[^a-z0-9]+/);
    return tokens.filter(t => words.some(w => w.startsWith(t))).length;
}

function botFindProduct(q) {
    const stop = ["harga", "berapa", "stok", "ada", "yang", "dan", "untuk", "dong", "nih", "apa", "ini", "itu", "tolong", "mau", "beli", "produk", "ayam", "segar"];
    const tokens = q.split(" ").filter(t => t.length >= 3 && !stop.includes(t));
    if (!tokens.length) return [];
    return products.map(p => ({ p, score: botScore(p, tokens) }))
        .filter(x => x.score > 0).sort((a, b) => b.score - a.score).map(x => x.p);
}

function botReply(raw) {
    const q = raw.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    const qp = " " + q + " ";
    // kata pendek (≤4 huruf) dicocokkan sebagai kata utuh agar "sup" tidak cocok dengan "super"
    const hasW = k => k.length <= 4 ? qp.includes(" " + k + " ") : qp.includes(k);
    const has = (...w) => w.some(hasW);
    const chips = ["💰 Daftar harga", "🍗 Rekomendasi potongan", "🛒 Cara pesan"];

    if (!q) return { html: "Silakan ketik pertanyaan Anda ya 🙂", chips };

    if (/^(halo|hai|hi|hello|pagi|siang|sore|malam|assalamualaikum|permisi|selamat)/.test(q) && q.split(" ").length <= 3)
        return { html: "Halo! Saya Farm Smart AI Assistant 🐔. Saya bisa bantu soal produk, harga, cara pesan, dan rekomendasi potongan ayam. Mau tanya apa?", chips: BOT_QUICK.slice(0, 4) };

    if (has("terima kasih", "makasih", "thanks", "thx", "terimakasih"))
        return { html: "Sama-sama! Kalau ada pertanyaan lain, tinggal tanya ya 😊", chips };

    if (has("lacak", "tracking", "status pesanan", "pesanan saya", "cek pesanan", "resi", "kurir", "sampai kapan", "kapan sampai"))
        return { html: "Anda bisa melacak pesanan lewat jendela <strong>Pesanan Saya</strong> (ikon 📦 di menu). Di sana tampak tahap pesanan, jadwal kirim, dan peta perjalanan kurir.<br><button type=\"button\" class=\"bot-act\" data-bot-act=\"orders\">📦 Buka Pesanan Saya</button>", chips: ["🚚 Ongkir & pengiriman", "🛒 Cara pesan"] };

    if (has("wishlist", "favorit", "simpan produk", "disimpan"))
        return { html: "Ketuk ikon ♡ di kartu produk untuk menyimpannya ke wishlist, lalu buka lewat ikon ❤️ di menu. Dari sana Anda bisa langsung memasukkan produk ke keranjang.<br><button type=\"button\" class=\"bot-act\" data-bot-act=\"wishlist\">❤️ Buka Wishlist</button>", chips };

    if (has("ulasan", "review", "rating", "testimoni", "bintang"))
        return { html: "Setelah pesanan berstatus <strong>Selesai</strong>, Anda bisa memberi bintang, komentar, dan foto di halaman detail produk (bagian Ulasan Pelanggan). Rating produk otomatis ikut diperbarui.", chips };

    if (has("retur", "refund", "garansi", "komplain", "complain", "rusak", "busuk", "tidak sesuai", "salah kirim", "kecewa"))
        return { html: "Mohon maaf atas ketidaknyamanannya. Untuk komplain atau pengembalian, silakan hubungi admin lewat WhatsApp beserta nomor pesanan dan foto produk agar bisa dicek langsung.<br><a class=\"bot-act\" href=\"" + botWaUrl("Halo Farm Smart, saya ingin menyampaikan keluhan terkait pesanan saya.") + "\" target=\"_blank\" rel=\"noopener\">💬 Hubungi Admin</a>", chips: [] };

    if (has("jam buka", "jam operasional", "buka jam", "tutup", "operasional", "hari apa"))
        return { html: "Kami melayani setiap hari pukul <strong>06.00 – 20.00 WIB</strong>.", chips };

    if (has("halal", "sertifikat", "nkv", "higienis", "antibiotik", "hormon"))
        return { html: "Sesuai informasi di halaman produk kami, ayam diproses di RPU bersertifikat <strong>Halal MUI</strong> dan unit berstatus <strong>NKV Level 1</strong>, dengan pengiriman cold-chain 2°C untuk menjaga kesegaran.", chips: ["🍗 Rekomendasi potongan", "💰 Daftar harga"] };

    if (has("alamat", "lokasi", "dimana", "di mana", "kontak", "hubungi", "whatsapp", "wa", "admin", "telepon", "email"))
        return { html: "📍 Kawasan Agroteknologi Smart Farm, Malang - Jawa Timur<br>📞 +62 812-2712-0203<br><a class=\"bot-act\" href=\"" + botWaUrl("Halo Farm Smart, saya ingin bertanya.") + "\" target=\"_blank\" rel=\"noopener\">💬 Chat WhatsApp</a>", chips };

    if (has("bayar", "pembayaran", "transfer", "qris", "cod", "rekening", "gopay", "dana", "ovo"))
        return { html: `Metode pembayaran yang tersedia saat checkout:<br>• <strong>COD</strong> (bayar di tempat saat kurir tiba)<br>• <strong>Transfer Bank</strong> (${BANK_ACCOUNTS.map(b => escapeHtml(b.bank)).join(", ")})<br>• <strong>QRIS / E-Wallet</strong><br>Nomor rekening atau kode QRIS akan tampil setelah Anda memilih metodenya di halaman checkout.`, chips: ["🛒 Cara pesan", "🚚 Ongkir & pengiriman"] };

    if (has("ongkir", "ongkos", "kirim", "pengiriman", "cold chain", "jadwal", "antar", "delivery"))
        return { html: `🚚 Ongkir cold-chain <strong>${formatRp(SHIP_COST)}</strong>, <strong>GRATIS</strong> untuk belanja minimal <strong>${formatRp(FREE_SHIP_MIN)}</strong>.<br>Di checkout Anda bisa memilih tanggal dan jam kirim (slot 06.00–20.00 WIB, sampai ${typeof DELIVERY_DAYS === "number" ? DELIVERY_DAYS : "beberapa"} hari ke depan). Untuk hari ini, slot dibuka minimal 2 jam setelah pesanan agar sempat dikemas.`, chips: ["💳 Pembayaran", "📦 Lacak pesanan"] };

    if (has("cara pesan", "cara order", "cara beli", "cara belanja", "pesan gimana", "order gimana", "checkout", "keranjang"))
        return { html: "Cara pesan:<br>1. Pilih produk di <a href=\"produk.html\">Katalog</a>, lalu ketuk <em>+ Keranjang</em>.<br>2. Buka <a href=\"checkout.html\">Checkout</a> dan cek isi keranjang.<br>3. Isi nama, WhatsApp, dan alamat, lalu pilih jadwal kirim dan metode pembayaran.<br>4. Ketuk <em>Konfirmasi &amp; Buat Pesanan</em>, lalu kirim rincian pesanan lewat WhatsApp.", chips: ["💳 Pembayaran", "🚚 Ongkir & pengiriman"] };

    // Rekomendasi sesuai masakan
    const cook = BOT_COOK.find(c => c.words.some(hasW));
    if (cook || has("rekomendasi", "rekomen", "saran", "cocok", "bagusnya", "enaknya", "potongan", "bagian ayam", "masak")) {
        const set = cook ? cook.picks : [[4, "tanpa tulang, tinggi protein, serbaguna"], [10, "paha atas boneless yang juicy"], [8, "satu ekor terpotong 8 bagian, praktis"]];
        const lines = set.map(([id, why]) => botProductLine(products.find(p => p.id === id), why)).join("");
        return { html: cook
            ? `Untuk <strong>${escapeHtml(cook.title)}</strong>, saya sarankan:${lines}`
            : `Beberapa pilihan favorit untuk berbagai masakan:${lines}<br>Sebutkan mau dimasak apa (goreng, bakar, sup, diet, dll.) dan saya carikan yang paling pas.`,
          chips: ["Ayam goreng", "Ayam bakar", "Sup / soto", "Menu diet"] };
    }

    // Produk spesifik
    if (has("sayap")) {
        const p = products.find(x => x.id === 8);
        return { html: `Saat ini belum ada produk sayap yang dijual terpisah. Pilihan terdekat: ${botLink(p)} yang sudah berisi 2 sayap, 2 dada, 2 paha atas, dan 2 paha bawah.${botProductLine(p)}`, chips };
    }
    if (has("ceker", "jeroan", "hati ampela", "ampela", "kepala ayam"))
        return { html: "Maaf, produk itu belum tersedia di katalog kami saat ini. Anda bisa menanyakan ketersediaannya ke admin via WhatsApp.<br><a class=\"bot-act\" href=\"" + botWaUrl("Halo Farm Smart, apakah ada produk: " + raw + "?") + "\" target=\"_blank\" rel=\"noopener\">💬 Tanya Admin</a>", chips };

    const found = botFindProduct(q);
    const asksList = has("daftar harga", "semua produk", "katalog", "list harga", "harga");
    // beberapa produk dengan kecocokan sama rata = pertanyaan umum satu kategori → tampilkan daftar
    const qTokens = q.split(" ").filter(x => x.length >= 3);
    const generic = found.length >= 3 && found.every(p => botScore(p, qTokens) === botScore(found[0], qTokens));
    if (found.length && !(asksList && generic)) {
        const top = found.slice(0, 3);
        return { html: `Ini yang cocok dengan pertanyaan Anda:${top.map(p => botProductLine(p)).join("")}`, chips };
    }

    // Daftar harga per kategori
    if (asksList || has("produk", "jual", "ada apa", "menu")) {
        const cat = has("telur") ? "Telur Organik" : has("sensor", "iot", "alat", "cctv", "pakan") ? "Alat & Sensor IoT" : has("ayam", "daging", "fillet", "paha", "dada") ? "Ayam Segar" : null;
        const rows = (cat ? products.filter(p => p.category === cat) : products).map(p => `<li>${botLink(p)} — <strong>${formatRp(p.price)}</strong></li>`).join("");
        return { html: `${cat ? `Daftar harga <strong>${escapeHtml(cat)}</strong>` : "Daftar harga semua produk"}:<ul class="bot-list">${rows}</ul>`, chips: cat ? ["🍗 Rekomendasi potongan", "🛒 Cara pesan"] : ["🥚 Harga telur", "🍗 Harga ayam", "📟 Harga alat IoT"] };
    }

    if (has("stok", "tersedia", "habis", "ready"))
        return { html: "Stok ditampilkan di setiap produk dan berkurang otomatis saat pesanan berhasil. Stok kembali ke jumlah awal setiap hari. Sebutkan nama produknya, misalnya <em>stok fillet dada</em>, dan saya cek.", chips };

    return { html: "Maaf, saya belum paham pertanyaan itu 🙏. Coba tanyakan soal harga, rekomendasi potongan ayam, cara pesan, ongkir, atau pembayaran. Untuk hal lain, admin kami siap membantu.<br><a class=\"bot-act\" href=\"" + botWaUrl("Halo Farm Smart, saya ingin bertanya: " + raw) + "\" target=\"_blank\" rel=\"noopener\">💬 Tanya Admin via WhatsApp</a>", chips: BOT_QUICK.slice(0, 4) };
}

function initChatbot() {
    if (document.getElementById("bot-fab")) return;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "bot-fab";
    fab.className = "bot-fab";
    fab.setAttribute("aria-label", "Buka Farm Smart AI Assistant");
    fab.setAttribute("aria-expanded", "false");
    fab.innerHTML = `<span aria-hidden="true">💬</span><em>Tanya AI</em>`;

    const panel = document.createElement("section");
    panel.className = "bot-panel";
    panel.id = "bot-panel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Farm Smart AI Assistant");
    panel.innerHTML = `
        <header class="bot-head">
            <div class="bot-avatar" aria-hidden="true">🐔</div>
            <div><strong>Farm Smart AI Assistant</strong><small>Asisten virtual · membalas otomatis</small></div>
            <button type="button" class="bot-close" aria-label="Tutup chat">✕</button>
        </header>
        <div class="bot-body" id="bot-body" aria-live="polite"></div>
        <form class="bot-form" id="bot-form" autocomplete="off">
            <input type="text" id="bot-input" placeholder="Tanya harga, rekomendasi, ongkir..." maxlength="200" aria-label="Pesan Anda">
            <button type="submit" aria-label="Kirim">➤</button>
        </form>
        <p class="bot-foot">Jawaban otomatis. Untuk hal penting, hubungi admin via WhatsApp.</p>`;
    document.body.append(fab, panel);

    const body = panel.querySelector("#bot-body");
    const input = panel.querySelector("#bot-input");

    let history = [];
    try { history = JSON.parse(sessionStorage.getItem(BOT_KEY)) || []; } catch (err) { history = []; }
    const persist = () => { try { sessionStorage.setItem(BOT_KEY, JSON.stringify(history.slice(-30))); } catch (err) { /* abaikan */ } };

    const scrollDown = () => { body.scrollTop = body.scrollHeight; };

    const paint = () => {
        body.innerHTML = history.map(m => `<div class="bot-msg ${m.role}">${m.html}</div>`).join("");
        const last = history[history.length - 1];
        if (last && last.role === "bot" && last.chips && last.chips.length)
            body.insertAdjacentHTML("beforeend", `<div class="bot-chips">${last.chips.map(c => `<button type="button" data-bot-q="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("")}</div>`);
        scrollDown();
    };

    const say = (role, html, chips) => { history.push({ role, html, chips: chips || [] }); persist(); paint(); };

    const ask = text => {
        const t = text.trim();
        if (!t) return;
        // buang emoji di depan chip agar mudah dipahami mesin aturan
        const clean = t.replace(/^[^\p{L}\p{N}]+/u, "");
        say("user", escapeHtml(t));
        const typing = document.createElement("div");
        typing.className = "bot-msg bot typing";
        typing.innerHTML = "<i></i><i></i><i></i>";
        body.querySelector(".bot-chips")?.remove();
        body.appendChild(typing);
        scrollDown();
        setTimeout(() => {
            typing.remove();
            const r = botReply(clean);
            say("bot", r.html, r.chips);
        }, REDUCED_MOTION ? 0 : 550);
    };

    const setOpen = open => {
        panel.hidden = !open;
        document.body.classList.toggle("bot-open", open);
        fab.setAttribute("aria-expanded", String(open));
        if (open) {
            if (!history.length) say("bot", "Halo! Saya <strong>Farm Smart AI Assistant</strong> 🐔<br>Saya bisa membantu soal produk, harga, cara pemesanan, dan rekomendasi potongan ayam. Mau tanya apa?", BOT_QUICK);
            else paint();
            setTimeout(() => input.focus(), 50);
        }
    };

    fab.addEventListener("click", () => setOpen(panel.hidden));
    panel.querySelector(".bot-close").addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden && !document.querySelector(".orders-backdrop")) setOpen(false); });

    panel.querySelector("#bot-form").addEventListener("submit", e => {
        e.preventDefault();
        const v = input.value;
        input.value = "";
        ask(v);
    });

    panel.addEventListener("click", e => {
        const chip = e.target.closest("[data-bot-q]");
        if (chip) { ask(chip.dataset.botQ); return; }
        const add = e.target.closest("[data-bot-add]");
        if (add) { addToCart(+add.dataset.botAdd, 1); return; }
        const act = e.target.closest("[data-bot-act]");
        if (act) {
            if (act.dataset.botAct === "orders") openOrdersModal();
            if (act.dataset.botAct === "wishlist") openWishModal();
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initWishlist();
    initReviews();
    initChatbot();
});


// Halaman dibiarkan terbuka sampai lewat tengah malam: stok ikut diperbarui
document.addEventListener("DOMContentLoaded", () => {
    setInterval(() => {
        if (resetStockIfNewDay()) {
            syncCartWithStock();
            refreshStockUi();
            if (document.getElementById("checkout-cart-list") && typeof renderCheckout === "function") renderCheckout();
        }
    }, 60000);
});