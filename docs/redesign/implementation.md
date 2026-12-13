# V2 uygulama kaydı

Codex, Claude’un yerel izin istemi nedeniyle uygulamayı devraldı. Claude’un ürün notunda tanımladığı ziyaretçi ihtiyaçları ve araştırma sınırları [yön belgesine](direction.md) işlendi. Uygulama `redesign/v2` dalındadır.

- Dört ana sayfada aynı bilgi mimarisi var. Araştırma soruları temaya göre sıralanıyor, iki yayın ayrı ağırlıkla sunuluyor, üç araç hedef grup ve kanıt kapsamıyla açıklanıyor. Kurum bilgileri, dönem, burs, portre, iletişim ve akademik profiller mevcut siteye dayanıyor.
- Yayın sayfasında DOI, atıf, açık materyaller ve yayımlanmış Ek 1 aynı erişim alanında. İngilizce özet, örneklem, bulgular ve sınırlılıklar korundu. APA kopyalama, pano erişilemezse metin seçme yoluna geçiyor. BibTeX ve RIS klavyeyle açılabiliyor. Yayının dil bağlantıları diğer dillerde ilgili yayın listesine ulaşıyor.
- Üç ayrı yüzey araştırma, yayınlar ve kaynaklara görsel ağırlık kazandırıyor. Aynı tipografi ve gezinme kuralları dört dile uygulanıyor. Özgün JPEG korunuyor. Dört ana sayfada kullanılan WebP türevi 1.184.891 baytlık portre isteğini 28.524 bayta indirdi. Sosyal paylaşım görselleri yerelde, yayımlanan portre ve künye kullanılarak yeniden oluşturuldu.
- Mevcut Quarto kaynakları proje köküne sabitlendi. `check-site.ps1` önceki içerik sırasını ve yerel bağlantı denetimini koruyor. Buna canonical, Open Graph, dil ağı, sitemap, DOI, lisans, kaynak ve klavye hedefi kontrolleri eklendi.

## Yayın öncesi doğrulama listesi

- V1’in AEQ-PE-ES İngilizce yayın sayfasında yazar onayı bekleniyor notu vardı. V1 üretim kontrol listesinde özet onayı tamamlanmış görünüyor. Bu tutarsızlık nedeniyle mevcut metin korundu ve onay durumu burada kayda alındı. Özetin son yayım onayı ve ölçme terimleri editoryal kontrolden geçirilmeli.
- Türkçe, İspanyolca ve Çince araştırma terimleri ve kurum adları mevcut İngilizce içerikten çevrildi. Alan uzmanı ve ana dil okuyucusu düzeyinde son okuma yapılmadı. Çeviriler ölçeklerin yeni dillerde geçerlilik kanıtı olduğu iddiasını taşımıyor.
- Kurumsal unvan, Ağustos 2026–Nisan 2027 ziyaret aralığı ve burs bilgisi mevcut sayfalardan taşındı. Yayın tarihinde kurum dizini ve ilgili dönem bilgisiyle yeniden karşılaştırılmalı.
- Yeni künye, makale durumu, araştırma sonucu, atıf sayısı veya ölçek geçerliği iddiası siteye eklenmedi. Claude’un ayrı [aday yayın listesi](claude-audit.md#güncelleme-adayları-siteye-eklenmedi) yayım öncesi yayınevi doğrulaması gerektiriyor. Özel hafıza bilgileri sayfalara taşınmadı.
