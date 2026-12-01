/* --- MOBILE DRAWER & SEARCH MODAL --- */
function openMobileDrawer() {
    document.getElementById('drawerBackdrop').classList.add('active');
    document.getElementById('mobileDrawer').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
    document.getElementById('drawerBackdrop').classList.remove('active');
    document.getElementById('mobileDrawer').classList.remove('active');
    document.body.style.overflow = '';
}

function openSearchModal() {
    var modal = document.getElementById('searchModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
        document.getElementById('searchInput').focus();
    }, 100);
}

function closeSearchModal() {
    var modal = document.getElementById('searchModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function handleSearch(e) {
    e.preventDefault();
    var q = document.getElementById('searchInput').value.trim();
    if (q) {
        closeSearchModal();
        document.getElementById('berita').scrollIntoView({ behavior: 'smooth' });
    }
}

function quickSearch(kw) {
    document.getElementById('searchInput').value = kw;
    closeSearchModal();
    document.getElementById('berita').scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
    }
    if (e.key === 'Escape') {
        closeSearchModal();
        closeMobileDrawer();
        closeThemeDropdown();
    }
});

/* --- TIME-OF-DAY THEME ENGINE --- */
function getAutoThemeName() {
    var h = new Date().getHours();
    if (h >= 5 && h < 11) return 'pagi';
    if (h >= 11 && h < 16) return 'siang';
    if (h >= 16 && h < 19) return 'sore';
    return 'malam';
}

const themeIcons = {
    auto: 'fa-wand-magic-sparkles',
    pagi: 'fa-sun-plant-wilt',
    siang: 'fa-sun',
    sore: 'fa-cloud-sun',
    malam: 'fa-moon'
};

const themeLabels = {
    auto: 'Auto',
    pagi: 'Pagi',
    siang: 'Siang',
    sore: 'Sore',
    malam: 'Malam'
};

function applyThemeUI(mode) {
    var autoTheme = getAutoThemeName();
    var activeTheme = mode === 'auto' ? autoTheme : mode;

    document.documentElement.setAttribute('data-theme', activeTheme);
    document.documentElement.setAttribute('data-theme-mode', mode);

    var iconElem = document.getElementById('themeToggleIcon');
    var labelElem = document.getElementById('themeActiveLabel');
    var autoDescElem = document.getElementById('themeAutoDesc');

    if (iconElem) {
        iconElem.className = 'fa-solid ' + (themeIcons[mode] || 'fa-clock');
    }
    if (labelElem) {
        labelElem.innerText = mode === 'auto' ? 'Auto (' + themeLabels[autoTheme] + ')' : themeLabels[mode];
    }
    if (autoDescElem) {
        autoDescElem.innerText = 'Aktif: Tema ' + themeLabels[autoTheme] + ' (' + new Date().getHours() + ':00 WIB)';
    }

    document.querySelectorAll('.theme-opt-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-theme-opt') === mode);
    });
}

function selectThemeMode(mode) {
    localStorage.setItem('jsit_lampung_theme_mode', mode);
    applyThemeUI(mode);
    closeThemeDropdown();
}

function toggleThemeDropdown(e) {
    if (e) e.stopPropagation();
    var menu = document.getElementById('themeDropdownMenu');
    var btn = document.getElementById('btnThemeToggle');
    if (menu && btn) {
        menu.classList.toggle('show');
        btn.classList.toggle('active');
    }
}

function closeThemeDropdown() {
    var menu = document.getElementById('themeDropdownMenu');
    var btn = document.getElementById('btnThemeToggle');
    if (menu) menu.classList.remove('show');
    if (btn) btn.classList.remove('active');
}

document.addEventListener('click', function (e) {
    var wrap = document.getElementById('themeSwitcherWrap');
    if (wrap && !wrap.contains(e.target)) {
        closeThemeDropdown();
    }
});

/* --- NEWS CAROUSEL & VIDEO PLAYER --- */
function selectNewsItem(el) {
    document.querySelectorAll('.news-scroll-item').forEach(item => item.classList.remove('active'));
    el.classList.add('active');

    document.getElementById('mainNewsImg').src = el.getAttribute('data-img');
    document.getElementById('mainNewsTitle').innerHTML = `<a href="${el.getAttribute('data-url')}">${el.getAttribute('data-title')}</a>`;
    document.getElementById('mainNewsDate').innerHTML = `<i class="fa-regular fa-calendar-days"></i> ${el.getAttribute('data-date')}`;
    document.getElementById('mainNewsExcerpt').textContent = el.getAttribute('data-excerpt');
    document.getElementById('mainNewsLink').href = el.getAttribute('data-url');
    document.getElementById('mainNewsImgLink').href = el.getAttribute('data-url');
}

