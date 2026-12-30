# Tasarım notları

## İncelenen siteler (2026-12-30)

Sekiz site gerçek tarayıcıda, masaüstü ve telefon genişliğinde açıldı. İlk ekranlarına gözle, bölüm başlıklarına ve
düğme metinlerine sayfa yapısından bakıldı. Çoğunda çerez penceresi ilk ekranın bir kısmını kapatıyordu; hareketler ve
açılan menüler ayrıca denenmedi.

| Site | Gözlem | Bize yansıması |
|---|---|---|
| Barry's | Kırmızı ışıklı salon markanın kendisi olmuş; tek ana düğme | Işık süs değil, sitenin kimliği |
| 1Rebel | Salon ışığı ve sesi ayrı bölüm olarak anlatılıyor; sıkışık kalın başlıklar | Atmosfer için ayrı bölüm |
| Third Space | Karanlık karede tavandaki çubuk ışıklar öne çıkıyor; sakin, az metin | Az metin, ışığa yer açmak |
| BXR London | Fiyat yerine "Enquire" ile iletişime yönlendiriyor | Bilgi yokken ana eylem: mesaj |
| Psycle | "How we train" altında branşlar kısa ve eşit sunuluyor | Üç branş tek bölümde, aynı kalıpta |
| Rumble | Dev, iddialı başlık; ana düğme telefonda da hep görünür | Dev "SANO"; üst barda sabit "Mesaj yaz" |
| Equinox | Telefonda üst barda düğme ve menü yan yana | Aynı mobil üst bar düzeni |
| SoulCycle | İlk kez gelene ayrı yol gösteriyor | Her branşta "İlk kez deneyeceksen" satırı |

Metin, görsel, logo ya da kod alınmadı.

## Seçilen yön: "Başını kaldır"

Salonun en kendine özgü şeyi tavanındaki çapraz neonlar. Site bu çubukların üzerine kuruldu:

- **Açılış:** çubuklar tek tek yanar, "SANO" yazısı onların rengini alır. Biri yazının önünden, diğerleri arkasından geçer.
- **Branşlar:** aynı yedi çubuk yer değiştirip haltere, ring köşesine ve pilates duruşuna dönüşür.
- **Salon:** fotoğraftaki neonlar çerçeveden taşıp sayfada devam eder. Böylece 640 px'lik fotoğraflar büyütülmeden geniş alan dolar.
- **İletişim:** logonun dünyasına geçilir; krem zemin ve karalamadan esinlenen özgün bir çizgi.

Kendi kendine oynayan tek sahne açılıştır (ardından çok hafif salınım). Diğer hareketler dokunuşa cevaptır.

## Renk

Gece `#0b0d22` (tavan fotoğrafındaki lacivert), turkuaz `#12dedc`, elektrik `#4651ff`, mor `#e02bd8` (fotoğraflardaki
ışıklar), krem `#f3f2ee` ve karalama `#e5432a` (logo).

## Yazı

Tek aile: **Mona Sans** (değişken, SIL OFL 1.1, projeye gömülü). Genişlik ekseni sayesinde "SANO" telefonda dar ve uzun,
masaüstünde yayvan durur; seçilen branşın adı genişler. İlk aday Anybody'ydi: "i" noktası kalın yazıda kaybolup "ı" ile
karıştığı için elendi.

## Teknik tercihler

- **CSS modülleri:** çubukların konum ve ışıma hesapları düz CSS ile daha okunur, ek bağımlılık gerektirmez.
- **Animasyon kütüphanesi yok:** CSS geçişleri yetiyor.
- **SEO etiketleri derlemede üretilir:** bot JavaScript çalıştırmasa da başlık, paylaşım kartı ve JSON-LD hazırdır.
