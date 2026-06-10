const WHATSAPP_URL = "https://wa.me/905551882138";

const navItems = [
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Süreç", href: "#surec" },
  { label: "Fikirler", href: "#fikirler" },
  { label: "İletişim", href: "#iletisim" },
];

const services = [
  {
    title: "Etsy ve dijital mağazan için ürün üretiriz",
    text: "Etsy veya kendi mağazan için wall art, tişört tasarımı, Notion şablonu ve indirilebilir dijital dosya fikirlerini satışa hazır hale getiriyorum.",
    points: ["Ürün fikri", "Görsel yön", "Dosya yapısı", "Satış metni"],
  },
  {
    title: "Müşteriyi bulan, siteyi hazırlayan sistemi bir kere kurarız, sen istediğin kadar satarsın",
    text: "Web sitesi olmayan işletmeleri sizin için buluyor, satışa uygun aday liste çıkarıyor ve anlaşma geldikten sonra sitelerini biz hazırlıyoruz. Siz sadece satışı yapıyorsunuz.",
    points: ["İşletme listesi", "Satış açısı", "Site üretimi", "Teslim desteği"],
  },
  {
    title: "Ürününü vitrine çıkarmaya hazır hale getiririz",
    text: "Ürünün sadece güzel görünmesini değil, doğru açıklama, konumlandırma ve aksiyon çağrısıyla satılabilir olmasını hedefliyorum.",
    points: ["Ürün açıklaması", "Mockup yönü", "Listeleme dili", "WhatsApp akışı"],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Satılacak modeli netleştiririz",
    text: "Dijital ürün mü, web sitesi satış modeli mi, hangi kitleye gideceğini kısa bir görüşmeyle belirleriz.",
  },
  {
    step: "02",
    title: "Ürünü, listeyi veya siteyi üretirim",
    text: "AI destekli ürün, satış metni, aday işletme listesi veya web sitesi akışını satış amacına göre hazırlarım.",
  },
  {
    step: "03",
    title: "Satışa hazır teslim ederim",
    text: "Dosyalar, mockup yönü, site yayını veya iletişim akışı son kontrollerle teslim edilir.",
  },
];

const socialProof = [
  {
    initials: "EB",
    name: "Ece B.",
    role: "Etsy mağazası kuran girişimci",
    quote:
      "Ürün fikrim vardı ama nasıl paketleyeceğimi bilmiyordum. Wall art seti, mockup yönü ve listeleme metni hazır gelince mağazaya koymam çok kolaylaştı.",
    result: "Satışa hazır dijital ürün paketi",
  },
  {
    initials: "MK",
    name: "Mert K.",
    role: "Yerel işletmelere site satan freelancer",
    quote:
      "Boş boş müşteri aramak yerine hangi işletmeye ne diyeceğimi gösteren liste geldi. Ben görüşmeyi yaptım, site tarafını Alparslan hazırladı.",
    result: "Aday işletme listesi + satış açısı",
  },
  {
    initials: "SA",
    name: "Selin A.",
    role: "Notion şablonu satan içerik üretici",
    quote:
      "Şablon fikrini ürün gibi gösterecek açıklama, sayfa düzeni ve CTA metni hazırlandı. Sadece paylaşmam ve trafiği getirmem kaldı.",
    result: "Notion ürün sayfası ve satış metni",
  },
  {
    initials: "OY",
    name: "Ozan Y.",
    role: "Instagram'dan hizmet satan girişimci",
    quote:
      "Bio linkimde ne göstereceğimi bilmiyordum. Tek sayfalık teklif akışı netleşince gelen kişiye ne sattığımı anlatmak çok daha kolay oldu.",
    result: "Teklif odaklı mini landing page",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
      <path
        d="M5 12h13m-5-5 5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        d="M12 3.5 13.9 9l5.6 2-5.6 2-1.9 5.5L10.1 13l-5.6-2 5.6-2L12 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="brand-link">
          <img
            src="/assets/alparslan-profile.jpeg"
            alt="Alparslan Metin profil fotoğrafı"
            className="brand-avatar"
          />
          Alparslan Metin
        </a>
        <div className="hidden items-center gap-8 text-sm text-bone/70 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-bone">
              {item.label}
            </a>
          ))}
        </div>
        <a className="button button-light hidden sm:inline-flex" href={WHATSAPP_URL}>
          Teklif al
          <ArrowIcon />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-28 text-bone sm:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(15,118,110,0.34),transparent_34%),linear-gradient(120deg,rgba(215,154,54,0.16),transparent_38%)]" />
      <div className="hero-grid">
        <div className="min-w-0 max-w-3xl">
          <h1 className="hero-title font-display font-semibold tracking-normal text-bone">
            Dijital ürününü ve satış siteni AI ile hazır hale getirelim.
          </h1>
          <p className="hero-copy mt-7 text-lg leading-8 text-bone/75 sm:text-xl">
            Para kazanmak istiyorsun ama ürünü üretmek, siteyi kurmak zaman alıyor.
            Ben yapayım, sen sat.
          </p>
          <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="button button-primary" href={WHATSAPP_URL}>
              WhatsApp&apos;tan teklif al
              <ArrowIcon />
            </a>
            <a className="button button-dark" href="#hizmetler">
              Hizmetleri gör
            </a>
          </div>
          <div className="hero-offers mt-10 grid gap-4 sm:grid-cols-2">
            <div className="offer-line">
              <span>AI ile dijital ürün üretimi</span>
              <small>Wall art, t-shirt, Notion, Etsy dosyaları</small>
            </div>
            <div className="offer-line">
              <span>Girişimciler için web sitesi satışı</span>
              <small>İşletmeleri bulur, siteyi yaparız; sen satarsın</small>
            </div>
          </div>
        </div>
        <div className="hero-frame min-w-0">
          <img
            src="/assets/hero-collage.png"
            alt="AI ile oluşturulmuş dijital ürün ve web sitesi mockup kolajı"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
      <div className="relative h-10 rounded-t-[2rem] bg-paper" />
    </section>
  );
}

