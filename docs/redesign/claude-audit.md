# V1 bağımsız denetimi (Claude)

Tarih: 12 Aralık 2026
Kapsam: V1 “Margin” kaynakları (5 sayfa, `assets/site.css`, `_includes`, `_quarto.yml`, `scripts/check-site.ps1`) ve yerel render.
Bağımsızlık: Bu rapor, Codex'in incelemesi, `direction.md` ve V2 kaynakları okunmadan yazıldı.

**Yöntem.** Kaynakların tamamı okundu. Görsel olarak üç görüntü incelendi: İngilizce ana sayfa (1440 px), Türkçe ana sayfa (390 px), yayın sayfası (1440 px). ES ve ZH bulguları kaynak koda dayanır. V1'de klavye, ekran okuyucu, axe ve dış bağlantı testi yapmadım.

## Genel yargı

V1 temiz, okunaklı ve dürüst bir taslak. Bilimsel içeriği, özellikle “What this study does not show” bölümü ve ölçeklerin geçerlik durumları, sitenin en güçlü yanı. Asıl sorun görsel zevkten önce tamamlanmamışlık: dört dilden üçünde site fiilen yok. İkinci sorun, her bölümün aynı sesle konuşması.

## Sorunlar

### P0: yayında görünmemesi gerekenler

1. **TR, ES ve ZH sayfaları yalnızca giriş bölümünden oluşuyor.** Menüdeki beş öğenin dördü `aria-disabled` span. Türkiye'deki bir öğretmen ana dilinde ne araştırma sorularına ne de Türkçe AEQ-PE ölçeğine ulaşabiliyor; oysa en çok ona yarayacak kaynak bu.
2. **İç onay notları ziyaretçiye görünüyor.** “Noktalı alt çizgili ifadeler uzman onayı bekliyor”, “Término pendiente de revisión experta”, “术语待专家审定” ve yayın sayfasında “Awaiting author approval”. `PRODUCTION-CHECKLIST.md` bu onayları tamamlanmış gösteriyor. Yazarın kendi unvanının altında “onay bekliyor” çizgisi güveni doğrudan zedeliyor.

### P1: tasarım ve bilgi mimarisi

3. **Hiyerarşi düz.** Bölüm başlıkları (`h2`) 13 px gri etiket, altlarındaki `h3` başlıkları 22 px serif. Görsel sıra semantik sıranın tersi. Sayfayı tarayan göz Research, Featured research ve Resources sınırlarını seçemiyor.
4. **Renk iş görmüyor.** Teal yalnızca bağlantı, düğme ve 7 px'lik durum karesinde. Araştırma konusu duygular olan bir sitede keyif, kaygı ve sıkılma hiçbir yerde birbirinden ayrışmıyor.
5. **Araştırma soruları ile kanıt kopuk.** Üç soru var, ama hangi yayının ya da aracın hangi soruya yanıt verdiği gösterilmiyor. Üç eşit sütun şablon izlenimi veriyor.
6. **Kimlik genel.** Sıcak kırık beyaz zemin, Newsreader ve ince çizgiler 2025–26'nın en yaygın “editoryal AI” görünümü. Ad kapatılırsa site herhangi bir akademisyene ait olabilir.
7. **Aynı ölçek iki kez, ilişkisiz anlatılıyor.** AEQ-PE-ES hem yayınlarda hem kaynaklarda geçiyor; kaynak satırından yayın özetine açık bir bağlantı yok, yalnızca `#cite` var.
8. **Yayın sayfasında en önemli bilgi en uzun paragrafta.** “In brief” 22 px serif yedi satır ve değişmezlik terimleriyle bitiyor. Öğretmen için ilk cümle yeterli; teknik sonuç zaten “What we found” bölümünde.

### P1: performans

9. **Portre 2712×4096 piksel, 1.184.891 bayt**, masaüstünde 168 px, mobilde 84 px genişlikte gösteriliyor. `srcset` yok. Sayfadaki en büyük dosya. 2x için 400–700 px genişlik yeterli.

### P2: erişilebilirlik ve dil

10. “Skip to content” bağlantısı TR, ES ve ZH sayfalarında İngilizce ve `lang` özniteliği yok. `aria-label="Research profiles"` de çevrilmemiş.
11. Mobilde menü iki satıra kırılıyor, pasif öğeler etkin olanlardan yalnızca gri tonuyla ayrılıyor. Üst bilgi ilk ekranın yaklaşık 140 px'ini alıyor.
12. Yayın sayfasında `aria-current="page"`, sayfanın kendisine değil ana sayfadaki `#featured` çapasına giden bağlantıda.
13. TÜBİTAK 2214-A desteği yalnızca İngilizce ana sayfada belirtiliyor.
14. Kopyalama hatasında “Copy failed” yalnızca düğme metninde yazıyor ve eski hâline dönmüyor; `status` bölgesi hatayı duyurmuyor.

