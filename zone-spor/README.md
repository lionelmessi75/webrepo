# Zone Spor Salonu (Silivri) — Web Tasarım Projesi

**Öğrenci Bilgileri**
- **Ad Soyad:** İdris Efe Özgün
- **Sınıf / No:** 11/B — 968
- **Konu:** Spor Salonu Üyelik ve Tanıtım Sitesi (5 Sayfa)
- **Teslim Tarihi:** 05.01.2027

## Klasör Yapısı

```text
zone-spor/
├── index.html              # Ana Sayfa
├── hakkimizda.html         # Hakkımızda, Eğitmenler & Galeri
├── programlar.html         # Haftalık Ders Programı (DataTables) & BMI Hesaplayıcı
├── uyelik.html             # Üyelik Paketleri, Ön Kayıt Formu & SSS
├── iletisim.html           # İletişim, Harita & SummerNote Editörlü Form
├── README.md               # Öğrenci bilgileri ve değerlendirme kriterleri
└── assets/
    ├── css/style.css       # Özel CSS tasarım sistemi (Endüstriyel Beton & Tuğla Kırmızısı)
    ├── js/main.js          # JavaScript & jQuery etkileşimleri ve doğrulama
    ├── audio/antrenman-ritmi.wav
    └── images/             # 7 adet salon ve eğitmen fotoğrafı
```

## Değerlendirme Kriterleri (100 Puan)

| Kriter | Puan | Uygulandığı Yer |
| --- | :---: | --- |
| Klasör/dosya düzeni | 5 | Düzenli kök dizin + `assets/css`, `assets/js`, `assets/images`, `assets/audio` |
| Metin biçimlendirme etiketleri | 5 | `h1`–`h6`, `strong`, `em`, `mark`, `small`, `blockquote`, `ul`/`ol`, `hr`, `sub` |
| Yeterli içerik bulunması | 10 | 5 sayfanın tamamında Silivri merkezli özgün Türkçe içerik |
| Form kullanımı ve doğrulama | 10 | `uyelik.html` ve `iletisim.html` HTML5 + JS/jQuery canlı doğrulama |
| Resim, Iframe, Video, Harita, Müzik | 10 | Yerel fotoğraflar, YouTube HIIT videosu (`iframe`), OpenStreetMap Silivri haritası (`iframe`), yerel `<audio>` oynatıcı |
| Kutu (`div`) ile arayüz tasarımı | 20 | Endüstriyel ızgara, kart, zaman çizelgesi, istatistik ve fiyat kutuları |
| Menü-navigasyon | 10 | Sabit üst menü, aktif sayfa çizgisi, breadcrumb, mobil hamburger menü ve footer |
| CSS kullanımı (kendi kodlarınız) | 10 | `assets/css/style.css` |
| JavaScript / jQuery kullanımı | 10 | Sayaçlar, galeri filtre/lightbox, DataTables filtre, BMI hesabı, fiyat toggle, form doğrulama, `localStorage` |
| Bootstrap mobil uyumluluk | 5 | Bootstrap 5.3.3 |
| Icon kütüphanesi | 5 | Font Awesome 6.5.2 |
| DataTables.Net | 5 | `programlar.html` haftalık ders tablosu (Responsive + Türkçe) |
| Editör kütüphanesi | 5 | `iletisim.html` SummerNote 0.9.0 |

## Çalıştırma

`index.html` dosyasını herhangi bir modern tarayıcıda açmanız yeterlidir. CDN üzerinden yüklenen Bootstrap, Font Awesome, jQuery, DataTables ve SummerNote ile YouTube/Harita iframe'leri için internet bağlantısı önerilir. Yerel görseller ve ses dosyası çevrimdışı da çalışır.

## Geliştirme Notları (Arena uyarlaması)

Bu kopya, `webrepo` içinde `zone-spor/` klasöründe tutulur ve aşağıdaki iyileştirmeleri içerir:

- Görseller sıkıştırıldı: 7 fotoğrafın toplam boyutu yaklaşık 4,71 MB değerinden 0,70 MB değerine indirildi (kalite 80, salon görselleri 1200px, eğitmen görselleri 800px). Görsel kalitesinde gözle görülür fark yoktur.
- Sayfa altındaki görsellere `loading="lazy"`, `decoding="async"` ve gerçek boyutlarını belirten `width`/`height` öznitelikleri eklendi.
- Tüm sayfalara favicon (`assets/images/favicon.svg`) ve Open Graph paylaşım etiketleri (`og:title`, `og:description`, `og:image`, `og:locale`) eklendi.
- Ana sayfanın hero görseli için `preload` bağlantısı eklendi.
- Tipografi: `prototype` skill'i ile üç varyant `?variant=` üzerinden denendi. Seçilen varyant **B (Anton başlıklar + Barlow gövde)** oldu ve beş sayfaya da uygulandı; Inter ve Barlow Condensed kaldırıldı. Anton yalnızca 400 ağırlık taşıdığı için başlıklarda `font-weight: 400` kullanılır; sahte kalınlaştırma yapılmaz.
- Tipografi revizyonu: Anton poster görünümünün ağır durduğu görüldü. Başlıklarda **Marcellus**, gövdede **Jost** ile daha ince ve zarif bir eşleşmeye geçildi. Yukarıdaki Anton maddesi karar geçmişidir; güncel eşleşme budur.
- Antik Roma teması: Palet mermer, traverten, bazalt ve bronz tonlarına çekildi; bronz `#7d6132` vurgu rengi eklendi. Bölüm başlıklarına otomatik Roma rakamı sayacı eklendi (I, II, III…), özellik numaraları Roma rakamına çevrildi, zaman çizelgesine Roma yılları (MMXXII, MMXXIII, MMXXV) yazıldı. Fotoğraf ve eğitmen çerçevelerine kemer formu verildi, video/harita çerçeveleri de kemerli yapıldı. Defne dalı motifi (`assets/images/laurel.svg`) hero mottosunda ("Mens sana in corpore sano") ve footer markasında kullanılır.
- Zarifleştirme: Renkler daha sıcak ve soluk bir palete çekildi (tuğla kırmızısı yerine kül kırmızısı `#9c4a34`, koyu antrasit yerine sıcak kömür rengi, daha açık beton ve kâğıt tonları). Bölüm boşlukları artırıldı, kart köşeleri yumuşatıldı (8–10px), buton ve menü yazıları inceltilip harf aralığı açıldı, fotoğraflara hafif soluk editorial ton uygulandı. Tüm metin renklerinin kontrastı 4,5:1 üzerindedir.
- "Şablon hissi" temizliği: Sahte üye yorumları bölümü kaldırıldı (yerine "İlk Üç Ayda Ne Olur?" süreci geldi), sayaç kutuları satır içi sayılara çevrildi, bölüm üst yazıları (`kicker`) hero konumu dışında silindi, kart ikon kutuları ve üst kırmızı çizgi kalıbı kaldırıldı, fiyat listesindeki tik ikonları tireye çevrildi, "En Çok Tercih Edilen" rozeti ve fotoğraf etiketleri kaldırıldı, özellik/tesis ızgaraları asimetrik yapıldı, beton renk bantları kaldırıldı. Eğitmen fotoğrafları ortadaki kartta hafif kaydırıldı.
