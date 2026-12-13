# V2 bağımsız eleştirisi (Claude)

Tarih: 12 Aralık 2026
İncelenen sürüm: Codex'in `5b10bbb` olarak bildirdiği yerel commit. Commit kimliğini `git` ile doğrulamadım; çalışma klasöründeki kaynakları ve `_site` çıktısını okudum.

## Karar

**Bu hâliyle yayına hazır değil.** TR, ES ve ZH sayfalarında 13 bağlantı metni bozuk. Düzeltmesi kısa, ama üç dilin de ziyaretçisine görünüyor. Bunun dışında V2, V1'e göre belirgin bir ilerleme: dört dil tam, hiyerarşi okunuyor, portre 1,18 MB yerine 28 KB.

| Öncelik | Sayı | Anlamı |
| --- | --- | --- |
| P0 | 1 | Yayını engeller |
| P1 | 4 | Yayından önce düzeltilmeli |
| P2 | 6 | Bu turda ya da sonrakinde |
| P3 | 3 | İsteğe bağlı |

## P0: yayını engelleyen

### 1. Türkçe, İspanyolca ve Çince bağlantı metinleri `?` karakterine dönüşmüş

Karakterler kaynak dosyada kayıp; tarayıcı veya font sorunu değil. Aynı metinler `_site` içinde ve `tr-390`, `es-390`, `zh-1440` görüntülerinde de bozuk.

| Dosya ve satır | Şu anki metin | Önerilen metin |
| --- | --- | --- |
| `tr/index.qmd:61` | `AEQ-PE-ES ?al??mas?` | AEQ-PE-ES çalışması |
| `tr/index.qmd:68` | `VSOS-PE g?zlem arac?` | VSOS-PE gözlem aracı |
| `tr/index.qmd:75` | `AEQ-PE-ES ?l?e?i` | AEQ-PE-ES ölçeği |
| `tr/index.qmd:93` | `At?f bilgisi` | Atıf bilgisi (İngilizce) |
| `tr/index.qmd:116` | `Makale ?zeti (?ngilizce)` | Makale özeti (İngilizce) |
| `es/index.qmd:68` | `Herramienta de observaci?n VSOS-PE` | Herramienta de observación VSOS-PE |
| `es/index.qmd:93` | `C?mo citar` | Cómo citar (en inglés) |
| `es/index.qmd:116` | `Resumen del art?culo (en ingl?s)` | Resumen del artículo (en inglés) |
| `zh/index.qmd:61` | `AEQ-PE-ES ??` | AEQ-PE-ES 研究 |
| `zh/index.qmd:68` | `VSOS-PE ????` | VSOS-PE 观察工具 |
| `zh/index.qmd:75` | `AEQ-PE-ES ??` | AEQ-PE-ES 问卷 |
| `zh/index.qmd:93` | `????` | 引用格式（英文） |
| `zh/index.qmd:116` | `??????????` | 论文通俗摘要（英文） |

- **Etki:** Çince sayfada iki bağlantının metni yalnızca soru işaretlerinden oluşuyor; ekran okuyucu kullanıcısı nereye gittiğini öğrenemez (WCAG 2.4.4).
- **Olası neden (çıkarım):** Yalnızca sonradan eklenen bağlantılar bozuk, çevredeki metin sağlam. Bu, eklemenin UTF-8 olmayan bir kabuk adımından geçtiğini düşündürüyor. Düzeltmeyi UTF-8 yazan bir düzenleyiciyle yapın.
- **Neden yakalanmadı:** axe ve `check-site.ps1` metnin anlamlı olup olmadığına bakmıyor; `browser.json` bu sayfalarda sıfır ihlal gösteriyor.
- **Kalıcı önlem:** `check-site.ps1` içine, görünür metinde `\p{L}\?\p{L}|\?{2,}` arayan bir kontrol ekleyin. Bu desen 13 örneğin tamamını yakalar. `href` değerleri (`?user=`) kapsam dışında kalmalı.

## P1: yayından önce düzeltilmeli

### 2. Marka bağlantısının erişilebilir adı görünen metni içermiyor