### P2: altyapı

15. `_quarto.yml` içindeki `assets/**` deseni iç içe klasörlerle de eşleşiyor. Kökte `.redesign-review/baseline-site/assets` bulunduğunda bu kopya `_site` içine taşındı ve `check-site.ps1` 5 yerine 7 HTML bularak başarısız oldu. Doğru çözüm deseni köke sabitlemek (`/assets/**`) ya da inceleme klasörünü dışarı almaktır; sayfa sayısı kontrolünü gevşetmek değildir.
16. Üst ve alt bilgi beş dosyada elle kopyalanmış. Dil sayfalarının farklılaşmasının (10 ve 13. maddeler) kök nedeni bu.

## Korunması gerekenler

- Geçerlik durumunun indirme bağlantısından önce gelmesi; VSOS-PE için “not yet validated or available for use”.
- Sınırlılıkların bulgularla aynı ağırlıkta verilmesi.
- Ölçeklerin yeniden barındırılmadan makalenin Ek 1 bölümüne bağlanması.
- Yerel fontlar, düşük JavaScript, 44 px dokunma hedefleri, dil yolları.

## Tasarım yönleri

### Yön A: “Yanıt ölçeği” (önerim)

Fikir, araştırmanın kendi malzemesinden gelir: öğrencinin duygusunu işaretlediği yanıt formu.

- **Renk:** Dört duygunun sabit birer rengi olur (keyif, gurur, sıkılma, kaygı). Renk yalnızca o duygudan söz edildiğinde kullanılır ve yanında daima sözcük bulunur. Zemin soğuk beyaz, metin koyu mürekkep. Krem zemin bırakılır.
- **Tipografi:** Tek, karakterli bir sans ailesi; serif başlık yok. Türkçe ve İspanyolca karakterler tam, Çince için sistem fontu.
- **Yapı:** Açılışta araştırma cümlesi, duygu sözcükleri kendi renginde. Ardından her araştırma sorusu tam genişlikte bir bant; sorunun altında ona yanıt veren yayın ve araç yer alır.
- **Risk:** Duygu–renk eşlemesi bilimsel bir iddia gibi okunabilir. Eşleme nötr tutulmalı, kaygı için kırmızı, keyif için yeşil kullanılmamalı. Gülen yüz kullanılmamalı; özgün yanıt görselleri makaleye aittir.

### Yön B: “Saha çizgileri”

Spor salonu zeminindeki üst üste binen saha çizgileri; her renk bir etkinliğe aittir.

- **Renk:** Üç araştırma hattının her biri bir çizgi rengi alır; çizgi, sorudan yayına ve araca kadar kesintisiz sürer.
- **Yapı:** Çizgi gezinme görevi görür, süs değildir. Yayın sayfası ait olduğu hattın rengini taşır.
- **Risk:** Spor kulübü görünümüne kayabilir ve VSOS-PE uygulamasının “spor salonu” diline yaklaşır. Bu görev o tasarımın taşınmamasını istiyor.

### Yön C: Margin'i güçlendirmek

`h2` boyutunu büyütmek, bölümlere renk vermek, dilleri tamamlamak. En düşük riskli yol, fakat 6. maddeyi çözmez.

**Öneri:** A'nın renk mantığı ve B'nin “soru → yayın → araç” sürekliliği. Hangisi seçilirse seçilsin ilk iş dört dilin tamamlanması ve iç notların kaldırılmasıdır.

## Güncelleme adayları (siteye eklenmedi)

Ortak hafızada künyesi ve DOI'si kayıtlı, sitede bulunmayan iki yayın var. Bu çalışmada dergi sayfasından doğrulamadım; yazar onayı gerekir.

- Ceylan ve Karlı (2026), *Learning and Motivation, 95*, 102300, https://doi.org/10.1016/j.lmot.2026.102300
- Ceylan, Çini, Akay, Yılmaz ve Eather (2025), *Education and Science, 50*(223), 141–159, https://doi.org/10.15390/ES.2025.2575

İkincisi, sitedeki “çeşitlilik” sorusunun yayımlanmış tek karşılığı olacağından önceliklidir.
