// script.js

// --- Mobil Menü Kontrolleri ---
window.toggleMobileMenu = function() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('mobileMenuBtn');
    const icon = document.getElementById('mobileMenuIcon');
    const isHidden = menu.classList.contains('hidden');

    if (isHidden) {
        menu.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
};

window.closeMobileMenu = function() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('mobileMenuBtn');
    const icon = document.getElementById('mobileMenuIcon');
    if (menu && !menu.classList.contains('hidden')) {
        menu.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
};

// --- Turbojet PCA Canlı Hesaplayıcı (MATLAB'den uyarlandı) ---
window.calculateTurbojet = function() {
    const M0 = parseFloat(document.getElementById('sim-M0').value);
    const T0 = parseFloat(document.getElementById('sim-T0').value);
    const pi_c = parseFloat(document.getElementById('sim-pic').value);
    const Tt4 = parseFloat(document.getElementById('sim-Tt4').value);
    const Tt7 = parseFloat(document.getElementById('sim-Tt7').value);

    document.getElementById('val-M0').innerText = M0.toFixed(2);
    document.getElementById('val-T0').innerText = T0.toFixed(1) + ' K';
    document.getElementById('val-pic').innerText = pi_c.toFixed(1);
    document.getElementById('val-Tt4').innerText = Tt4.toFixed(0) + ' K';
    document.getElementById('val-Tt7').innerText = Tt7.toFixed(0) + ' K';

    const gamma = 1.4;
    const cp = 1004.83;
    const hPR = 42800e3;
    const R = cp * (1 - 1 / gamma);

    const a0 = Math.sqrt(gamma * R * T0);
    const V0 = M0 * a0;

    const tau_r = 1 + (((gamma - 1) / 2) * Math.pow(M0, 2));
    const tau_lambda = Tt4 / T0;
    const tau_c = Math.pow(pi_c, (gamma - 1) / gamma);
    const tau_ab = Tt7 / T0;

    const V9_a0_sq_term1 = 2 / (gamma - 1);
    const V9_a0_sq_term2 = tau_lambda / (tau_r * tau_c);
    const V9_a0_sq_term3 = tau_lambda - (tau_r * (tau_c - 1));

    let F_m0 = 0, S = 0, etaT = 0, etaP = 0, etaO = 0;

    if (V9_a0_sq_term3 > 0) {
        const V9_a0_sq = V9_a0_sq_term1 * tau_ab * (1 - (V9_a0_sq_term2 / V9_a0_sq_term3));

        if (V9_a0_sq > 0) {
            const V9 = Math.sqrt(V9_a0_sq) * a0;
            F_m0 = V9 - V0;

            const f_total = ((cp * T0) / hPR) * (tau_ab - tau_r);

            if (F_m0 > 0 && f_total > 0) {
                S = f_total / F_m0;
                etaT = ((gamma - 1) * cp * T0 * (V9_a0_sq - Math.pow(M0, 2))) / (2 * f_total * hPR);
                etaP = (2 * M0) / (Math.sqrt(V9_a0_sq) + M0);
                etaO = etaP * etaT;
            }
        }
    }

    const fm0El = document.getElementById('res-Fm0');
    fm0El.innerText = F_m0 > 0 ? F_m0.toFixed(1) + ' (N·s)/kg' : 'İtki Yok';
    fm0El.className = F_m0 > 0 ? 'text-white font-bold text-lg' : 'text-red-500 font-bold text-lg';

    document.getElementById('res-S').innerText = S > 0 ? (S * 1e6).toFixed(2) + ' mg/(N·s)' : '-';
    document.getElementById('res-etaT').innerText = etaT > 0 ? (etaT * 100).toFixed(1) + '%' : '-';
    document.getElementById('res-etaP').innerText = etaP > 0 ? (etaP * 100).toFixed(1) + '%' : '-';
    document.getElementById('res-etaO').innerText = etaO > 0 ? (etaO * 100).toFixed(1) + '%' : '-';
};