Dört ana sayfada `<a class="brand" aria-label="Home">Mehmet Ceylan</a>` (TR “Ana sayfa”, ES “Inicio”, ZH “首页”). Sesle kontrol kullanan biri “Mehmet Ceylan'a tıkla” dediğinde bağlantı bulunmaz (WCAG 2.5.3, A düzeyi). `aria-label` kaldırılmalı; yayın sayfasındaki marka bağlantısı zaten doğru.

Aynı sorun dil menüsündeki “TR” için de geçerli: erişilebilir adı “Türkçe”, yayın sayfasında “Türkçe yayınlar”. “TR, Türkçe” gibi görünen metinle başlayan bir ad yeterli.

### 3. Ölçeklerin geçerlik durumu V1'den daha az görünür

V1'de “Validated, published 2026” ve “In development” işaretli, taranabilir durumlardı. V2'de üçü de aynı gri ve küçük `resource-evidence` paragrafı. VSOS-PE'nin kullanılamadığı ancak cümle okununca anlaşılıyor; üstelik Araştırma bölümünden doğrudan bu kayda bağlantı veriliyor. `direction.md` “ölçeğin durumu ile erişim yolunun yan yana görünmesi” kararını koruduğunu söylüyor, sonuç bunu zayıf karşılıyor.

Öneri: Durumu ayrı ve koyu bir satır yapın (“Geliştirme aşamasında, kullanıma açık değil”), ayrıntıyı altında gri bırakın. Rozet gerekmez.

### 4. “AEQ-PE-ES” İspanyolca sürüm sanılabilir ve ölçeğin dili yazmıyor

“ES” burada Elementary School demek, ama `/es/` sayfasında “Cuestionario AEQ-PE-ES” doğal olarak “español” okunur. AEQ-PE kaydı kanıtın Türkçe sürüme ait olduğunu belirtiyor; AEQ-PE-ES kaydı hangi dilde uygulandığını söylemiyor. Bu, çevrilmiş sayfaların yeni bir geçerlik çalışması izlenimi vermemesi kararına dokunuyor.

Öneri: Dört dilde de uygulama dilini ekleyin. İspanyolca sayfaya ayrıca “ES” kısaltmasının açılımını yazın. Uygulama dili makaleden doğrulanmalı; bu incelemede makaleyi açmadım.

### 5. “Publications” başlığı tam liste izlenimi veriyor

V1'deki “Featured research” başlığı “Publications” oldu, altında iki makale var. Yayın sayfasındaki bağlantı ise “All selected publications” diyor; “all” ile “selected” birbiriyle çelişiyor. Ortak hafızada DOI'li iki yayın daha kayıtlı (bkz. `claude-audit.md`, güncelleme adayları).

Öneri: Başlığı “Selected publications / Seçilmiş yayınlar” yapın ve bölümün sonuna tam liste için ORCID veya Google Scholar bağlantısı koyun. Yeni yayınları eklemek yazarın onayına kalsın.

## P2: kaliteyi yükseltir

