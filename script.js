/* =========================================
   1. VARIABEL GLOBAL
========================================= */
let isPlaying = false;
let audioObj = document.getElementById('bg-music');
let isAutoScrolling = false;
let autoScrollInterval;

/* =========================================
   2. BUKA UNDANGAN & MULAI ANIMASI
========================================= */
function openInvitation() {
    const cover = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');
    const bottomNav = document.getElementById('bottom-navbar');
    const musicIcon = document.getElementById('music-icon');
    const scrollBtn = document.getElementById('auto-scroll-btn');
    
    // Putar Musik Otomatis
    if (audioObj) {
        audioObj.play().then(() => {
            isPlaying = true;
            musicIcon.classList.add('action-active');
        }).catch(() => console.log("Autoplay dicegah browser"));
    }
    
    cover.style.transform = 'translateY(-100vh)';
    cover.style.opacity = '0';
    
    setTimeout(() => {
        cover.style.display = 'none';
        mainContent.style.display = 'block';
        bottomNav.style.display = 'flex'; 
        scrollBtn.style.display = 'flex'; 
        
        startCountdown();
        window.scrollBy(0, 1); 
    }, 800);
}

/* =========================================
   3. GULIR MULUS VIA MENU
========================================= */
function scrollToSection(sectionId, event) {
    if(event) event.preventDefault();
    if(isAutoScrolling) toggleAutoScroll(); 

    const targetSection = document.getElementById(sectionId);
    if(targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/* =========================================
   4. KONTROL TEMA, MUSIK, & AUTO SCROLL
========================================= */
function toggleTheme(event) {
    if(event) event.preventDefault();
    document.body.classList.toggle('dark-mode');
    const themeIcon = document.getElementById('theme-icon');
    
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.className = 'fa-solid fa-sun action-active'; 
    } else {
        themeIcon.className = 'far fa-moon'; 
    }
}

function toggleMusic(event) {
    if(event) event.preventDefault();
    const musicIcon = document.getElementById('music-icon');
    
    if (isPlaying) {
        audioObj.pause();
        musicIcon.className = 'fas fa-volume-mute'; 
        musicIcon.classList.remove('action-active');
    } else {
        audioObj.play();
        musicIcon.className = 'fas fa-music action-active'; 
    }
    isPlaying = !isPlaying;
}

function toggleAutoScroll(event) {
    if(event) event.preventDefault();
    const scrollIcon = document.getElementById('scroll-icon');

    if (isAutoScrolling) {
        clearInterval(autoScrollInterval);
        scrollIcon.className = 'fas fa-play';
        isAutoScrolling = false;
    } else {
        scrollIcon.className = 'fas fa-pause';
        isAutoScrolling = true;
        
        // KECEPATAN DITINGKATKAN: window.scrollBy(0, 2) setiap 15ms
        autoScrollInterval = setInterval(() => {
            window.scrollBy(0, 2); 
            
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 5) {
                clearInterval(autoScrollInterval);
                scrollIcon.className = 'fas fa-play';
                isAutoScrolling = false;
            }
        }, 15);
    }
}

window.addEventListener('wheel', () => { if(isAutoScrolling) toggleAutoScroll(); });
window.addEventListener('touchstart', () => { if(isAutoScrolling) toggleAutoScroll(); });

/* =========================================
   5. DETEKSI SCROLL UNTUK ANIMASI & MENU AKTIF
========================================= */
const morphObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            const navItems = document.querySelectorAll('.nav-item');
            
            navItems.forEach(nav => {
                if(!nav.classList.contains('action-btn')) { 
                    nav.classList.remove('active');
                    if (nav.getAttribute('href') === `#${id}`) {
                        nav.classList.add('active');
                    }
                }
            });
        }
    });
}, { threshold: 0.3 }); 

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.morph-element').forEach((el) => morphObserver.observe(el));
    document.querySelectorAll('.scroll-section').forEach((sec) => navObserver.observe(sec));
});

/* =========================================
   6. HITUNG MUNDUR (02 JUNI 2026)
========================================= */
function startCountdown() {
    const countDownDate = new Date("Jun 02, 2026 09:00:00").getTime();
    setInterval(function() {
        const distance = countDownDate - new Date().getTime();
        if (distance < 0) return;
        
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("hari").innerText = d < 10 ? '0' + d : d;
        document.getElementById("jam").innerText = h < 10 ? '0' + h : h;
        document.getElementById("menit").innerText = m < 10 ? '0' + m : m;
        document.getElementById("detik").innerText = s < 10 ? '0' + s : s;
    }, 1000);
}

function copyRekening() {
    const norek = document.getElementById("norek").innerText;
    navigator.clipboard.writeText(norek).then(() => { alert("Nomor Rekening BCA berhasil disalin!"); });
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('rsvp-form');
    const wishesBox = document.getElementById('wishes-box');
    
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault(); 
            const btnSubmit = form.querySelector('button');
            const originalText = btnSubmit.innerHTML;
            
            btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            btnSubmit.disabled = true;

            const inputNama = form.nama.value;
            const inputKehadiran = form.kehadiran.value;
            const inputPesan = form.pesan.value;
            const badgeClass = inputKehadiran === 'Hadir' ? 'badge-pink' : 'badge-red';

            const newWish = document.createElement('div');
            newWish.classList.add('wish-card');
            newWish.innerHTML = `
                <h4>${inputNama} <span class="badge ${badgeClass}">${inputKehadiran}</span></h4>
                <p class="wish-text">${inputPesan}</p>
            `;

            setTimeout(() => {
                wishesBox.prepend(newWish); 
                form.reset();
                btnSubmit.innerHTML = originalText;
                btnSubmit.disabled = false;
            }, 800);
        });
    }
});