// --- Proje Veritabanı ---
const projectsData = {
    't106c': {
        title: 'T106C Alçak Basınç Türbin (LPT) Kaskadı 3B CFD Analizi',
        img: 'assets/t106c_mach.jpg',
        ozet: `
            <p>AEE 431 İtki Sistemleri II dersi (Aralık 2026) kapsamında gerçekleştirilen, yüksek kaldırmalı <strong>T106C alçak basınç türbin (LPT)</strong> lineer kaskadının 3 boyutlu, kararlı ve sıkıştırılabilir RANS hesaplamalı akışkanlar dinamiği (CFD) araştırması.</p>
            <br>
            <p><strong>ANSYS Fluent 2024 R1</strong> üzerinde <em>Re<sub>2,is</sub> = 80.000</em>, <em>M<sub>2,is</sub> = 0.65</em>, <em>α<sub>1</sub> = 32.7°</em> ve <em>Tu<sub>1</sub> = %0.8</em> çalışma koşullarında yürütülen analizlerde; laminer ayrılma kabarcığı (LSB), geçiş türbülans modellemesi, ağ bağımsızlığı ve toplam basınç kayıp karakteristikleri <strong>von Karman Institute (VKI)</strong> deneysel verileriyle doğrulanmıştır.</p>
        `,
        teknik: `
            <ul class="list-disc list-inside space-y-2 text-gray-300">
                <li><strong>Akış &amp; Sınır Koşulları:</strong> Re<sub>2,is</sub> = 80.000, M<sub>2,is</sub> = 0.65, giriş akış açısı α<sub>1</sub> = 32.7°, türbülans yoğunluğu Tu<sub>1</sub> = %0.8.</li>
                <li><strong>Ağ Bağımsızlığı (Grid Sensitivity):</strong> 211.790 (Coarse), 518.010 (Medium) ve 1.358.324 (Fine) elemanlı 3 farklı 3B yapısal ağ karşılaştırıldı. Fine ağa göre pik emme C<sub>p</sub> farkı %0.69 seviyesindeyken toplam basınç kaybı %5.64'ten %7.84'e değişerek integral kayıpların ağ hassasiyetinin daha yüksek olduğu gösterildi.</li>
                <li><strong>Türbülans &amp; Geçiş Modelleme:</strong> Aynı ince ağ üzerinde <strong>Transition SST (γ–Re<sub>θ</sub>)</strong> ve <strong>Standart SST (k–ω)</strong> modelleri VKI deneysel yüzey basıncı verileriyle kıyaslandı.</li>
                <li><strong>Doğrulama Sonuçları:</strong> Transition SST modeli pik emme basınç katsayısını (C<sub>p</sub>) <strong>%1.29</strong>, izantropik Mach sayısını <strong>%0.33</strong> hata ile tahmin ederek laminer ayrılma platosunu (LSB) yakaladı. Standart SST ise toplam basınç kaybını %62 daha yüksek hesapladı.</li>
                <li><strong>Kullanılan Araçlar:</strong> ANSYS Fluent 2024 R1, CFD-Post, SpaceClaim / DesignModeler, MATLAB.</li>
            </ul>
        `,
        gorsel: `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <div class="space-y-2">
                    <img src="assets/t106c_mach.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-white p-2 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Mach Sayısı Konturu (3B Passage)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/t106c_pressure.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-white p-2 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Statik Basınç Dağılımı (3 Passage)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/t106c_cp_turbulence.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-white p-2 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">C<sub>p</sub> Doğrulaması: Transition SST vs. Standart SST &amp; VKI</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/t106c_cp_mesh.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-white p-2 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Ağ Bağımsızlığı (211K / 518K / 1.36M Eleman)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/t106c_mesh.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-white p-2 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">3B İzometrik Hesaplama Ağı (Mesh)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/t106c_loss_yp.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-white p-2 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Toplam Basınç Kayıp Katsayısı (Y<sub>p</sub>)</p>
                </div>
            </div>
        `
    },
    'real-engine': {
        title: 'Gerçek Çevrim İtki Analiz Aracı (Real PCA with Losses)',
        img: 'assets/real_engine_gui.png',
        ozet: '<p>AEE 431 İtki Sistemleri kapsamında geliştirilen, gaz türbinli motorların bileşen verimsizlikleri ve gerçek akışkan özellikleri altındaki termodinamik davranışını modelleyen kapsamlı mühendislik yazılımı.</p><br><p>Tek kademeli Turbojet ve Ayrık/Karışık Akışlı Turbofan motor tiplerini desteklemekte; kompresör/fan politropik verimleri, türbin soğutma kayıpları, basınç düşümleri ve art yakıcı (Afterburner ON/OFF) durumlarını simüle edebilmektedir.</p>',
        teknik: '<ul class="list-disc list-inside space-y-2 text-gray-300"><li><strong>Gerçek Gaz Özellikleri:</strong> Mattingly Tablo D.1 polinom interpolasyonu ile sıcaklığa bağlı entalpi ve indirgenmiş basınç hesaplamaları.</li><li><strong>İteratif Yanma Odası Çözücüsü:</strong> Yakıt-hava oranı (<em>f</em>) için |Δ<em>f</em>| &lt; 10<sup>-4</sup> toleransında yakınsayan sayısal algoritma.</li><li><strong>Bileşen Kayıpları:</strong> Giriş basınç toparlanması, politropik/adyabatik kompresör-türbin verimleri, mekanik ve yanma verimsizlikleri.</li><li><strong>Doğrulama (Benchmark):</strong> Hesaplanan itki, TSFC ve verim metriklerinin Mattingly PARA referans yazılımı ile çapraz doğrulanması.</li><li><strong>Kullanıcı Arayüzü:</strong> MATLAB App Designer (uifigure) tabanlı interaktif görsel analiz arayüzü.</li></ul>',
        gorsel: `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/real_engine_gui.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full max-h-80 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-space-900 p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">MATLAB App Designer Grafiksel Kullanıcı Arayüzü (GUI)</p>
                </div>
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/real_engine_tables.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full max-h-96 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-space-900 p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Termodinamik İstasyon Durumları &amp; Performans Tablosu (Afterburner ON/OFF)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/real_engine_thrust_para.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Spesifik İtki: MATLAB vs. PARA Doğrulaması</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/real_engine_tsfc_para.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Özgül Yakıt Tüketimi (TSFC): MATLAB vs. PARA</p>
                </div>
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/real_engine_tf_pic.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-60 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Turbofan Kompresör Basınç Oranına (π<sub>c</sub>) Bağlı İtki Değişimi (M<sub>0</sub> = 0.2 vs. 2.0)</p>
                </div>
            </div>
        `
    },
    'seyir-fuzesi': {
        title: 'Taktik Ses Altı Seyir Füzesi Tasarımı',
        img: 'assets/seyir_fuzesi_dis.jpg',
        ozet: '<p>+200 km menzil, 20 kg faydalı yük ve 100 bin dolar üretim bütçesi kısıtları doğrultusunda taktik ses altı seyir füzesinin kavramsal ve ön tasarım süreci.</p><br><p>Bu projede aerodinamik hesaplamalardan motor boyutlandırmasına ve uçuş kontrol algoritmalarına kadar tüm alt sistemler ele alınmıştır.</p>',
        teknik: '<ul class="list-disc list-inside space-y-2 text-gray-300"><li><strong>Hava Alığı (Inlet) Tasarımı:</strong> Aerodinamik tasarım süreçlerinin yönetilmesi.</li><li><strong>CFD Analizleri:</strong> ANSYS Fluent kullanılarak 3B aerodinamik analizlerin yapılması.</li><li><strong>Kanat Optimizasyonu:</strong> XFLR5 kullanılarak kanat profili optimizasyonu.</li><li><strong>Uçuş Dinamiği:</strong> MATLAB üzerinde uçuş algoritmaları ve kapalı çevrim uçuş kontrol mimarisi.</li></ul>',
        gorsel: `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <div class="space-y-2">
                    <img src="assets/seyir_fuzesi_dis.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-space-900 p-1 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Dış Tasarım</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/seyir_fuzesi_yerlesim.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-space-900 p-1 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">İç Yerleşim</p>
                </div>
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/velocity_contour.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full max-h-80 object-contain bg-white p-1 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">0 Derece AoA Hız Kontur Analizi (CFD)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/air_intake_design.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-space-900 p-1 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Hava Alığı (Air Intake)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/cad_sketch_of_inlet.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-56 object-contain bg-white p-1 border border-gray-700 shadow-lg hover:border-brand-light transition-all">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Inlet CAD Çizimi</p>
                </div>
            </div>
        `
    },
    'turbofan': {
        title: 'Art Yakıcılı Turbofan PCA Aracı',
        img: 'assets/engine.gif',
        ozet: '<p>Kullanıcı tanımlı uçuş koşulları ve operasyonel değişkenlere dayalı olarak art yakıcılı turbofan motorların parametrik çevrim analizini (PCA) gerçekleştiren etkileşimli bir MATLAB aracı.</p>',
        teknik: '<ul class="list-disc list-inside space-y-2 text-gray-300"><li><strong>Hesaplama Algoritması:</strong> İdeal gaz kurallarına dayalı parametrik çevrim (Parametric Cycle) denklemleri.</li><li><strong>İncelenen Parametreler:</strong> Spesifik İtki (F/m<sub>0</sub>), Özgül Yakıt Tüketimi (TSFC), Isıl ve İtki Verimi (Thermal &amp; Propulsive Efficiency).</li><li><strong>Arayüz:</strong> MATLAB App Designer ile geliştirilmiş grafiksel kullanıcı arayüzü (.mlapp).</li></ul>',
        gorsel: `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/engine.gif" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full max-h-72 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-space-900 p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Motor Animasyonu &amp; Çalışma Prensibi</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/f_vs_m0.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Spesifik İtki - Mach Sayısı (F/m<sub>0</sub> vs. M<sub>0</sub>)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/tsfc_pic.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Özgül Yakıt Tüketimi (TSFC)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/allefficiencies_pic.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Verim Grafikleri</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/nt_vs_pic.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Termal Verim Analizi</p>
                </div>
            </div>
        `,
        sim: `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
                <div class="bg-gray-800/50 p-5 sm:p-6 rounded-xl border border-gray-700">
                    <h3 class="text-lg sm:text-xl font-bold text-white mb-5 border-b border-gray-700 pb-2"><i class="fas fa-sliders-h mr-2"></i>Uçuş &amp; Motor Değerleri</h3>
                    <div class="space-y-5">
                        <div>
                            <div class="flex justify-between mb-1">
                                <label class="text-sm font-medium text-gray-400">Mach Sayısı (M<sub>0</sub>)</label>
                                <span id="val-M0" class="text-brand-light font-mono">0.80</span>
                            </div>
                            <input type="range" id="sim-M0" min="0" max="3" step="0.05" value="0.8" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" oninput="calculateTurbojet()">
                        </div>
                        <div>
                            <div class="flex justify-between mb-1">
                                <label class="text-sm font-medium text-gray-400">Ortam Sıcaklığı (T<sub>0</sub>)</label>
                                <span id="val-T0" class="text-brand-light font-mono">216.6 K</span>
                            </div>
                            <input type="range" id="sim-T0" min="200" max="300" step="1" value="216.6" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" oninput="calculateTurbojet()">
                        </div>
                        <div>
                            <div class="flex justify-between mb-1">
                                <label class="text-sm font-medium text-gray-400">Kompresör Basınç Oranı (π<sub>c</sub>)</label>
                                <span id="val-pic" class="text-brand-light font-mono">20.0</span>
                            </div>
                            <input type="range" id="sim-pic" min="5" max="40" step="0.5" value="20" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" oninput="calculateTurbojet()">
                        </div>
                        <div>
                            <div class="flex justify-between mb-1">
                                <label class="text-sm font-medium text-gray-400">Türbin Giriş Sıc. (T<sub>t4</sub>)</label>
                                <span id="val-Tt4" class="text-brand-light font-mono">1600 K</span>
                            </div>
                            <input type="range" id="sim-Tt4" min="1000" max="2200" step="10" value="1600" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" oninput="calculateTurbojet()">
                        </div>
                        <div>
                            <div class="flex justify-between mb-1">
                                <label class="text-sm font-medium text-gray-400">Art Yakıcı Sıc. (T<sub>t7</sub>)</label>
                                <span id="val-Tt7" class="text-brand-light font-mono">1800 K</span>
                            </div>
                            <input type="range" id="sim-Tt7" min="1000" max="2500" step="10" value="1800" class="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" oninput="calculateTurbojet()">
                        </div>
                    </div>
                </div>
                <div class="bg-gray-800/50 p-5 sm:p-6 rounded-xl border border-gray-700 relative overflow-hidden">
                    <div class="absolute -right-6 -bottom-6 opacity-5 pointer-events-none">
                        <i class="fas fa-fighter-jet text-9xl text-brand-light transform -rotate-45"></i>
                    </div>
                    <h3 class="text-lg sm:text-xl font-bold text-white mb-5 border-b border-gray-700 pb-2"><i class="fas fa-chart-bar mr-2"></i>Analiz Sonuçları (Canlı)</h3>
                    <div class="space-y-3 relative z-10">
                        <div class="flex justify-between items-center p-3 bg-space-900 rounded-lg border border-gray-700 shadow-inner">
                            <span class="text-gray-400 text-sm">Spesifik İtki (F/m<sub>0</sub>)</span>
                            <span id="res-Fm0" class="text-white font-bold text-lg">0.0</span>
                        </div>
                        <div class="flex justify-between items-center p-3 bg-space-900 rounded-lg border border-gray-700 shadow-inner">
                            <span class="text-gray-400 text-sm">Özgül Yakıt Tük. (S)</span>
                            <span id="res-S" class="text-white font-bold text-lg">0.0</span>
                        </div>
                        <div class="flex justify-between items-center p-3 bg-space-900 rounded-lg border border-gray-700 shadow-inner">
                            <span class="text-gray-400 text-sm">Termal Verim (η<sub>T</sub>)</span>
                            <span id="res-etaT" class="text-green-400 font-bold text-lg">0.0%</span>
                        </div>
                        <div class="flex justify-between items-center p-3 bg-space-900 rounded-lg border border-gray-700 shadow-inner">
                            <span class="text-gray-400 text-sm">İtki Verimi (η<sub>P</sub>)</span>
                            <span id="res-etaP" class="text-green-400 font-bold text-lg">0.0%</span>
                        </div>
                        <div class="flex justify-between items-center p-3 bg-space-900 rounded-lg border border-gray-700 shadow-inner">
                            <span class="text-gray-400 text-sm">Genel Verim (η<sub>O</sub>)</span>
                            <span id="res-etaO" class="text-green-400 font-bold text-lg">0.0%</span>
                        </div>
                    </div>
                    <div class="mt-5 text-xs text-gray-500 italic text-center">
                        * MATLAB ideal parametrik çevrim algoritması JavaScript'e uyarlanarak tarayıcıda çalıştırılmaktadır.
                    </div>
                </div>
            </div>
        `
    },
    'roket': {
        title: 'Statera Orta İrtifa Roket Takımı (3-DOF Simülasyon)',
        img: 'assets/roket_mesh.jpg',
        ozet: '<p>Teknofest 2024 Roket Yarışması kapsamında hazırlanan uçuş benzetim (KTR) raporu ve yapısal tasarım çalışması.</p><br><p>Roketin aerodinamik karakteristiklerinin CFD ile çözümlenmesi, MATLAB-Simulink üzerinde 3 Serbestlik Dereceli (3-DOF) uçuş ve yörünge simülasyonunun kurulması ve aktif çift kademeli ayrılma sisteminin prototip testlerini içermektedir.</p>',
        teknik: '<ul class="list-disc list-inside space-y-2 text-gray-300"><li><strong>Aerodinamik (CFD):</strong> ANSYS Fluent kullanılarak süpersonik/sesaltı hızlarda sürükleme (C<sub>d</sub>) analizleri.</li><li><strong>Uçuş Benzetimi:</strong> MATLAB Simulink &amp; OpenRocket ile 3-DOF kinematik ve dinamik uçuş modeli.</li><li><strong>Mekanik Sistemler:</strong> Aktif çift kademeli ayrılma sistemi tasarımı ve donanım doğrulama testleri.</li></ul>',
        gorsel: `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <div class="space-y-2 sm:col-span-2">
                    <video src="assets/roket_ayrilma.mp4" controls autoplay loop muted playsinline preload="metadata" class="rounded-xl w-full max-h-80 object-contain border border-gray-700 shadow-lg bg-black"></video>
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Aktif Çift Kademeli Ayrılma Sistemi (Donanım Testi)</p>
                </div>
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/roket_mesh.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full max-h-72 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">ANSYS Fluent - Roket Mesh Yapısı</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/roket_simulink.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">MATLAB Simulink (Uçuş Modeli)</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/roket_grafik.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Uçuş Yörünge &amp; Performans Analizi</p>
                </div>
            </div>
        `
    },
    'kanat': {
        title: 'Kritik Mach Sayısı (Mcr) Optimizasyonu',
        img: 'assets/airfoil_poly.png',
        ozet: '<p>Sıkıştırılabilir aerodinamik ilkeleri kullanılarak asimetrik bir kanat profilinin Kritik Mach sayısını (M<sub>cr</sub>) maksimize etme projesi.</p><br><p>Hess-Smith panel metodu tabanlı hesaplama algoritması ve MATLAB <code>fmincon</code> (SQP) aracı kullanılarak şok dalgası oluşumunu geciktiren en optimum polinom ve spline tabanlı kanat geometrileri elde edilmiştir.</p>',
        teknik: '<ul class="list-disc list-inside space-y-2 text-gray-300"><li><strong>Kullanılan Algoritmalar:</strong> Hess-Smith Panel Metodu, Prandtl-Glauert Sıkıştırılabilirlik Düzeltmesi.</li><li><strong>Optimizasyon:</strong> MATLAB <code>fmincon</code> (SQP) ile aerodinamik şekil optimizasyonu.</li><li><strong>Geometri Parametrizasyonu:</strong> Kübik Spline interpolasyonu ve Polinom denklemleri.</li></ul>',
        gorsel: `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/airfoil_poly.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full max-h-72 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Polynomial Parameterization Optimizasyonu</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/cp_grafik.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Basınç Katsayısı (C<sub>p</sub>) Dağılımı</p>
                </div>
                <div class="space-y-2">
                    <img src="assets/airfoil_spline.png" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full h-52 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-white p-2">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Spline Tabanlı Optimizasyon Grafiği</p>
                </div>
            </div>
        `
    },
    'wind-tunnel': {
        title: 'Masaüstü Rüzgar Tüneli Tasarımı & 3B Akış Benzetimi',
        img: 'assets/wind_tunnel_thumb.jpg',
        ozet: '<p>Aerodinamik test ve eğitim süreçleri için geliştirilmiş, dumanla akış görselleştirme kabiliyetine sahip kompakt masaüstü açık devre ses altı (subsonic) rüzgar tüneli tasarımı ve etkileşimli 3B dijital ikizi.</p><br><p>Tünel; 150×120×300 mm şeffaf pleksiglas test odası, 6 mm petek (honeycomb) akış düzleştirici, 4:1 daralma (contraction) nozulu, ultrasonik duman/sis enjeksiyon sistemi ve 120 mm PWM kontrollü fan ünitesinden oluşmaktadır.</p>',
        teknik: '<ul class="list-disc list-inside space-y-2 text-gray-300"><li><strong>Test Odası Boyutları:</strong> 150 × 120 × 300 mm (Akrilik / Pleksiglas şeffaf gövde).</li><li><strong>Akış İyileştirme:</strong> Giriş çanı (Bellmouth) + 6 mm petek (Honeycomb) düzleştirici + 4:1 daralma oranı.</li><li><strong>Tahrik Sistemi:</strong> 120 mm yüksek statik basınçlı PWM fan (0–3000 RPM).</li><li><strong>Akış Görselleştirme:</strong> 12V ultrasonik sis modülü, kılcal enjeksiyon nozulu ve LED kontrast aydınlatma.</li><li><strong>Dijital İkiz (WebGL):</strong> Three.js tabanlı 3B model, partikül fiziği, patlatılmış montaj ve kesit görünümü.</li></ul>',
        gorsel: `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2">
                <div class="space-y-2 sm:col-span-2">
                    <img src="assets/wind_tunnel_thumb.jpg" loading="lazy" decoding="async" onclick="openLightbox(this.src)" title="Büyütmek için tıklayın" class="cursor-pointer rounded-xl w-full max-h-80 object-contain border border-gray-700 shadow-lg hover:border-brand-light transition-all bg-space-900">
                    <p class="text-xs sm:text-sm font-medium text-center text-brand-light">Rüzgar Tüneli 3B Montajı &amp; Test Odası</p>
                </div>
                <div class="bg-space-900/80 p-5 rounded-xl border border-gray-700 space-y-3 sm:col-span-2">
                    <h4 class="text-base font-bold text-white flex items-center"><i class="fas fa-layer-group text-brand-light mr-2"></i>Tünel Bileşenleri &amp; Alt Sistemler</h4>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-300">
                        <div class="p-3 bg-space-800 rounded-lg border border-gray-700/60">
                            <span class="text-brand-light font-bold block mb-1">1. Giriş &amp; Düzleştirme</span>
                            Aerodinamik çan ağzı, 6 mm hücreli petek tabaka ve 4:1 oranlı daralma nozulu ile türbülans sönümleme.
                        </div>
                        <div class="p-3 bg-space-800 rounded-lg border border-gray-700/60">
                            <span class="text-brand-light font-bold block mb-1">2. Test Odası &amp; Sis Enjeksiyonu</span>
                            150×120×300 mm şeffaf pleksi kabin, ölçekli araç modeli, kılcal duman nozulu ve ayarlanabilir sis debisi.
                        </div>
                        <div class="p-3 bg-space-800 rounded-lg border border-gray-700/60">
                            <span class="text-brand-light font-bold block mb-1">3. Difüzör &amp; Fan Ünitesi</span>
                            Kademeli genişleyen difüzör ve titreşim sönümleyici montajlı 120 mm yüksek devirli çekiş fanı.
                        </div>
                    </div>
                </div>
            </div>
        `,
        sim: `
            <div class="w-full flex flex-col space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-300 bg-space-900/80 px-4 py-3 rounded-xl border border-gray-700">
                    <span class="flex items-center"><i class="fas fa-mouse text-brand-light mr-2"></i><strong>Sol Tık:</strong> Döndür | <strong>Sağ Tık:</strong> Kaydır | <strong>Tekerlek:</strong> Yakınlaş</span>
                    <a href="wind_tunnel_sim.html" target="_blank" rel="noopener noreferrer" class="text-brand-light font-semibold hover:underline flex items-center">
                        Tam Ekranda Aç <i class="fas fa-external-link-alt ml-1"></i>
                    </a>
                </div>
                <iframe src="wind_tunnel_sim.html" title="3B Rüzgar Tüneli Simülasyonu" class="w-full h-[460px] sm:h-[520px] rounded-xl border border-gray-700 shadow-2xl bg-space-900" loading="lazy"></iframe>
            </div>
        `
    }
};

