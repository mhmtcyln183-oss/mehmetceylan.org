# Akademik site V2 yönü

## Karar

Okuma odaklı, akademik yayın eki düzeni. Açılışta Mehmet Ceylan’ın portresi ve beden eğitimi araştırmasının konusu. Açık zeminde metin solda, portre sağda. Kurum bilgileri ve araştırma ile yayın bağlantıları girişe eşlik eder. Mobilde portre küçülür, araştırma tanımı tam genişlikte okunur. Mavi mürekkep gezinmeyi, kırmızı toprak tonu araştırma konularını, koyu mavi yayın kuşağı makale ve erişim yollarını taşır. Renk, metin içindeki link ve görev ayrımlarına da karşılık gelir. Yayın sayfasının uzun okumaları sakin açık zeminde kalır.

Claude izin isteminde beklerken uygulama Codex’e geçti. İlk yön, Codex’in bağımsız denetimi ve [ürün notuyla](../../PRODUCT.md) belirlendi. Claude’un [bağımsız V1 denetimi](claude-audit.md) geldikten sonra iki inceleme karşılaştırıldı. Dört dilin tamamlanması, kamuya dönük onay yer tutucularının kaldırılması, araştırma konularının yayın ve araçlara bağlanması ve yayın erişiminin bir araya getirilmesi ortak önceliklerdi. Claude ayrıca portre dosyasının boyutunu ölçtü. Dört ana sayfada orijinal portreyi kullanan 28,5 kB WebP türevi kullanıldı.

Claude’un “Yanıt ölçeği” önerisinden araştırmanın içeriğine dayanan renk ayrımı, “Saha çizgileri” önerisinden soru ile kaynak arasındaki bağlantı alındı. Renkler belirli duygulara atanmadı. Bu eşleme, yayımlanan ölçeğin bir özelliği gibi okunabilirdi. Alan çizgileri yerine gerçek bölüm ve yayın sınırları renk taşıyor. “Margin’i güçlendirmek” yerel fontları ve okuma sakinliğini korumak için karşılaştırma noktası oldu. Tam bölümler ve ortak bilgi mimarisi, V1’in düzene ilişkin temel sorununu çözüyor.

UI/UX Pro Max’in editoryal portföy çalışması asimetrik düzen, kontrastlı kurumsal renk ve okunabilir tipografi önerdi. Kart/filtre düzeni iki kayıtlı makaleye uymuyor. Impeccable okuma modu ve yerel konsept çalışması akışı yönlendirdi. Konsept çalışması çevrimdışı yapıldı, katalog karşılaştırmaları mevcut değildi. Değerlendirilen diğer yerel yön alan araştırması kılavuzuydu. Araştırma başlıklarını iyi ayırsa da makale sayfasında yöntem belgesi izlenimi doğuruyordu.

## Yapı ve içerik

- Dört ana sayfa aynı sırayı izler. Araştırma, Yayınlar, Kaynaklar ve Hakkımda her dilde işlevsel başlıklardır. Beş mevcut rota ve `#research`, `#featured`, `#resources`, `#about`, `#cite`, `#data` bağlantıları korunur. Yayın metni İngilizce kalır. Diğer dil seçenekleri ilgili ana sayfanın yerelleştirilmiş yayın bölümüne gider.
- Araştırma üç başlıkta somutlaşır. Beden eğitimindeki duygular, öğretimde çeşitlilik ve ölçme. İlk kayıt makale özeti ve DOI, ikinci kayıt DOI üzerinden okunur. Kaynaklarda hedef grup, kanıtın kapsamı ve yayımlanmış Ek 1 yolu aynı yerde görünür. VSOS-PE, pilot/geliştirme durumunda kalır.
- Mevcut gerçek portre, birinci tekil anlatım, akademik roller, yayımlanmış eserler, yazarlar, DOI, ORCID, OSF, makale eki ve lisans korunur. Makale özetinin bilimsel nüansı ve sınırlılıkları korunur. Kurum ve proje hakkındaki yeni bilgiler doğrulanana kadar yerel inceleme kaydında kalır.
- Sistem, yeni yazılım veya bağımlılık gerektirmeyen Quarto HTML ve CSS’ten oluşur. Yerel Newsreader başlıkları ve IBM Plex Sans gövdesi mevcut Türkçe glifleri, font lisanslarını ve çevrimdışı çalışmayı korur. Çince’de uygun sistem fontları ve daha ferah satır aralığı kullanılır. Renkler ve bölüm düzeni tipografinin kimliğini tamamlar.

## Kabul ölçütleri

- Beş rota 1440, 390 ve 320 px’de açılır, yatay taşma ve eksik yerel kaynak görülmez. 200% metin/zum eşdeğerinde gezinme ve eylemler kullanılabilir.
- Dört dilde çalışan menü ve yerelleştirilmiş atlama bağlantısı, tek H1, görünür odak, yerinde klavye sırası ve açıklayıcı link metni. Metin için 4,5:1 kontrast, büyük metin için 3:1. Dokunma hedeflerinde 44 px tercih edilir, dar dil bağlantılarında hedef ve aralık birlikte denetlenir.
- İlk ekrandaki portre ve metin gerçek akademik kimliği tanıtır. Yayınlara ve araştırmaya kolay geçiş vardır. Araştırma, yayın ve kaynak bölümleri birbirinden görsel ve işlevsel olarak ayırt edilir. Düz renk alanları, başlık ritmi ve gerçek portre yeterlidir.
- Tüm site Quarto ile üretilir. Yerel bağlantılar, atıflar ve dil ağları kontrol edilir. Canonical, hreflang, başlık/açıklama, JSON-LD, robots, sitemap, DOI, OSF ve lisans sözleşmesi sürer. `check-site.ps1` daha önce kapsadığı bilimsel sayfa kontrollerini sürdürür ve dil/URL regresyonlarını yakalar.
