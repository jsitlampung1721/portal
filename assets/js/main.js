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

function toggleMobileSub(elem) {
    var subMenu = elem.nextElementSibling;
    var icon = elem.querySelector('.sub-icon');
    if (subMenu.style.display === 'none' || subMenu.style.display === '') {
        subMenu.style.display = 'block';
        if (icon) icon.style.transform = 'rotate(180deg)';
    } else {
        subMenu.style.display = 'none';
        if (icon) icon.style.transform = 'rotate(0deg)';
    }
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

/* --- LIGHTBOX GALLERY --- */
let lightboxImages = [];
let currentLightboxIndex = 0;

function initArticleLightbox() {
    const galleryImgs = document.querySelectorAll('.kegiatan-img-wrap img, .featured-img-wrap img');
    lightboxImages = [];
    galleryImgs.forEach((img) => {
        if (img.src) {
            let existingIndex = lightboxImages.indexOf(img.src);
            if (existingIndex === -1) {
                lightboxImages.push(img.src);
                existingIndex = lightboxImages.length - 1;
            }
            const targetIndex = existingIndex;
            img.style.cursor = 'zoom-in';
            img.onclick = function (e) {
                e.preventDefault();
                openLightboxModal(targetIndex);
            };
        }
    });
}

function openLightboxModal(index) {
    if (!lightboxImages.length) return;
    currentLightboxIndex = index;
    updateLightboxDisplay();
    document.getElementById('lightboxModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightboxModal() {
    document.getElementById('lightboxModal').classList.remove('active');
    document.body.style.overflow = '';
}

function prevLightboxImage() {
    currentLightboxIndex = currentLightboxIndex > 0 ? currentLightboxIndex - 1 : lightboxImages.length - 1;
    updateLightboxDisplay();
}

function nextLightboxImage() {
    currentLightboxIndex = currentLightboxIndex < lightboxImages.length - 1 ? currentLightboxIndex + 1 : 0;
    updateLightboxDisplay();
}

function updateLightboxDisplay() {
    const imgElem = document.getElementById('lightboxTargetImg');
    const counterElem = document.getElementById('lightboxCounter');
    imgElem.src = lightboxImages[currentLightboxIndex];
    counterElem.innerText = `Foto ${currentLightboxIndex + 1} dari ${lightboxImages.length}`;
}

document.addEventListener('keydown', function (e) {
    if (document.getElementById('lightboxModal').classList.contains('active')) {
        if (e.key === 'ArrowLeft') prevLightboxImage();
        if (e.key === 'ArrowRight') nextLightboxImage();
        if (e.key === 'Escape') closeLightboxModal();
    } else {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openSearchModal();
        }
        if (e.key === 'Escape') {
            closeSearchModal();
            closeMobileDrawer();
            closeThemeDropdown();
        }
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

    if (iconElem) iconElem.className = 'fa-solid ' + (themeIcons[mode] || 'fa-clock');
    if (labelElem) labelElem.innerText = mode === 'auto' ? ('Auto (' + themeLabels[autoTheme] + ')') : themeLabels[mode];
    if (autoDescElem) autoDescElem.innerText = 'Aktif: Tema ' + themeLabels[autoTheme] + ' (' + new Date().getHours() + ':00 WIB)';

    document.querySelectorAll('.theme-opt-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-theme-opt') === mode);
    });

    document.querySelectorAll('.mobile-theme-chip').forEach(function (chip) {
        if (chip.getAttribute('data-mobile-theme') === mode) {
            chip.style.borderColor = 'var(--gold-accent)';
            chip.style.background = 'rgba(229, 169, 60, 0.25)';
            chip.style.fontWeight = '700';
        } else {
            chip.style.borderColor = 'rgba(255,255,255,0.15)';
            chip.style.background = 'rgba(255,255,255,0.08)';
            chip.style.fontWeight = 'normal';
        }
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
    document.getElementById('mainNewsTitle').innerHTML = `<a href="${el.getAttribute('data-url')}" style="color: inherit;">${el.getAttribute('data-title')}</a>`;
    document.getElementById('mainNewsDate').innerHTML = `<i class="fa-regular fa-calendar-days"></i> ${el.getAttribute('data-date')}`;
    document.getElementById('mainNewsExcerpt').textContent = el.getAttribute('data-excerpt');
    document.getElementById('mainNewsLink').href = el.getAttribute('data-url');
    document.getElementById('mainNewsImgLink').href = el.getAttribute('data-url');
}

function playJsitVideo(videoId, elem) {
    var iframe = document.getElementById('mainProfileVideoIframe');
    if (iframe) iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1';
    if (elem) {
        document.querySelectorAll('.video-item').forEach(item => item.classList.remove('active-video'));
        elem.classList.add('active-video');
    }
}

/* --- DYNAMIC EDUCATION QUOTES --- */
const educationQuotes = [
    { quote: "Ing ngarsa sung tuladha, ing madya mangun karsa, tut wuri handayani.", author: "Ki Hajar Dewantara" },
    { quote: "Mendidik generasi dengan memadukan kecerdasan intelektual, kematangan emosional, dan kekuatan spiritual.", author: "JSIT Wilayah Lampung" },
    { quote: "Guru yang berkualitas adalah kunci utama melahirkan generasi emas di Bumi Ruwa Jurai.", author: "JSIT Lampung" },
    { quote: "Investasi dalam ilmu dan pengetahuan selalu memberikan hasil terbaik bagi masa depan bangsa.", author: "Benjamin Franklin" },
    { quote: "Efektif, Solid, dan Berdaya — Bersama memajukan Sekolah Islam Terpadu di Provinsi Lampung.", author: "JSIT Wilayah Lampung" }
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
    }, 500);
}, 5500);

