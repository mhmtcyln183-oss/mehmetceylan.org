# V2 yerel son inceleme

V2 düzeltmeleri 12 Aralık 2026’da `redesign/v2` dalında, `5b10bbb` üzerine uygulandı. [Yerel önizleme](http://127.0.0.1:4382/) Quarto’nun `_site` çıktısını yalnızca `127.0.0.1:4382` üzerinden sunuyor. Beş rota HTTP 200 döndürdü ve yanıt içerikleri diskteki HTML dosyalarıyla eşleşti. [Tasarım yönü](direction.md) · [İlk uygulama](implementation.md) · [Claude V2 incelemesi](claude-v2-review.md) · [Claude yeniden kontrolü](claude-v2-recheck.md)

## Uygulanan düzeltmeler

- Türkçe, İspanyolca ve Çince sayfalarda 13 bağlantı metni onarıldı. `check-site.ps1` HTML gövdesindeki metni denetliyor. U+FFFD, sözcük içi ve sözcük başındaki bozuk soru işaretleri ile tekrar eden soru işaretlerini yakalıyor. Soru cümleleri ve URL sorguları için geçiş, 13 eski metnin her biri için hata doğrulandı.
- Marka bağlantısı görünen adını kullanıyor. Dil bağlantılarının erişilebilir adları görünen kodla başlıyor. Menü sırası ekran ve klavye için aynı. Küçük ekranlarda marka bağlantısı ana sayfaya dönüşü sağlıyor ve bölüm menüsü tek satıra sığıyor.
- Kaynak durumları ayrı, koyu satırlarda. VSOS-PE’nin geliştirme aşamasında ve kullanıma kapalı olduğu görünür. AEQ-PE-ES’in Türkçe sürümü ve İspanyolca sayfada “ES”in *Elementary School* açılımı belirtiliyor. Yayın sayfasındaki erişim alanı anket dilini ve Ek 1’de İngilizce çevirilerin de bulunduğunu bildiriyor. [Makalenin yöntem bölümü](https://dergipark.org.tr/en/download/article-file/5005173#page=5) · [Ek 1](https://dergipark.org.tr/en/download/article-file/5005173#page=15)
- Dört dilde seçilmiş yayınlar başlığı ve ORCID yayın listesi bağlantısı eklendi. Açılış, V1’deki dört duyguya ve öğretimde çeşitliliğe yeniden yer veriyor. Portre çerçevesi kaldırıldı, iki makale başlığı ölçeği dengelendi ve İspanyolca biyografideki cinsiyet varsayımı giderildi.

## Önce ve sonra

Karşılaştırmalar V1 (`173c476`) ile düzeltilmiş V2’nin ilk ekranlarını gösterir. V2’nin tam sayfa görüntüleri aşağıdadır. [Masaüstü karşılaştırması](../../.redesign-review/comparison-1440.png) · [Mobil karşılaştırma](../../.redesign-review/comparison-390.png) · [Dört dilin mobil açılışı](../../.redesign-review/after/locale-mobile.png)

| Sayfa | 1440 px | 390 px | 320 px |
| --- | --- | --- | --- |
| İngilizce | [Görüntü](../../.redesign-review/after/en-1440.png) | [Görüntü](../../.redesign-review/after/en-390.png) | [Görüntü](../../.redesign-review/after/en-320.png) |
| Türkçe | [Görüntü](../../.redesign-review/after/tr-1440.png) | [Görüntü](../../.redesign-review/after/tr-390.png) | [Görüntü](../../.redesign-review/after/tr-320.png) |
| İspanyolca | [Görüntü](../../.redesign-review/after/es-1440.png) | [Görüntü](../../.redesign-review/after/es-390.png) | [Görüntü](../../.redesign-review/after/es-320.png) |
| Basitleştirilmiş Çince | [Görüntü](../../.redesign-review/after/zh-1440.png) | [Görüntü](../../.redesign-review/after/zh-390.png) | [Görüntü](../../.redesign-review/after/zh-320.png) |
| AEQ-PE-ES yayını | [Görüntü](../../.redesign-review/after/publication-1440.png) | [Görüntü](../../.redesign-review/after/publication-390.png) | [Görüntü](../../.redesign-review/after/publication-320.png) |

## Son testler

- Quarto 1.10.18 render ve `check-site.ps1` geçti. Mevcut yerel dosya, çapa, meta veri, dil ağı, sitemap, DOI, ek, lisans ve yayın sırası kontrolleri çalıştı. Yerel inceleme dosyaları Git ve site çıktısı dışında tutuldu.
- Chrome ve Playwright ile 320, 390 ve 1440 px’de 15 rota/ekran birleşiminde yatay taşma, eksik yerel kaynak, sayfa hatası, bozuk çapa ve yinelenen kimlik görülmedi. axe-core 4.10.3 WCAG 2.1 A/AA taramasında 15 birleşimde sıfır ihlal kaydedildi. [Tarayıcı ölçümleri](../../.redesign-review/after/browser.json)
- Klavyeyle görünür odak, menü sırası, atlama bağlantısı ve ana içeriğe odak geçişi denetlendi. Atlama bağlantısı 720 px’de de çalıştı. Beş rota %200 kök yazı boyutunda yatay taşmadı. Bölüm menüleri, yayın dil bağlantıları, APA kopyalama ve pano erişimi olmadığında metin seçme, BibTeX ve RIS açma işlemleri geçti.
- Metin kontrastı açık ana zeminde 13,82:1, araştırma başlıklarında 6,25:1, koyu yayın bölümünde 12,60:1, kaynak durum satırında 14,48:1 ve kaynak kanıt satırında 7,15:1. Odak halkası için kontrol edilen yüzeyler 5,18:1 ile 8,92:1 arasında. Gerçek ekran okuyucuyla ayrıca test yapılmadı.
- Yayınevindeki iki makale ve iki Ek 1 PDF’i doğrulandı. ORCID kimliği yayınevi kaydıyla, Google Scholar ve ResearchGate profilleri görünür adla eşleşti. OSF, Web of Science ve LinkedIn hedefleri ile 2026 DOI yönlendirmesinin canlı yanıtı kullanılan dış taramada kesinleştirilemedi. [2026 makalesi](https://dergipark.org.tr/en/pub/ijate/article/1730488) · [2024 makalesi](https://dergipark.org.tr/en/pub/jssr/article/1416025)

## Bağımsız inceleme ve yayın öncesi

Claude ilk güncel render üzerinde P0’ın kapandığını doğruladı ve sözcük başındaki soru işareti boşluğunu buldu. Bu boşluk kapatıldı. Son turda 320 px İspanyolca menü, duygu terimleri, geçerlik ifadesinin diller arası tutarlılığı ve `(AEQ-PE)` satır bölünmesi de ele alındı. Claude’un raporunda eksik görünen axe sonuçları son render üzerinde alındı. [Bağımsız rapor](claude-v2-recheck.md)

- İngilizce bilimsel özet için yazar onayı ve TR, ES ve ZH metinleri için akademik dil redaksiyonu bekliyor. “In brief” kutusunu kısaltma, özgün AEQ-ES’e atıf ekleme, kültürler arası kapsamı ve görsel yanıt seçeneklerini özet metninde açıklama önerileri editoryal değerlendirmede.
- Kurumsal unvanlar ile ziyaret döneminin güncelliği ve dış hedeflerin canlı yanıtı yayın günü doğrulanmalı. Olası yayın eklemeleri yazar onayı ve yayınevi doğrulaması gerektiriyor. [Uygulama kaydındaki doğrulamalar](implementation.md#yayın-öncesi-doğrulama-listesi)

## Yerel çalıştırma

```powershell
& 'C:\Program Files\RStudio\resources\app\bin\quarto\bin\quarto.exe' render
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/check-site.ps1
& 'C:\Users\Mehmet Ceylan\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' -m http.server 4382 --bind 127.0.0.1 --directory _site
```

Chrome yolu `C:\Program Files\Google\Chrome\Application\chrome.exe`. Node, Playwright, Python ve Git, `C:\Users\Mehmet Ceylan\.cache\codex-runtimes\codex-primary-runtime\dependencies` altında. Bu oturumda Quarto önbelleği komut süresince yerel inceleme klasörüne yönlendirildi. Git kimliği tanımlı olmadığından yerel commit için `Codex <codex@localhost>` kullanıldı.

## V1 geri dönüş kaydı

- Kaynak dalı `main`: `173c476b9546020e3fe38e0fc983a21048248b0c`.
- Canlı GitHub Pages dalı `gh-pages`: `10b88ef9bef4983356812d4d3a3e6a6f631a62c1`. [Başarılı V1 dağıtımı](https://api.github.com/repos/mhmtcyln183-oss/mehmetceylan.org/deployments/6946721430/statuses).
