# Mehmet Ceylan akademik web sitesi

Bu depo Mehmet Ceylan’ın akademik sitesinin Quarto kaynak projesidir. Ana sayfa İngilizce, Türkçe, İspanyolca ve basitleştirilmiş Çince sunulur. AEQ-PE-ES yayın özeti İngilizcedir. Site GitHub Pages üzerinden `mehmetceylan.org` alan adında yayımlanmak üzere yapılandırılmıştır.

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

Quarto renderından sonra PowerShell’de `.\scripts\check-site.ps1` komutunu çalıştırın. Betik beş rotayı, yerel bağlantıları, dil ve canonical etiketlerini, üretim indeksleme ayarlarını ve yayın içeriğini kontrol eder.

AEQ-PE-ES ve Türkçe AEQ-PE ölçekleri CC BY 4.0 lisanslı resmî makalelerin Ek 1 bölümlerine bağlıdır. AEQ-PE-ES verisi, kod kitabı ve analiz çıktıları OSF bağlantısında yer alır.

