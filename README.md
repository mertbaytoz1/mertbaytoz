# 🏫 Müdürün Odası — İnteraktif Özgeçmiş

**Tasarım & Kod: Mert Baytoz** ✏️

Çizgi film tarzında, müdürün odasında geçen interaktif bir CV sitesi. Mert kapıyı çalar,
içeri girer, kendini tanıtır; müdürün başının üstünde beliren düşünce balonlarına tıklayınca
tavandan projeksiyon perdesi iner ve her başlık kendi animasyonuyla anlatılır.

## 📁 Klasör yapısı

```
index.html          → sayfanın iskeleti
css/stil.css        → renkler, yerleşim, mobil düzen
js/cv-veri.js       → ⭐ CV İÇERİĞİNİN TAMAMI (düzenlenecek tek dosya)
js/karakterler.js   → Mert, müdür hanım ve çocukların çizimleri
js/sahneler.js      → perdede oynayan animasyonlar (haritalar, karne, zarf…)
js/ses.js           → ses efektleri (dosya yok, tarayıcıda üretiliyor)
js/uygulama.js      → oda sahnesi, giriş akışı, balonlar, perde
assets/             → Atatürk portresi buraya
```

## ✏️ CV'yi güncellemek

Sadece **`js/cv-veri.js`** dosyasını aç, tırnak içindeki metinleri değiştir, kaydet,
sayfayı yenile. Dosyanın en üstünde adım adım açıklama var.

- Yeni deneyim eklemek: ilgili `altDallar` listesindeki bir `{ … }` bloğunu kopyala, virgülle ayırıp yapıştır, `id`'sini değiştir.
- Yeni ana başlık eklemek: `basliklar` listesine yeni bir blok ekle. Özel bir animasyonu yoksa sade "defter sayfası" sahnesi otomatik açılır.

## 🖼️ Atatürk portresini eklemek

Seçtiğin fotoğrafı **`assets/ataturk.jpg`** adıyla `assets` klasörüne koy. Çerçeve onu
otomatik olarak gösterir; dosya yoksa yerinde sade bir yer tutucu durur.

## 🌍 GitHub Pages'te yayınlamak

1. GitHub'da yeni bir depo aç (ör. `mert-baytoz-cv`).
2. Bu klasördeki her şeyi depoya yükle (`index.html` en üst seviyede olmalı).
3. **Settings → Pages → Branch: `main` / root → Save**.
4. Birkaç dakika sonra site `https://KULLANICI-ADIN.github.io/mert-baytoz-cv/` adresinde yayında.

Bilgisayarda denemek için `index.html` dosyasına çift tıklaman yeterli.

## 🔊 Ses

Sesler varsayılan olarak kapalıdır; sol alttaki **Ses** düğmesiyle açılır.
Tercih tarayıcıda hatırlanır.

---
<sub>~ M.B. ~ sandalyenin üzerindeki imzayı bulabilecek misin? 😉</sub>