6. **Açılış cümlesi ayırt edici kısmını kaybetti.** V1'deki “enjoyment, pride, boredom, anxiety” ve “including the variety it offers” çıkarılmış. Kalan cümle birçok spor pedagojisi araştırmacısına uyar. Duygu adlarını geri getirmek hem kimliği hem de yazarın özgün metnini korur.
7. **TR ve ES mobil menüsünde tek öğe ikinci satıra düşüyor** (390 px: “Hakkımda”, “Sobre mí”). Üst bilgi yaklaşık 140 px oluyor, EN'de yaklaşık 95 px. Ad zaten ana sayfaya bağlı olduğundan mobilde “Ana sayfa” öğesini gizlemek en basit çözüm.
8. **Portre çerçevesi hizalama hatası gibi görünüyor.** Sol kenarda dolgu yok; üstte, sağda ve altta 1,35rem var, altta ayrıca koyu çizgi bulunuyor. Çerçeveyi kaldırın ya da kaydırmayı bilinçli okunacak kadar büyütün.
9. **Makale başlığı fazla baskın.** Ana sayfada yaklaşık 53 px ve dört satır altı çizili metin, sayfanın en ağır öğesi; Türkçe ve Çince okur için de İngilizce. Yayın sayfasındaki 75 px başlık, 1440×900 ekranda “In brief” bölümünü ilk ekranın altına itiyor. İkisini de yaklaşık üçte bir küçültün; yerel dildeki özet cümlesi öne çıksın.
10. **“In brief” hâlâ uzman diliyle bitiyor.** Son iki cümle aynı bilgiyle “What we found” bölümünde var. Kutuda ilk üç cümleyi bırakmak yeterli. Bilimsel içerik kaybolmaz, ama yazar onayı gerekir.
11. **Yeni çeviriler dil denetiminden geçmeli.** TR, ES ve ZH metinlerinin çoğu bu turda yazıldı; eski onay bunları kapsamıyor. Özellikle:
    - Unvanlar: “Misafir Araştırmacı”, “Investigador asistente”, “研究助理”.
    - ES'de “el Dr. Kelly L. Simonton” eril bir varsayım taşıyor; diğer üç dilde böyle bir bilgi yok. “con Kelly L. Simonton (Ph. D.)” gibi nötr bir biçim daha güvenli.

## P3: isteğe bağlı

12. Mobilde “(AEQ-PE)” tireden bölünüyor. Kısaltmalar için `nowrap` yeterli.
13. 1,18 MB'lık özgün JPEG ile `assets/social/*.html` şablonları yayın çıktısına kopyalanıyor. Sayfalar bunları yüklemiyor, yalnızca dağıtım boyutunu artırıyor.
14. Yayın sayfasının atlama bağlantısı “Skip to content”, ana sayfanınki “Skip to main content”. Birleştirilebilir.

## Tasarım yargısı

**İyi çalışanlar**
- Bölümler artık renk, ölçek ve boşlukla ayrılıyor. Koyu yayın kuşağı sayfaya gerçek bir odak veriyor.
- Araştırma konusu, ilgili çalışma veya araçla doğrudan bağlanıyor. V1'deki en önemli bilgi mimarisi eksiği kapanmış.
- Kart, rozet, gradyan ve stok görsel yok; talep edilen ölçülülük korunmuş.
- Yayın sayfasında dört eylem başlığın hemen altında; mobilde de ilk ekranda.
- V1'deki iç onay notları temizlenmiş.

**Çekincem**
- Renk bölümü gösteriyor, anlamı göstermiyor. Duygular bu sitenin en özgün malzemesi, ama görsel dilde yer almıyor. Newsreader, Plex ve renkli kuşaklar güvenilir ve temiz; Mehmet Ceylan'a özgü olan ise hâlâ büyük ölçüde portre. Bu bir zevk ve yön tercihi, yayını engellemez. 6. madde en düşük maliyetli iyileştirme olur.

## Kapsam ve sınırlar

- **Okunanlar:** beş `.qmd`, `site.css`, `_quarto.yml`, `check-site.ps1`, `direction.md`, `browser.json`.
- **Bakılan görüntüler:** `en-1440`, `zh-1440`, `publication-1440`, `tr-390`, `es-390`, `en-390-viewport`, `publication-390-viewport`.
- **Codex'in verisine dayanan, benim yeniden çalıştırmadıklarım:** 1440, 390 ve 320 px'de sıfır axe ihlali, taşma yok, atlama bağlantısı odağı çalışıyor.
- **Test etmediklerim:** tam klavye turu, gerçek ekran okuyucu, %200 yakınlaştırma, dış bağlantılar, kopyalama düğmesi.
- Bağımsızlık için `codex-audit.md`, `implementation.md` ve `final-review.md` okunmadı. Kaynak kodda değişiklik yapılmadı.

## Önerilen sıra

1. 13 metni düzeltin ve bozulma kontrolünü betiğe ekleyin.
2. 2–5. maddeleri uygulayın.
3. Yeniden render alın, dört dilin 390 ve 1440 px görüntülerini yenileyip **metinleri okuyarak** kontrol edin. Otomatik testler bu hatayı göstermedi.
