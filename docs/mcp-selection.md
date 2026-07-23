# Bizim İçin En Uygun MCP Sunucuları

Kaynak: [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers)

Ajans odağımıza göre (sosyal medya içerik + lead-gen, emlak müşterileri, browser
otomasyonu / scraping, ve pazarlama) her kategoriden **3 ücretsiz** en iyi MCP
seçildi. Seçim kriteri: açık kaynak / API anahtarı gerektirmeyen / local-first /
ücretsiz katman (free tier).

> İşaret açıklaması: 🏠 = kendi makinende çalışır (local) · ☁️ = bulut servisi ·
> 🎖️ = resmî · 🐍 Python · 📇 TS/JS · 🦀 Rust · 🏎️ Go

---

## 📱 Sosyal Medya

| # | MCP | Neden bizim için | Ücret |
|---|-----|------------------|-------|
| 1 | **[AstaBlackClove/posthive](https://github.com/AstaBlackClove/posthive)** 🏠 | 13 platforma (Instagram, Threads, LinkedIn, X, Facebook, Pinterest, YouTube, TikTok, Telegram, Mastodon, Bluesky, Discord, Tumblr) zamanlanmış paylaşım. Taslak-önce (draft-first) akış — müşteri onayı için ideal. | Ücretsiz / local |
| 2 | **[mikusnuz/meta-mcp](https://github.com/mikusnuz/meta-mcp)** ☁️ | Instagram Graph API + Threads için 57 araç: yayınlama, yorum, insights, hashtag, DM, token yönetimi. Carousel/Reels ağırlıklı işimize birebir. | Açık kaynak (Meta hesabı ücretsiz) |
| 3 | **[karanb192/reddit-mcp-buddy](https://github.com/karanb192/reddit-mcp-buddy)** 🏠 | API anahtarı olmadan Reddit gönderi/kullanıcı analizi. Niş araştırması ve lead sinyali yakalama için kutudan çıkar çıkmaz çalışır. | Ücretsiz, anahtar yok |

**Onurlu bahis:** [drashrafsaiyed-cyber/instagram-mcp](https://github.com/drashrafsaiyed-cyber/instagram-mcp) — foto/reels/carousel yayınlama + DM yanıtlama, tek tıkla ücretsiz Render deploy.

---

## 🏠 Emlak (Real Estate)

> Not: Bu kategori repoda küçük ve çoğu araç ödemeli API / x402 mikro-ödeme
> istiyor. Ajansımız için gerçekten kullanışlı + en az maliyetli 3 seçim:

| # | MCP | Neden bizim için | Ücret |
|---|-----|------------------|-------|
| 1 | **[pedra-ai/pedra-mcp](https://github.com/pedra-ai/pedra-mcp)** 🎖️☁️ | İlan görselleri için AI: sanal styling (virtual staging), tadilat önizleme, oda boşaltma, foto iyileştirme, gökyüzü değiştirme, ilan videosu. Yaratıcı içerik işimize doğrudan bağlanır. | Free/trial + API |
| 2 | **[ashev87/propstack-mcp](https://github.com/ashev87/propstack-mcp)** ☁️ | Emlak CRM: kişi arama, ilan yönetimi, deal takibi, görüntüleme randevusu. Emlak müşterisi operasyonu için. | Açık kaynak (Propstack hesabı) |
| 3 | **[jbechtel-97/dealflowpro-mcp-server](https://github.com/jbechtel-97/dealflowpro-mcp-server)** ☁️ | Yatırım analizi: cap rate, DSCR, cash-on-cash, IRR, max teklif fiyatı ve pazar zekâsı. Yatırımcı müşteriye rapor üretmek için. | Free tier |

**Onurlu bahis:** [LarryWalkerDEV/mcp-immostage](https://github.com/LarryWalkerDEV/mcp-immostage) — emlak için AI virtual staging + 3D floor plan + ilan açıklaması üretimi.

---

## 📂 Browser Otomasyonu

| # | MCP | Neden bizim için | Ücret |
|---|-----|------------------|-------|
| 1 | **[microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp)** 🎖️ | Sektör standardı, resmî Microsoft. Erişilebilirlik snapshot'ları ile sağlam otomasyon — test, scraping, form doldurma. İlk kuracağın MCP. | Ücretsiz / açık kaynak |
| 2 | **[browsermcp/mcp](https://github.com/browsermcp/mcp)** 🏠 | Kendi giriş yapılmış Chrome'unu sürer — mevcut oturum/çerezlerle. Lead scraping ve login-gerektiren panellerde tekrar giriş derdi yok. | Ücretsiz / local |
| 3 | **[alex-on-ai/WebReaper](https://github.com/alex-on-ai/WebReaper)** 🏠 | AI-native web scraper, tek binary, MIT lisanslı. Sayfaları temiz Markdown'a çevirir — ücretsiz Firecrawl alternatifi. Lead/veri toplama için. | Ücretsiz / MIT |

**Onurlu bahis:** [pskill9/web-search](https://github.com/pskill9/web-search) — API anahtarı olmadan ücretsiz Google araması yapan MCP.

---

## 🎯 Pazarlama (Marketing)

| # | MCP | Neden bizim için | Ücret |
|---|-----|------------------|-------|
| 1 | **[open-strategy-partners/osp_marketing_tools](https://github.com/open-strategy-partners/osp_marketing_tools)** 🏠 | Yazım stili, editing kodları, ürün pazarlama değer haritası — tam local içerik pazarlama araç seti. Affiliate/blog/etsy içerik üretimimizle uyumlu. | Ücretsiz / local |
| 2 | **[acamolese/google-search-console-mcp](https://github.com/acamolese/google-search-console-mcp)** ☁️ | GSC performans verisi, URL inceleme, indeksleme kontrolü + 30/60/90 günlük yol haritalı HTML SEO audit raporu. Read-only OAuth. SEO işimizin merkezinde. | Ücretsiz (`uvx`) |
| 3 | **[MendleM/Pipepost](https://github.com/MendleM/Pipepost)** 🏠 | SEO-skorlu makaleleri Dev.to, Ghost, Hashnode, WordPress, Medium'a çapraz yayınlar; Twitter/LinkedIn/Reddit/Bluesky için sosyal post üretir; canonical URL + IndexNow. Tamamen local, bulut aracı yok. | Ücretsiz / local |

**Onurlu bahis (reklam yönetimi):** [logly/mureo](https://github.com/logly/mureo) — Google Ads, Meta Ads ve Search Console'u tek yerden yöneten, Apache 2.0 lisanslı, local-first çerçeve. Müşteri reklam hesapları için.

---

## Hızlı Başlangıç Önerisi

Ajans için **çekirdek ücretsiz stack**:

1. `microsoft/playwright-mcp` → tüm browser otomasyonu/scraping tabanı
2. `AstaBlackClove/posthive` → çok-platform sosyal medya zamanlama
3. `open-strategy-partners/osp_marketing_tools` + `acamolese/google-search-console-mcp` → içerik + SEO
4. `karanb192/reddit-mcp-buddy` → ücretsiz niş/lead araştırması

Bunların hepsi n8n / Claude iş akışlarımıza sıfır maliyetle bağlanabilir.
