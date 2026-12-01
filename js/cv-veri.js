/* ==========================================================================
   CV VERİ DOSYASI  —  ✏️ Mert Baytoz
   --------------------------------------------------------------------------
   Sitedeki TÜM yazılar bu dosyadan gelir. CV'n değişince sadece burayı düzenle.

   NASIL DÜZENLENİR?
   • Tırnak içindeki "metinleri" değiştir, kaydet, sayfayı yenile. Bu kadar!
   • Metnin içinde çift tırnak (") kullanacaksan başına \ koy:  \"örnek\"
   • Yeni bir deneyim eklemek için ilgili "altDallar" listesindeki bir bloğu
     { ... } süslü parantezleriyle birlikte kopyala, virgülle ayırıp yapıştır,
     içini doldur. "id" her blokta farklı olmalı.
   • "sahne" alanı hangi animasyonun oynayacağını seçer. Bilinmeyen bir sahne
     adı yazarsan (ya da hiç yazmazsan) sade bir defter sayfası animasyonu açılır.
     Hazır sahneler: egitim-harita, lisans, yuksek-lisans, dunya-harita, erasmus,
     work-travel, izmir-harita, koruncuk, tegv, karne, iletisim, sade
   ========================================================================== */

window.CV = {
  kisi: {
    ad: "Mert Baytoz",
    unvan: "Sınıf Öğretmeni | Eğitimci",
    sehir: "İzmir, Türkiye",
    telefon: "0534 243 55 76",
    eposta: "mertbaytoz1@gmail.com"
  },

  /* Giriş sahnesindeki konuşmalar */
  tanitim: {
    mudurKapi: "Girin!",
    mert: "Merhaba hocam! Ben Mert Baytoz, sınıf öğretmeniyim. Ege Üniversitesi'nde lisansımı ve akran zorbalığı üzerine tezli yüksek lisansımı tamamladım. Polonya'da Erasmus+, ABD'de Work and Travel yaptım; Koruncukköy ve TEGV'de çocuklarla gönüllü çalıştım. Size kendimi anlatmaya geldim!",
    mudur: "Hoş geldin Mert! Otur bakalım, merak ettiklerimi soracağım…",
    ipucu: "Başımın üstündeki balonlardan birine tıkla, konuşalım!"
  },

  /* Müdürün başının üstündeki düşünce balonları (sırası = ekrandaki sıra) */
  basliklar: [
    {
      id: "egitim",
      balon: "Eğitim",
      ikon: "🎓",
      sahne: "egitim-harita",
      mudurSorusu: "Önce eğitimini konuşalım. Nerede okudun?",
      ozet: "İzmir'de, Ege Üniversitesi'nde lisans ve bütünleşik tezli yüksek lisans programlarını tamamladım.",
      altDallar: [
        {
          id: "lisans",
          baslik: "Lisans",
          sahne: "lisans",
          rol: "Sınıf Öğretmenliği (Lisans)",
          kurum: "Ege Üniversitesi – Eğitim Fakültesi, Temel Eğitim Bölümü",
          tarih: "Eylül 2026 – Haziran 2030 · Mezun",
          aciklama: "İlköğretim pedagojisi, sınıf yönetimi, öğretim materyali tasarımı ve çocuk gelişimi alanlarında lisans eğitimimi tamamlayarak mezun oldum."
        },
        {
          id: "yuksek-lisans",
          baslik: "Yüksek Lisans",
          sahne: "yuksek-lisans",
          rol: "Sınıf Eğitimi Tezli Yüksek Lisans (Bütünleşik Program)",
          kurum: "Ege Üniversitesi – Eğitim Bilimleri Enstitüsü",
          tarih: "Eylül 2029 – Haziran 2031 · Mezun",
          aciklama: "Bütünleşik yüksek lisans programı kapsamında lisansüstü ders aşamasını ve tez araştırmamı tamamlayarak yüksek lisans derecesiyle mezun oldum.",
          ekBaslik: "Tez konusu",
          ekMetin: "İlkokul Öğrencilerinde Akran Zorbalığı Davranışlarının İncelenmesi ve Sınıf İçi Önleyici Müdahale Programlarının Etkililiği"
        }
      ]
    },
    {
      id: "uluslararasi",
      balon: "Uluslararası",
      ikon: "✈️",
      sahne: "dunya-harita",
      mudurSorusu: "Yurt dışında neler yaptın, anlat bakalım!",
      ozet: "Polonya'da iki dönem Erasmus+ öğrencisi oldum, ABD'de Work and Travel programıyla çalıştım.",
      altDallar: [
        {
          id: "erasmus",
          baslik: "Erasmus+",
          sahne: "erasmus",
          rol: "Sınıf Öğretmenliği – Erasmus+ Öğrenci Değişimi",
          kurum: "Uniwersytet Opolski (University of Opole) – Opole, Polonya",
          tarih: "Ekim 2028 – Haziran 2029 · 2 Dönem",
          aciklama: "Lisans eğitimimin 3. sınıf güz ve bahar dönemlerini Polonya'da İngilizce müfredat kapsamında başarıyla tamamlayarak Avrupa eğitim sistemlerini yerinde gözlemledim."
        },
        {
          id: "work-travel",
          baslik: "Work and Travel",
          sahne: "work-travel",
          rol: "Work and Travel Program Katılımcısı",
          kurum: "Amerika Birleşik Devletleri (ABD)",
          tarih: "Haziran 2028 – Eylül 2028",
          aciklama: "Yaz dönemi kültürel değişim ve çalışma programı kapsamında hizmet ve operasyon süreçlerinde aktif görev alarak çok kültürlü iş ortamında İngilizce iletişim becerilerimi geliştirdim."
        }
      ]
    },
    {
      id: "gonulluluk",
      balon: "Gönüllülük",
      ikon: "❤️",
      sahne: "izmir-harita",
      mudurSorusu: "Peki çocuklarla gönüllü olarak nerelerde çalıştın?",
      ozet: "İzmir'de Koruncuk Vakfı Koruncukköy (Urla) ve TEGV Eşrefpaşa'da çocukların eğitimine gönüllü destek verdim.",
      altDallar: [
        {
          id: "koruncuk",
          baslik: "Koruncukköy",
          sahne: "koruncuk",
          vurgulu: true,
          rol: "Eğitim ve Materyal Geliştirme Gönüllüsü",
          kurum: "Koruncuk Vakfı – Koruncukköy, Urla / İzmir",
          tarih: "Kasım 2029 – Haziran 2030 · Haftada 3 saat",
          aciklama: "Dezavantajlı çocukların eğitim süreçlerine destek olmak amacıyla haftada 3 saat eğitsel materyal geliştirme ve birebir öğrenme desteği çalışmalarında görev aldım."
        },
        {
          id: "tegv",
          baslik: "TEGV",
          sahne: "tegv",
          rol: "Eğitim Gönüllüsü",
          kurum: "Türkiye Eğitim Gönüllüleri Vakfı (TEGV) – Eşrefpaşa Öğrenim Birimi, İzmir",
          tarih: "Aralık 2027 – Haziran 2028 · Haftada 2 saat",
          aciklama: "Destekleyici Ev Ödevi Çalışmaları programı kapsamında haftada 2 saat ilkokul öğrencilerinin ders takibi ve ödev süreçlerine destek oldum."
        }
      ]
    },
    {
      id: "yetkinlikler",
      balon: "Yetkinlikler",
      ikon: "📋",
      sahne: "karne",
      mudurSorusu: "Bir de karnene bakalım…",
      ozet: "Dil bilgim, sınavlarım ve mesleki yetkinliklerim.",
      /* Karnedeki satırlar: sol = ders, sağ = not */
      karne: [
        { ders: "Yabancı Dil – İngilizce", not: "C1 · İleri" },
        { ders: "IELTS Academic", not: "7.5+" },
        { ders: "ALES", not: "✓" },
        { ders: "Sınıf Yönetimi", not: "Pekiyi" },
        { ders: "Akran Zorbalığı Önleme", not: "Pekiyi" },
        { ders: "Öğretim Materyali Tasarımı", not: "Pekiyi" },
        { ders: "Akademik Araştırma ve Tez Yazımı", not: "Pekiyi" },
        { ders: "Öğrenci Rehberliği", not: "Pekiyi" }
      ],
      karneDamga: "TEŞEKKÜR",
      ayrinti: "İngilizce – İleri Düzey / C1 (IELTS Academic 7.5+; Uniwersytet Opolski'de 2 dönem İngilizce eğitim ve ABD Work and Travel deneyimi). Sınavlar: IELTS Academic (7.5+), ALES.",
      altDallar: []
    },
    {
      id: "iletisim",
      balon: "İletişim",
      ikon: "✉️",
      sahne: "iletisim",
      mudurSorusu: "Sana nasıl ulaşabiliriz?",
      ozet: "Bana her zaman yazabilir ya da arayabilirsiniz.",
      altDallar: []
    }
  ]
};