function Services() {
  return (
    <section id="hizmetler" className="section bg-paper">
      <div className="section-heading">
        <span>Hizmetler</span>
        <h2>Fikirden satışa giden yolu kısaltan üç net çalışma alanı.</h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="mb-8 inline-flex h-11 w-11 items-center justify-center rounded-full bg-sea text-white">
              <SparkIcon />
            </div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {service.points.map((point) => (
                <span className="tag" key={point}>
                  {point}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="surec" className="section bg-bone">
      <div className="section-heading">
        <span>Süreç</span>
        <h2>Karmaşık briefler yerine hızlı, net ve satışa yakın bir üretim akışı.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {processSteps.map((item) => (
          <article className="process-card" key={item.step}>
            <strong>{item.step}</strong>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section id="fikirler" className="social-proof-section text-bone">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="section-heading">
          <span>Yorumlar</span>
          <h2>İş bittiğinde müşterinin elinde satılabilir bir şey kalır.</h2>
        </div>
        <div className="testimonial-grid">
          {socialProof.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <div className="mb-7 flex items-center gap-4">
                <div className="testimonial-avatar">{item.initials}</div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-bone">
                    {item.name}
                  </h3>
                  <p className="text-sm leading-6 text-bone/58">{item.role}</p>
                </div>
              </div>
              <p className="text-base leading-8 text-bone/78">“{item.quote}”</p>
              <div className="mt-7 border-t border-white/10 pt-5 text-sm font-semibold text-mint">
                {item.result}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyMe() {
  return (
    <section className="section bg-paper">
      <div className="why-panel">
        <div>
          <div className="section-heading section-heading-left">
            <span>Neden bu yaklaşım?</span>
            <h2>Görsel üretmek yetmez; ürünün satılabilir görünmesi gerekir.</h2>
          </div>
        </div>
        <div className="space-y-5 text-base leading-8 text-graphite/75">
          <p>
            AI araçlarını sadece hızlı üretim için değil, ürün fikrini konumlandırmak,
            web sitesi olmayan işletmeleri satışa uygun hale getirmek ve sayfayı
            aksiyona bağlamak için kullanıyorum.
          </p>
          <p>
            Sonuç; girişimcinin müşteriye rahatça sunabileceği, vitrinde iyi duran,
            mobilde düzgün açılan ve sıradaki adımı net söyleyen bir satış yüzeyi.
          </p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="iletisim" className="section bg-bone">
      <div className="contact-panel">
        <h2>Projen ne? Anlat, 24 saat içinde döneyim.</h2>
        <p>
          WhatsApp numarası eklendiğinde bu buton doğrudan görüşmeye açılacak. Şimdilik
          tüm çağrılar aynı iletişim noktasına bağlı.
        </p>
        <a className="button button-primary" href={WHATSAPP_URL}>
          Şimdi yaz, bugün başlayalım
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <SocialProof />
        <WhyMe />
        <Contact />
      </main>
    </>
  );
}

export default App;