// --- Modal Fonksiyonları ---
const modal = document.getElementById('projectModal');
const modalContentBox = document.getElementById('modalContentBox');

window.openProjectModal = function(projectId) {
    const data = projectsData[projectId];
    if (!data) return;

    document.getElementById('modalTitle').innerText = data.title;
    document.getElementById('modalImg').src = data.img;
    document.getElementById('modalImg').alt = data.title;
    document.getElementById('tab-ozet').innerHTML = data.ozet;
    document.getElementById('tab-teknik').innerHTML = data.teknik;

    const gorselTab = document.getElementById('tab-gorsel');
    gorselTab.innerHTML = data.gorsel || '<div class="p-8 border-2 border-dashed border-gray-700 rounded-xl text-center text-gray-500"><i class="fas fa-image text-4xl mb-3"></i><p>Görseller yakında eklenecek.</p></div>';

    const simBtn = document.getElementById('btn-sim');
    const simTab = document.getElementById('tab-sim');
    if (data.sim) {
        simTab.innerHTML = data.sim;
        simBtn.classList.remove('hidden');
        if (projectId === 'wind-tunnel') {
            simBtn.innerHTML = '<i class="fas fa-cube text-brand-light mr-2"></i>3B Etkileşimli Tünel';
        } else {
            simBtn.innerHTML = '<i class="fas fa-play-circle text-brand-light mr-2"></i>Canlı Simülasyon';
        }
        if (projectId === 'turbofan') {
            setTimeout(calculateTurbojet, 100);
        }
    } else {
        simTab.innerHTML = '';
        simBtn.classList.add('hidden');
    }

    modal.classList.remove('hidden');
    setTimeout(() => {
        modalContentBox.classList.remove('scale-95', 'opacity-0');
        modalContentBox.classList.add('scale-100', 'opacity-100');
    }, 10);

    switchModalTab('ozet');
    document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function() {
    modalContentBox.classList.remove('scale-100', 'opacity-100');
    modalContentBox.classList.add('scale-95', 'opacity-0');

    // Arka planda GPU/CPU tüketimini durdur
    document.querySelectorAll('#tab-gorsel video').forEach(v => v.pause());

    setTimeout(() => {
        modal.classList.add('hidden');
        document.getElementById('tab-sim').innerHTML = '';
        if (document.getElementById('lightboxModal').classList.contains('hidden')) {
            document.body.style.overflow = 'auto';
        }
    }, 300);
};

// --- Lightbox Fonksiyonları ---
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImg = document.getElementById('lightboxImg');

window.openLightbox = function(src) {
    lightboxImg.src = src;
    lightboxModal.classList.remove('hidden');
    setTimeout(() => {
        lightboxImg.classList.remove('scale-95');
        lightboxImg.classList.add('scale-100');
    }, 10);
};

window.closeLightbox = function() {
    lightboxImg.classList.remove('scale-100');
    lightboxImg.classList.add('scale-95');
    setTimeout(() => {
        lightboxModal.classList.add('hidden');
        lightboxImg.src = '';
    }, 300);
};

window.switchModalTab = function(tabName) {
    document.querySelectorAll('.modal-tab-content').forEach(tab => {
        tab.classList.add('hidden');
        tab.classList.remove('block');
    });
    const activeTab = document.getElementById('tab-' + tabName);
    if (activeTab) {
        activeTab.classList.remove('hidden');
        activeTab.classList.add('block');
    }

    document.querySelectorAll('.modal-tab-btn').forEach(btn => {
        btn.classList.remove('border-brand-light', 'text-brand-light');
        btn.classList.add('border-transparent', 'text-gray-400');
    });
    const activeBtn = document.getElementById('btn-' + tabName);
    if (activeBtn) {
        activeBtn.classList.remove('border-transparent', 'text-gray-400');
        activeBtn.classList.add('border-brand-light', 'text-brand-light');
    }
};

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        if (!lightboxModal.classList.contains('hidden')) {
            closeLightbox();
        } else if (!modal.classList.contains('hidden')) {
            closeProjectModal();
        } else {
            closeMobileMenu();
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // 0. Mobil menü link tıklamasında otomatik kapat
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // 1. Reveal on Scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOptions = { threshold: 0.1, rootMargin: '0px 0px -30px 0px' };
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);
    reveals.forEach(reveal => revealOnScroll.observe(reveal));

    // 2. Navbar Background on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    }, { passive: true });

    // 3. 3D Space Starfield Background (arka plan sekmesinde duraklar)
    const canvas = document.getElementById('space-canvas');
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0;
    let stars = [];
    let animId = null;
    const numStars = window.innerWidth < 768 ? 180 : 350;

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }

    class Star {
        constructor() { this.reset(); }
        reset() {
            this.x = (Math.random() - 0.5) * width;
            this.y = (Math.random() - 0.5) * height;
            this.z = Math.random() * width;
            this.radius = Math.random() * 1.4;
        }
        update() {
            this.z -= 0.45;
            if (this.z <= 0) {
                this.reset();
                this.z = width;
            }
        }
        draw() {
            const x = (this.x / this.z) * width + width / 2;
            const y = (this.y / this.z) * height + height / 2;
            const r = this.radius * (width / this.z);
            if (x < 0 || x > width || y < 0 || y > height) return;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${1 - this.z / width})`;
            ctx.fill();
        }
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < numStars; i++) stars.push(new Star());
    }

    function animateStars() {
        if (document.hidden) {
            animId = null;
            return;
        }
        ctx.fillStyle = 'rgba(9, 10, 15, 0.25)';
        ctx.fillRect(0, 0, width, height);
        for (let i = 0; i < stars.length; i++) {
            stars[i].update();
            stars[i].draw();
        }
        animId = requestAnimationFrame(animateStars);
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && animId === null) {
            animId = requestAnimationFrame(animateStars);
        }
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
    initStars();
    animateStars();
});