function playJsitVideo(videoId, elem) {
    var iframe = document.getElementById('mainProfileVideoIframe');
    if (iframe) {
        iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1';
    }
    if (elem) {
        document.querySelectorAll('.video-item').forEach(item => item.classList.remove('active-video'));
        elem.classList.add('active-video');
    }
}

/* --- DYNAMIC QUOTES --- */
const educationQuotes = [
    { quote: "Mendidik generasi dengan memadukan kecerdasan intelektual, kematangan emosional, dan kekuatan spiritual.", author: "JSIT Wilayah Lampung" },
    { quote: "Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani.", author: "Ki Hajar Dewantara" },
    { quote: "Sekolah Islam Terpadu hadir sebagai mitra strategis orang tua dalam melahirkan generasi pemimpin masa depan.", author: "JSIT Indonesia" },
    { quote: "Guru yang terus belajar dan berkolaborasi adalah kunci utama lahirnya pendidikan bermutu di Bumi Ruwa Jurai.", author: "JSIT Wilayah Lampung" }
];

let quoteIdx = 0;
setInterval(function () {
    const content = document.getElementById('heroQuoteContent');
    if (!content) return;
    content.classList.add('quote-fade-out');
    setTimeout(() => {
        quoteIdx = (quoteIdx + 1) % educationQuotes.length;
        document.getElementById('heroQuoteText').textContent = `"${educationQuotes[quoteIdx].quote}"`;
        document.getElementById('heroQuoteAuthor').innerHTML = `&mdash; ${educationQuotes[quoteIdx].author}`;
        content.classList.remove('quote-fade-out');
    }, 400);
}, 5500);

/* --- LEAFLET MAP (TERPUSAT DI PROVINSI LAMPUNG) --- */
let homeMap;
function numberFormatIndo(num) {
    return new Intl.NumberFormat('id-ID').format(num || 0);
}

async function initHomeMap() {
    const mapContainer = document.getElementById('homeMap');
    if (!mapContainer) return;

    // Koordinat tengah Provinsi Lampung
    homeMap = L.map('homeMap').setView([-4.8555, 105.0273], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(homeMap);

    try {
        const response = await fetch('data/peta_data.json');
        const data = await response.json();

        if (data && data.success) {
            document.getElementById('total-lokasi').textContent = numberFormatIndo(data.stats.total_lokasi);
            document.getElementById('total-sekolah').textContent = numberFormatIndo(data.stats.total_sekolah);
            document.getElementById('total-pendidik').textContent = numberFormatIndo(data.stats.total_pendidik);

            const markers = [];
            data.kabupaten.forEach(kab => {
                const circle = L.circleMarker([kab.lat, kab.lng], {
                    color: '#e5a93c',
                    fillColor: '#1d4ed8',
                    fillOpacity: 0.85,
                    radius: 9,
                    weight: 2
                }).addTo(homeMap);

                const popupHtml = `
                    <div style="font-family: 'Plus Jakarta Sans', sans-serif; min-width: 210px;">
                        <h4 style="font-size: 14px; font-weight: 800; color: #081c36; margin-bottom: 2px;">${kab.nama_kabupaten}</h4>
                        <p style="font-size: 11px; color: #64748b; margin-bottom: 8px;">${kab.nama_propinsi}</p>
                        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 8px; border-radius: 8px; text-align: center;">
                            <span style="font-size: 11px; color: #166534; font-weight: 700;">Sekolah Anggota SIT</span><br>
                            <strong style="font-size: 18px; color: #14532d;">${numberFormatIndo(kab.jumlah_sekolah)} Sekolah</strong><br>
                            <span style="font-size: 11px; color: #475569;">(${numberFormatIndo(kab.jumlah_pendidik)} Pendidik)</span>
                        </div>
                    </div>
                `;
                circle.bindPopup(popupHtml);
                circle.bindTooltip(kab.nama_kabupaten);
                markers.push(circle);
            });

            if (markers.length > 0) {
                const group = new L.featureGroup(markers);
                homeMap.fitBounds(group.getBounds().pad(0.2));
            }
        }
    } catch (err) {
        console.error('Gagal memuat data peta JSIT Lampung:', err);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    var savedMode = localStorage.getItem('jsit_lampung_theme_mode') || 'auto';
    applyThemeUI(savedMode);
    initHomeMap();
});
