/* PORTCITY PREMIUM SCRIPT - FINAL VERSION
   Tüm Görevler Entegre Edildi
*/

/* --- ÖDEV KRİTERİ: Global Değişken (Görev 7) --- */
let globalLikeCount = 120; // Başlangıç beğeni sayısı

// DOM Yüklendiğinde Tüm Fonksiyonları Başlat (Görev 1)
document.addEventListener('DOMContentLoaded', () => {
    console.log("PortCity Scripts Loaded.");
    
    initPreloader();
    initTheme();          // Görev 4
    initMenuInteractions(); // Görev 2 & 3
    
    // Sayfa elemanları varsa ilgili fonksiyonları çalıştır
    if (document.getElementById('interactiveImg')) initImageZoom(); // Görev 9
    if (document.getElementById('likeBtn')) initLikeSystem();       // Görev 7
    if (document.querySelector('.service-card')) initServiceCards(); // Görev 5
    if (document.getElementById('dynamic-activities')) initActivityList(); // Görev 6
    if (document.getElementById('contactForm')) initContactForm();  // Görev 8
});


/* --- GÖREV 1: Preloader ve Hoşgeldin Mesajı --- */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                // Oturumda 1 kere göster
                if (!sessionStorage.getItem('welcomeShown')) {
                    alert("PortCity Tanıtım Sitesine Hoş Geldiniz!");
                    sessionStorage.setItem('welcomeShown', 'true');
                }
            }, 500);
        }, 800);
    }
}


/* --- GÖREV 2 & 3: Menü Etkileşimi --- */
function initMenuInteractions() {
    const links = document.querySelectorAll('.nav-link');
    
    links.forEach(link => {
        // Görev 2: Mouseover
        link.addEventListener('mouseover', () => {
            if (!link.classList.contains('active')) {
                link.style.color = '#ffcc00'; 
            }
        });

        // Görev 2: Mouseout
        link.addEventListener('mouseout', () => {
            if (!link.classList.contains('active')) {
                link.style.color = ''; 
            }
        });

        // Görev 3: Click & Aktif Class
        link.addEventListener('click', () => {
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}


/* --- GÖREV 4: Tema Değiştirme (Koyu Mod) --- */
function initTheme() {
    const themeBtn = document.getElementById('themeBtn');
    
    // Eğer sayfada buton yoksa (örneğin hata varsa) dur.
    if (!themeBtn) return;

    const icon = themeBtn.querySelector('i');
    
    // Hafızadaki temayı hatırla
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if(icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }

    themeBtn.addEventListener('click', () => {
        // Class ekle/çıkar
        document.body.classList.toggle('dark-mode');
        
        // İkon değiştirme mantığı
        if (document.body.classList.contains('dark-mode')) {
            if(icon) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            }
            localStorage.setItem('theme', 'dark');
        } else {
            if(icon) {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
            localStorage.setItem('theme', 'light');
        }
    });
}


/* --- GÖREV 5: Hizmetler Hover (scrollHeight Düzeltmesi) --- */
function initServiceCards() {
    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {
        const info = card.querySelector('.hover-info');
        const text = card.getAttribute('data-detail');
        
        if(info) {
            info.textContent = text;
            
            card.addEventListener('mouseover', () => {
                // Yazı boyutuna göre otomatik açıl
                info.style.height = info.scrollHeight + "px"; 
                info.style.opacity = '1';
                info.style.marginTop = '10px';
            });

            card.addEventListener('mouseout', () => {
                info.style.height = '0';
                info.style.opacity = '0';
                info.style.marginTop = '0';
            });
        }
    });
}


/* --- GÖREV 6: Dinamik Aktivite Listesi (Zorunlu Array + Map) --- */
function initActivityList() {
    const container = document.getElementById('dynamic-activities');
    
    if (container) {
        // Ödevde istenen sabit liste
        const activities = [
          "Tekne Turu",
          "Dalış Deneyimi",
          "Marina Restoranları",
          "Gün Batımı Yürüyüşü"
        ];

        // Map kullanımı (Zorunlu)
        container.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <i class="fa-solid fa-circle-check"></i>
                <div>
                    <strong>${activity}</strong><br>
                    <small style="color: gray;">PortCity Ayrıcalığı</small>
                </div>
            </div>
        `).join('');
    }
}


/* --- GÖREV 7: Beğeni Sayacı (Global Değişkenli Düzeltme) --- */
function initLikeSystem() {
    const btn = document.getElementById('likeBtn');
    const display = document.getElementById('likeCount');
    
    // Global değişkeni ekrana yaz
    if(display) display.textContent = globalLikeCount;

    if (btn && display) {
        btn.addEventListener('click', () => {
            // Global değişkeni artır
            globalLikeCount++;
            
            // DOM güncelle
            display.textContent = globalLikeCount;
            
            // Animasyon
            display.style.transform = "scale(1.5)";
            setTimeout(() => {
                display.style.transform = "scale(1)";
            }, 200);

            // Buton metni değişimi
            btn.innerHTML = `<i class="fa-solid fa-heart"></i> Harika!`;
        });
    }
}


/* --- GÖREV 8: İletişim Formu --- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successBox = document.getElementById('formSuccess');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const msg = document.getElementById('message');

            // Hata gösterme fonksiyonu
            const showError = (input, message) => {
                const errorTag = input.nextElementSibling;
                if(errorTag) {
                    errorTag.textContent = message;
                    errorTag.style.display = 'block';
                }
                input.style.borderColor = 'red';
                isValid = false;
            };

            // Hata temizleme
            const clearError = (input) => {
                const errorTag = input.nextElementSibling;
                if(errorTag) errorTag.style.display = 'none';
                input.style.borderColor = '#ddd';
            };

            // Kontroller
            if(name.value.trim() === "") showError(name, "İsim alanı boş bırakılamaz.");
            else clearError(name);

            if(!email.value.includes('@')) showError(email, "Geçerli bir e-posta giriniz.");
            else clearError(email);

            if(msg.value.trim() === "") showError(msg, "Mesaj boş olamaz.");
            else clearError(msg);

            // Sonuç
            if (isValid) {
                if(successBox) {
                    successBox.innerHTML = `<i class="fa-solid fa-check-circle"></i> Mesajınız iletildi, ${name.value}!`;
                    successBox.style.display = 'block';
                    successBox.style.color = 'green';
                    setTimeout(() => { successBox.style.display = 'none'; }, 3000);
                }
                form.reset();
            }
        });
    }
}


/* --- GÖREV 9: Görsel Büyütme --- */
function initImageZoom() {
    const wrapper = document.querySelector('.image-wrapper');
    const overlay = wrapper.querySelector('.overlay');
    
    if (wrapper) {
        wrapper.addEventListener('click', () => {
            wrapper.classList.toggle('active-zoom');
            
            if (overlay) {
                if (wrapper.classList.contains('active-zoom')) {
                    overlay.style.display = 'none';
                } else {
                    overlay.style.display = 'flex';
                }
            }
        });
    }
}