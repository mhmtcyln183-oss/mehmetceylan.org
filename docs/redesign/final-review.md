# V2 yerel son inceleme

V2, `redesign/v2` dalında ve [yerel önizlemede](http://127.0.0.1:4382/) incelemeye hazır. Önizleme, Quarto’nun `_site` çıktısını yalnızca `127.0.0.1` adresinde sunuyor. Beş rota HTTP 200 döndürdü. Claude izin isteminde kaldığında uygulamayı Codex devraldı. Claude’un bağımsız incelemesi ve üç tasarım önerisi daha sonra geldi. Ortak bulgular senteze, portre boyutu bulgusu uygulamaya alındı. [Codex V1 denetimi](codex-audit.md) · [Claude V1 denetimi](claude-audit.md) · [Tasarım yönü](direction.md) · [Uygulama kaydı](implementation.md)

Ek Claude V2 incelemesi izin isteminde kaldı. Codex son doğrulamayı tamamladı ve yerel teslimi kapattı.

Önizleme durmuşsa oluşturulmuş V2 çıktısını PowerShell’de tek komutla açın.

```powershell
& 'C:\Users\Mehmet Ceylan\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe' -m http.server 4382 --bind 127.0.0.1 --directory 'C:\Users\Mehmet Ceylan\AI-Workspace\mehmetceylan.org\_site'
```

## Önce ve sonra

| V1 | V2 |
| --- | --- |
| TR, ES ve ZH ana sayfalarında portre ve tanıtımın ardından dört kapalı bölüm | Dört dilde tam araştırma, yayın, kaynak ve özgeçmiş akışı |
| Masaüstünde küçük bölüm adları. Mobil ilk ekranda altı eşdeğer profil bağlantısı | Okunur bölüm başlıkları, portre ve araştırma bağlantılarıyla açılış. Profiller iletişim bölümünde |
| Tek yüzeyde birbirine benzeyen araştırma sütunları ve yayın kayıtları | Araştırmada toprak tonu zemin ve satır düzeni. Koyu yayın alanında öne çıkan makale, ikinci kayıtta sade künye |
| Yayında atıf ve ölçek erişimi iki ray arasında bölünmüş | DOI, atıf, materyaller ve Ek 1 aynı eylem alanında. Bilimsel özet ve sınırlılıklar okuma alanında |
| 320 px’de her rotada 12 px yatay taşma. Atlama bağlantısından sonra odak ana bölüme geçmiyor | 320, 390, 720 ve 1440 px’de yatay taşma yok. İlk Tab ve Enter ana içeriği odaklıyor |
| Ana sayfa 1,18 MB JPEG portre yüklüyor | Aynı portre ana sayfalarda 28,5 kB WebP olarak sunuluyor |

[Masaüstü karşılaştırması](../../.redesign-review/comparison-1440.png) · [Mobil karşılaştırma](../../.redesign-review/comparison-390.png)

| V2 tam sayfa görüntüsü | 1440 px | 390 px |
| --- | --- | --- |
| İngilizce | [Masaüstü](../../.redesign-review/after/en-1440.png) | [Mobil](../../.redesign-review/after/en-390.png) |
| Türkçe | [Masaüstü](../../.redesign-review/after/tr-1440.png) | [Mobil](../../.redesign-review/after/tr-390.png) |
| İspanyolca | [Masaüstü](../../.redesign-review/after/es-1440.png) | [Mobil](../../.redesign-review/after/es-390.png) |
| Basitleştirilmiş Çince | [Masaüstü](../../.redesign-review/after/zh-1440.png) | [Mobil](../../.redesign-review/after/zh-390.png) |
| AEQ-PE-ES yayını | [Masaüstü](../../.redesign-review/after/publication-1440.png) | [Mobil](../../.redesign-review/after/publication-390.png) |

## Son testler

- Quarto 1.10.18 temiz `_site` çıktısı ve genişletilmiş `check-site.ps1` geçti. Kontrol beş rotanın başlığını, açıklamasını, canonical ve Open Graph adreslerini, sosyal görselleri, JSON-LD, hreflang, robots ve sitemap kapsamını, yerel dosyaları ve bağlantı hedeflerini doğruladı. Quarto sitemap’inde mevcut `index.html` eşdeğerleri korunuyor. Yerel skill ve inceleme klasörleri derleme çıktısının dışında.
- Chrome ve Playwright ile 320, 390 ve 1440 px’de 15 rota/ekran birleşiminde HTTP, yerel kaynaklar, yatay taşma, yinelenen kimlikler, çapa hedefleri ve axe-core WCAG 2.1 A/AA kuralları geçti. Otomatik tarama sıfır ihlal bildirdi. Klavye ve yeniden akış testi 720 px’de de geçti. Beş rota %200 kök yazı boyutunda yatay taşmadı. [Tarayıcı ölçümleri](../../.redesign-review/after/browser.json)
- Temel renk eşleşmeleri ölçüldü. Koyu metin ve açık zemin 13,82:1, kiremit başlık ve araştırma zemini 6,25:1, açık metin ve koyu yayın zemini 12,60:1. Ölçülen odak halkası eşleşmeleri 5,24:1 ile 8,92:1 arasında. Impeccable’ın statik dolgu uyarıları, tam genişlikli alanların ve ayırıcı çizgilerin gerçek Chrome görüntülerindeki iç boşluklarıyla karşılaştırıldı.
- Dört dilin bölüm menüsü ve yayın dil dönüşleri, APA panoya kopyalama, pano erişimi olmadığında metni seçme, BibTeX ve RIS’in klavyeyle açılması çalıştı. V1’deki DOI, OSF, makale ekleri, akademik profiller ve e-posta adreslerinin yerel bağlantı envanteri korundu.

## Yayın öncesi ve geri dönüş

- Yayın özetinin yazar onayı, üç dilin akademik redaksiyonu, kurum/unvan ve ziyaret döneminin güncelliği ile dış bağlantıların yayından önceki yanıtı açık kontrollerdir. Akademik güncellemeler [uygulama kaydında](implementation.md#yayın-öncesi-doğrulama-listesi) ayrı ele alındı.
- V1 referansı `173c476`. İnceleme kopyası ve karşılaştırma görüntüleri `.redesign-review` altında. V2 tek yerel commit olarak saklanır. Bu terminalde Git kimliği tanımlı olmadığından yerel commit için geçici `Codex <codex@localhost>` kimliği kullanıldı. `main`, `origin/main` ve `origin/gh-pages` referanslarının V1 değerleri korundu.

V2 hâlâ `redesign/v2` dalının son commit’iyse, aşağıdaki komut bir geri alma commit’i oluşturur. Dalda daha sonra yapılan işler varsa `HEAD` yerine V2 commit’inin kimliğini verin. Sonrasında Quarto ile yeniden oluşturun.

```powershell
& 'C:\Users\Mehmet Ceylan\.cache\codex-runtimes\codex-primary-runtime\dependencies\native\git\cmd\git.exe' -C 'C:\Users\Mehmet Ceylan\AI-Workspace\mehmetceylan.org' -c user.name=Codex -c user.email=codex@localhost revert HEAD
```
