# Mehmet Ceylan akademik web sitesi

Bu depo Mehmet Ceylan’ın akademik sitesinin Quarto kaynak projesidir. Ana sayfa İngilizce, Türkçe, İspanyolca ve basitleştirilmiş Çince sunulur. AEQ-PE-ES yayın özeti İngilizcedir. “Tüm yayınlar” sayfası dört dildedir (`/publications/`, `/tr/publications/`, `/es/publications/`, `/zh/publications/`); bu dört sayfa elle değil, `scripts/build-publications.cjs` içindeki kayıt listesinden `node scripts/build-publications.cjs` ile üretilir. Site GitHub Pages üzerinden `mehmetceylan.org` alan adında yayımlanmak üzere yapılandırılmıştır.

## Yerel önizleme

Bilgisayarda Quarto kuruluysa proje klasöründe şu komut çalıştırılır:

```powershell
quarto preview
```

Yalnızca statik siteyi oluşturmak için:

```powershell
quarto render
```

Oluşturulan site `_site` klasörüne yazılır.

Erişilebilirlik denetimi için ayrı profil kullanılabilir:

```powershell
quarto preview --profile a11y
```

Bu profil axe-core sonuçlarını tarayıcı konsoluna JSON olarak yazar; varsayılan üretim renderına test kodu eklemez.

## Üretim ayarları

- Tüm sayfalarda `index, follow` meta etiketi etkindir.
- `robots.txt` taramaya izin verir ve üretim site haritasını bildirir.
- `CNAME` dosyası `mehmetceylan.org` alan adını GitHub Pages yayınına taşır.
- `_quarto-staging.yml`, gerektiğinde varsayılan GitHub Pages adresinde deneme yayını almak için korunur.

## Doğrulama ve içerik

Quarto renderından sonra PowerShell’de `.\scripts\check-site.ps1` komutunu çalıştırın. Betik dokuz rotayı, yerel bağlantıları, dil ve canonical etiketlerini, üretim indeksleme ayarlarını ve yayın içeriğini kontrol eder.

AEQ-PE-ES ve Türkçe AEQ-PE için resmî makalelerin Ek 1 bölümlerine bağlantı verilir. [IJATE, AEQ-PE-ES makalesi için CC BY 4.0 belirtir](https://dergipark.org.tr/en/pub/ijate/page/12089). Türkçe AEQ-PE makalesinin [PDF’sinde (s. 147)](https://dergipark.org.tr/en/download/article-file/3644916#page=16) CC BY 4.0, [JSSR dergi politikasında](https://dergipark.org.tr/tr/pub/jssr/page/13128) CC BY-NC 4.0 yazıyor. Türkçe AEQ-PE için yeniden kullanım koşulları yayıncıdan teyit edilmelidir. AEQ-PE-ES verisi, kod kitabı ve analiz çıktıları OSF bağlantısında yer alır.