/* --- LEAFLET MAP (TERPUSAT DI PROVINSI LAMPUNG) --- */
let homeMap;
function numberFormatIndo(num) {
    return new Intl.NumberFormat('id-ID').format(num || 0);
}

async function initHomeMap() {
    const mapContainer = document.getElementById('homeMap');
    if (!mapContainer) return;

    homeMap = L.map('homeMap').setView([-4.8555, 105.0273], 8);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(homeMap);

    try {
        const response = await fetch('data/peta_data.json');
        const data = await response.json();

        if (data && data.success) {
            document.getElementById('total-lokasi').textContent = numberFormatIndo(data.stats.total_lokasi);
            document.getElementById('total-gratis').textContent = numberFormatIndo(data.stats.total_sekolah);
            document.getElementById('total-bayar').textContent = numberFormatIndo(data.stats.total_pendidik);

            const markers = [];
            data.kabupaten.forEach(kab => {
                const circle = L.circleMarker([kab.lat, kab.lng], {
                    color: '#e5a93c',
                    fillColor: '#1d4ed8',
                    fillOpacity: 0.75,
                    radius: 8,
                    weight: 2
                }).addTo(homeMap);

                const popupHtml = `
                    <div style="font-family: 'Plus Jakarta Sans', sans-serif; padding: 4px; min-width: 220px;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
                            <h4 style="font-size: 14px; font-weight: 800; color: #081c36; margin: 0;">${kab.nama_kabupaten}</h4>
                            <span style="background: #e0f2fe; color: #0369a1; padding: 2px 8px; border-radius: 10px; font-size: 10px; font-weight: 800;">AKTIF</span>
                        </div>
                        <p style="font-size: 12px; color: #64748b; margin: 0 0 10px 0;"><i class="fa-solid fa-map-pin" style="color: #e5a93c;"></i> ${kab.nama_propinsi}</p>
                        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; padding: 10px; border-radius: 12px; text-align: center;">
                            <div style="font-size: 11px; color: #166534; font-weight: 700; text-transform: uppercase;">Sekolah Anggota SIT</div>
                            <div style="font-size: 20px; font-weight: 800; color: #14532d; margin: 2px 0;">${numberFormatIndo(kab.jumlah_sekolah)} <span style="font-size: 12px; font-weight: 600;">Sekolah</span></div>
                            <div style="font-size: 11px; color: #166534;">(${numberFormatIndo(kab.jumlah_pendidik)} Pendidik)</div>
                        </div>
                    </div>
                `;
                circle.bindPopup(popupHtml);
                circle.bindTooltip(kab.nama_kabupaten, { permanent: false, direction: 'top' });
                markers.push(circle);
            });

            if (markers.length > 0) {
                const group = new L.featureGroup(markers);
                homeMap.fitBounds(group.getBounds().pad(0.15));
            }
        }
    } catch (err) {
        console.error('Gagal memuat data peta JSIT Lampung:', err);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    var savedMode = localStorage.getItem('jsit_lampung_theme_mode') || 'auto';
    applyThemeUI(savedMode);
    initArticleLightbox();
    initHomeMap();
});
