# Yayın bölümü güncellemesi · 13 Aralık 2026

Canlı siteye yayın yapılmadı. Git bu oturumun PATH'inde bulunmadığından commit de yapılmadı.

## Kapsam güncellemesi: yalnız yayımlanmış çalışmalar

Aşağıdaki sonraki bölümlerde bununla çelişen ifadeler (yüksek lisans tezi, araştırma metinlerinin değişmediği, 17 kayıt) ilk tura aittir.

- Yüksek lisans tezi dört dilin “Tüm yayınlar” sayfasından çıkarıldı. Sayfada 15 makale ve 1 kitap bölümü var.
- Ana sayfadaki araştırma metinlerinden temel psikolojik ihtiyaç sorusu ve “gözlem araçları geliştiriyorum” ifadesi çıkarıldı. Çeşitlilik paragrafı 2025 *Education and Science* makalesiyle sınırlandı ve PVSPES'e bağlandı.
- VSOS-PE: “Coming soon” (Yakında / Próximamente / 即将推出), geliştirme aşamasında ve henüz kullanıma açık değil. Yöntem, kodlama ve pilot ayrıntısı verilmedi.
- Tasarım değişmedi. `quarto render` ve `check-site.ps1` başarılı. Canlıya yayınlanmadı.

## Yayın öncesi son kontrol

Yüksek lisans tezi şimdilik eklenmeyecek (yazar kararı). Unvan, bölüm, ziyaret dönemi, TÜBİTAK desteği, e-posta ve profil bağlantıları dört dilde tutarlı. Unvan, bölüm ve ziyaret dönemi ORCID kaydıyla eşleşiyor.

Açık hususlar:

1. `mceylan@uwyo.edu` adresinin yazımı ve kişisel Gmail adresinin sitede kalması yazar teyidi bekliyor.
2. ResearchGate ve LinkedIn otomatik isteği engelledi; Web of Science yalnız HTTP 200 verdi. Üçü tarayıcıda elle açılmalı.
3. TÜBİTAK 2214-A desteği ve danışman bilgisi proje hafızasıyla uyumlu; resmî belgeyle karşılaştırılmadı.
4. Ziyaret Nisan 2027'de bitince dört dildeki metinler ve JSON-LD `affiliation` güncellenmeli.
5. PVSPES makalesindeki lise örneklemi (457 / 257 + 180) ve öz–Tablo 2 tutarsızlıkları.
6. UHBAB 2022 tam metin erişimi doğrulanamadı.
7. Türkçe AEQ-PE için makale CC BY 4.0, dergi politikası CC BY-NC 4.0 diyor.
8. Yeni yayın açıklamaları ile ES/ZH metinleri yazar onayı bekliyor.
9. Commit yapılmadı (Git PATH'te değil); canlı yayın adımı ayrıca yapılacak.

## Yapılanlar

- **Ana sayfa (EN, TR, ES, ZH):** Seçilmiş yayınlar beş çalışmaya çıktı: IJATE 2026, *Learning and Motivation* 2026, *Education and Science* 2025, IJPAH 2025, JSSR 2024. “Tüm yayınlar” bağlantısı eklendi.
- **Tüm yayınlar:** `/publications/`, `/tr/publications/`, `/es/publications/`, `/zh/publications/`. 15 makale (2022–2026), ayrı başlıklarda 2024 kitap bölümü ve 2023 yüksek lisans tezi.
- **Kaynaklar:** PVSPES eklendi (dört dil).
- **Teknik:** `scripts/build-publications.cjs` (dört sayfanın tek kaynağı), `_quarto.yml`, `assets/site.css` (yalnız yeni sınıflar), `scripts/check-site.ps1` (9 sayfa), `README.md`.
- Tasarım, portre ve araştırma/hakkımda metinleri değişmedi. PDF yüklenmedi; yayımlanmamış çalışma ve `42gh5` bağlantısı eklenmedi. Eksik künyeli 2023 bölümü eklenmedi.

## Doğrulama

- DOI'li makaleler Crossref ve/veya yayıncı kayıtlarıyla; IJOSS Zenodo ve makale PDF'iyle; DOI'siz iki INTJCES makalesi DergiPark kayıtlarıyla karşılaştırıldı.
- Kitap bölümünün başlığı, yazar sırası ve 123–142 sayfaları yayıncının DOI sayfasında doğrulandı. Bölüm DOI'si hatalı biçimde kayıtlı olduğundan yalnız kitap DOI'si verildi.
- PVSPES, *Education and Science* makalesinin metninden kontrol edildi: ortaokul n = 561, lise n = 457; cinsiyete göre değişmezlik katı düzeye kadar, okul kademesine göre kısmi skaler. Ölçek maddeleri Ek 1'de (s. 159).
- `quarto render` ve `check-site.ps1` başarılı. Sekiz sayfa 1280 ve 320 px genişlikte yatay taşma göstermedi.

## Kontrol etmeniz gerekenler

1. **Yüksek lisans tezi:** [İkincil katalog kaydı](https://thesis.rawdatalibrary.net/en/thesis/denetim-odagnn-beden-egitiminde-olusan-basar-duygularna-etkisi-basar) künye, kurum, yıl ve danışmanı destekliyor. YÖK kaydı ve tam metin doğrulanmadı.
2. **PVSPES makalesi:** (a) Lise örneklemi 457 yazılmış, 257 kız + 180 erkek = 437 ediyor. (b) Öz, okul kademesine göre değişmezliği sağlanmış gibi sunuyor; Tablo 2 kısmi skaler değişmezlik gösteriyor ve katı değişmezlik sağlanmıyor. Site Tablo 2'yi esas alıyor.
3. **UHBAB 2022:** Dergi sitesine ulaşılamadı; “Tam metin erişimi doğrulanamadı” yazıldı.
4. **Lisans notu:** Türkçe AEQ-PE makalesinin [PDF’si (s. 147)](https://dergipark.org.tr/en/download/article-file/3644916#page=16) CC BY 4.0, [JSSR politikası](https://dergipark.org.tr/tr/pub/jssr/page/13128) CC BY-NC 4.0 belirtiyor. README ve envanter her iki beyanı gösteriyor. Yeniden kullanım koşulları için yayıncı teyidi gerekiyor.
5. **Deviant Behavior:** Yıl, sayı yılı olan 2026 alındı (çevrim içi 2025). Kabul edilmiş nüsha paylaşımı için yayıncı koşulu doğrulanmadı.
6. Ana sayfadaki yeni üç yayın açıklaması ve ES/ZH metinleri yazar onayı bekliyor.

## Bağımsız denetim

- 15 künye yayıncı ve kayıt ajansı verileriyle karşılaştırıldı. 13 DOI kaydı eşleşti. İki INTJCES makalesi DOI’siz ve DergiPark PDF’leri erişilebilir. IJDSHS dergi adı yayımlanmış PDF’deki biçime getirildi.
- UHBAB DOI’si Crossref’te kayıtlı, ancak yayıncı hedefi açılmadı. IJPAH için ScholarWorks künyesi ve indirme bağlantısı görüldü; PDF bu oturumda 403 döndürdü. Learning and Motivation ve Deviant Behavior açık erişim dizinlerinde kapalı görünüyor. Kabul edilmiş nüshanın paylaşım koşulları ayrıca doğrulanmadı.
- [PVSPES makalesinin Tablo 2’si](https://educationandscience.ted.org.tr/article/download/2575/3359#page=6) cinsiyete göre katı, okul kademesine göre kısmi skaler değişmezliği destekliyor. Lise için bildirilen 457 ile yöntem bölümündeki 257 + 180 uyuşmuyor. Dört dilde örneklem sayıları makalenin beyanı olarak verildi. Envanterdeki PDF adresi, [Ek 1’in bulunduğu çalışan PDF](https://educationandscience.ted.org.tr/article/download/2575/3359#page=19) ile değiştirildi.
- Yerel Quarto çıktısında dokuz sayfa denetimden geçti. Chromium’da 320, 390 ve 1280 pikselde dört dilin ana sayfaları ve yayın listeleri, dil geçişleri, bölüm bağlantıları, klavyeyle ana içeriğe geçiş ve makale özeti bağlantısı çalıştı. Yatay taşma görülmedi.
