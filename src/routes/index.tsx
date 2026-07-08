import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  Phone,
  MessageCircle,
  ArrowUp,
  ChevronRight,
  Menu,
  X,
  ShieldCheck,
  Zap,
  Award,
  Wrench,
  Leaf,
  Wallet,
  Receipt,
  BatteryCharging,
  GraduationCap,
  Sparkles,
  Star,
  MapPin,
  Clock,
  Mail,
  Facebook,
  Youtube,
  CheckCircle2,
  QrCode,
  Timer,
  Battery,
  Gauge,
  Route as RouteIcon,
} from "lucide-react";
import heroImg from "@/assets/vinfast-tri-an-hero-banner.jpg";
import showroomImg from "@/assets/showroom.jpg";
import {
  SEGMENTS,
  PROMOS,
  FAQS,
  TESTIMONIALS,
  HOTLINE,
  ADDRESS,
  EMAIL,
  WORK_HOURS,
  type Bike,
} from "@/lib/vinfast-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:url", content: "/" },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: LandingPage,
});

/* ============================ Landing Page ============================ */
function LandingPage() {
  useScrollReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Products />
        <Promos />
        <BatteryStation />
        <Testimonials />
        <WhyUs />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

/* ============================ Header ============================ */
function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { href: "#home", label: "Trang chủ" },
    { href: "#products", label: "Sản phẩm" },
    { href: "#pricing", label: "Bảng giá" },
    { href: "#promos", label: "Ưu đãi" },
    { href: "#battery", label: "Đổi pin" },
    { href: "#reviews", label: "Đánh giá" },
    { href: "#contact", label: "Liên hệ" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <a href="#home" className="flex min-w-0 items-center gap-2">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white shadow-brand">
            <span className="text-lg font-black">V</span>
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-extrabold text-primary-dark sm:text-base">
              VinFast Giải Pháp Việt
            </p>
            <p className="truncate text-[10px] font-medium uppercase tracking-widest text-muted-foreground sm:text-xs">
              Đại lý ủy quyền · Tân Phú
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${HOTLINE.replace(/\s/g, "")}`}
            className="hidden items-center gap-2 rounded-full bg-brand-gradient px-4 py-2.5 text-sm font-bold text-white shadow-brand transition-transform hover:scale-105 md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {HOTLINE}
          </a>
          <a
            href="#contact"
            className="hidden rounded-full border-2 border-primary px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-white md:inline-flex"
          >
            Liên hệ ngay
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Mở menu"
            className="grid h-10 w-10 place-items-center rounded-lg border border-border lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-foreground/80 hover:bg-secondary"
              >
                {n.label}
              </a>
            ))}
            <a
              href={`tel:${HOTLINE.replace(/\s/g, "")}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-4 py-3 text-sm font-bold text-white shadow-brand"
            >
              <Phone className="h-4 w-4" /> {HOTLINE}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ============================ Hero ============================ */
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-brand-gradient text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-24 right-10 h-96 w-96 rounded-full bg-eco/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        {/* Badge thương hiệu */}
        <div className="reveal mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ring-1 ring-white/25 backdrop-blur">
            <ShieldCheck className="h-4 w-4 text-eco" />
            Đại lý ủy quyền chính thức VinFast
          </span>
          <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            VinFast Giải Pháp Việt Tân Phú
            <span className="block mt-1 text-lg font-semibold text-white/90 sm:text-xl">
              Ưu đãi lớn – Giao xe nhanh – Hậu mãi chính hãng
            </span>
          </h1>
        </div>

        {/* Banner chương trình khuyến mãi */}
        <div className="reveal mt-8 overflow-hidden rounded-2xl bg-white ring-4 ring-white/20 shadow-2xl lg:rounded-3xl">
          <img
            src={heroImg}
            alt="Tri ân khách hàng VinFast – Tặng đến 2 triệu đồng cho khách hàng sở hữu ô tô hoặc xe máy điện VinFast đủ điều kiện"
            width={1920}
            height={1080}
            className="h-auto w-full"
            fetchPriority="high"
          />
        </div>

        {/* CTA + Stats nằm dưới banner */}
        <div className="reveal mx-auto mt-8 flex max-w-4xl flex-col items-center gap-8 pb-16 lg:pb-24">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-promo px-6 py-3.5 text-base font-bold text-primary-dark shadow-xl transition-transform hover:scale-105"
            >
              Liên hệ ngay
              <ChevronRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${HOTLINE.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 bg-white/10 px-6 py-3 text-base font-bold text-white backdrop-blur transition-colors hover:bg-white hover:text-primary-dark"
            >
              <Phone className="h-4 w-4" />
              Gọi tư vấn
            </a>
          </div>

          <div className="grid w-full max-w-2xl grid-cols-3 gap-2 text-center">
            {[
              { n: "24h", l: "Giao xe" },
              { n: "2 triệu", l: "Quà tri ân" },
              { n: "0đ", l: "Trả trước" },
            ].map((s) => (
              <div
                key={s.l}
                className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur"
              >
                <p className="text-xl font-black text-eco sm:text-2xl">{s.n}</p>
                <p className="text-[11px] font-medium text-white/80">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ Trust Bar ============================ */
function TrustBar() {
  const items = [
    { icon: Award, text: "Hãng xe điện #1 Việt Nam" },
    { icon: Zap, text: "1.000.000+ xe đã xuất xưởng" },
    { icon: ShieldCheck, text: "Bảo hành chính hãng" },
    { icon: BatteryCharging, text: "Trạm đổi pin toàn quốc" },
  ];
  return (
    <section className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-4 sm:px-6 lg:px-8">
        {items.map((it) => (
          <div key={it.text} className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
              <it.icon className="h-5 w-5" />
            </div>
            <p className="text-xs font-semibold text-foreground sm:text-sm">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================ About ============================ */
function About() {
  const values = [
    {
      icon: Zap,
      title: "Xe tốt",
      desc: "100% xe chính hãng VinFast, pin LFP an toàn, công nghệ dẫn đầu.",
    },
    {
      icon: Wallet,
      title: "Giá tốt",
      desc: "Cam kết giá tốt nhất khu vực Tân Phú, hỗ trợ trả góp linh hoạt.",
    },
    {
      icon: Wrench,
      title: "Hậu mãi cực tốt",
      desc: "Đội ngũ kỹ thuật tận tâm, bảo hành – bảo trì – đổi pin tại chỗ.",
    },
  ];
  return (
    <section id="about" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8">
        <div className="reveal">
          <SectionEyebrow>Về đại lý</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-black text-primary-dark sm:text-4xl">
            VinFast Giải Pháp Việt Tân Phú – Điểm đến tin cậy của khách hàng khu vực
          </h2>
          <p className="mt-4 text-muted-foreground">
            Chúng tôi là đại lý ủy quyền chính thức của VinFast tại Quận Tân Phú, TP.HCM. Với đội
            ngũ tư vấn giàu kinh nghiệm và showroom hiện đại, chúng tôi mang đến giải pháp di chuyển
            xanh,tiết kiệm và bền vững cho mọi gia đình Việt.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-border bg-white p-5 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-brand"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white">
                  <v.icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-base font-extrabold text-primary-dark">{v.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal">
          <div className="relative overflow-hidden rounded-3xl shadow-brand">
            <img
              src={showroomImg}
              alt="Showroom xe máy điện VinFast tại Tân Phú"
              width={1400}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-4 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Showroom
              </p>
              <p className="mt-1 text-sm font-bold text-primary-dark">{ADDRESS}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ Products ============================ */
function Products() {
  const [active, setActive] = useState(SEGMENTS[0].id);
  const segment = useMemo(() => SEGMENTS.find((s) => s.id === active)!, [active]);

  return (
    <section id="products" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <SectionEyebrow center>Sản phẩm</SectionEyebrow>
          <h2 id="pricing" className="mt-3 text-3xl font-black text-primary-dark sm:text-4xl">
            Bảng giá xe máy điện VinFast 2026
          </h2>
          <p className="mt-3 text-muted-foreground">
            Chọn phân khúc phù hợp với nhu cầu của bạn – từ học sinh sinh viên đến gia đình cao cấp.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {SEGMENTS.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`rounded-full px-4 py-2.5 text-sm font-bold transition-all ${
                active === s.id
                  ? "bg-brand-gradient text-white shadow-brand"
                  : "bg-secondary text-foreground/70 hover:bg-secondary/70"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-muted-foreground">{segment.description}</p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {segment.bikes.map((b) => (
            <BikeCard key={b.name} bike={b} />
          ))}
        </div>

        <p className="mt-8 text-center text-xs italic text-muted-foreground">
          (*) Giá đã bao gồm VAT và bộ sạc đi kèm. Giá có thể thay đổi theo chính sách của VinFast
          từng thời điểm, vui lòng liên hệ đại lý để được báo giá và tư vấn chính xác nhất.
        </p>
      </div>
    </section>
  );
}

function BikeCard({ bike }: { bike: Bike }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all hover:-translate-y-1 hover:border-primary hover:shadow-brand">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-secondary via-white to-secondary/50">
        <div className="absolute inset-0 grid place-items-center">
          {/* SVG scooter illustration placeholder */}
          <ScooterIllustration />
        </div>
        {bike.tag && (
          <span className="absolute left-3 top-3 rounded-full bg-promo px-3 py-1 text-[11px] font-black uppercase tracking-wider text-primary-dark shadow">
            {bike.tag}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold text-primary-dark">{bike.name}</h3>
        <p className="mt-1 text-2xl font-black text-gradient-brand">
          {bike.price}
          <span className="text-sm text-muted-foreground">*</span>
        </p>
        <ul className="mt-4 space-y-2">
          {bike.specs.map((s) => (
            <li key={s} className="flex items-start gap-2 text-sm text-foreground/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-eco" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-1 items-end gap-2">
          <a
            href="#contact"
            className="flex-1 rounded-full bg-brand-gradient px-4 py-2.5 text-center text-sm font-bold text-white transition-transform hover:scale-[1.02]"
          >
            Liên hệ ngay
          </a>
          <a
            href={`tel:${HOTLINE.replace(/\s/g, "")}`}
            aria-label="Gọi tư vấn"
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-primary text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

function ScooterIllustration() {
  return (
    <svg viewBox="0 0 200 120" className="h-32 w-full text-primary" fill="none">
      <circle cx="45" cy="90" r="18" stroke="currentColor" strokeWidth="4" />
      <circle cx="45" cy="90" r="4" fill="currentColor" />
      <circle cx="155" cy="90" r="18" stroke="currentColor" strokeWidth="4" />
      <circle cx="155" cy="90" r="4" fill="currentColor" />
      <path
        d="M60 90 L100 60 L140 90"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M95 55 L130 40 L155 55"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="70" y="70" width="45" height="16" rx="4" fill="currentColor" opacity="0.15" />
      <rect x="140" y="35" width="16" height="4" rx="2" fill="currentColor" />
    </svg>
  );
}

/* ============================ Promos ============================ */
function Promos() {
  const iconMap = {
    leaf: Leaf,
    wallet: Wallet,
    receipt: Receipt,
    battery: BatteryCharging,
    graduation: GraduationCap,
    sparkles: Sparkles,
  } as const;

  return (
    <section
      id="promos"
      className="relative overflow-hidden bg-primary-dark py-16 text-white sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-promo/40 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-eco/40 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-promo px-3 py-1.5 text-xs font-black uppercase tracking-wider text-primary-dark">
            <Sparkles className="h-4 w-4" /> Ưu đãi tháng này
          </span>
          <h2 className="mt-4 text-3xl font-black sm:text-4xl">
            6 Chính Sách Vàng Giúp Bạn <span className="text-promo">Tiết Kiệm Tối Đa</span>
          </h2>
          <p className="mt-3 text-white/80">
            Số lượng ưu đãi có hạn theo chính sách VinFast từng thời điểm – liên hệ ngay để được áp
            dụng!
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROMOS.map((p) => {
            const Icon = iconMap[p.icon as keyof typeof iconMap] ?? Sparkles;
            const toneClass =
              p.tone === "eco"
                ? "from-eco/20 to-transparent border-eco/30"
                : p.tone === "promo"
                  ? "from-promo/25 to-transparent border-promo/40"
                  : "from-white/15 to-transparent border-white/20";
            const iconTone =
              p.tone === "eco"
                ? "bg-eco text-white"
                : p.tone === "promo"
                  ? "bg-promo text-primary-dark"
                  : "bg-white text-primary-dark";
            return (
              <div
                key={p.title}
                className={`group rounded-3xl border bg-gradient-to-br ${toneClass} p-6 backdrop-blur transition-transform hover:-translate-y-1`}
              >
                <div
                  className={`grid h-12 w-12 place-items-center rounded-2xl ${iconTone} shadow-lg`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold">{p.title}</h3>
                <p className="mt-2 text-sm text-white/80">{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-promo px-7 py-4 text-base font-black text-primary-dark shadow-2xl transition-transform hover:scale-105"
          >
            Liên hệ áp dụng ưu đãi ngay
            <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================ Battery Station ============================ */
function BatteryStation() {
  const steps = [
    { icon: QrCode, title: "Đăng nhập App", desc: "Chọn tính năng 'Đổi pin'" },
    { icon: QrCode, title: "Quét mã QR", desc: "Trên tủ đổi pin" },
    { icon: Battery, title: "Cắm pin", desc: "Vào vị trí chỉ định" },
    { icon: Timer, title: "Chờ xác nhận", desc: "Hệ thống kiểm tra" },
    { icon: BatteryCharging, title: "Lấy pin mới", desc: "Sẵn sàng lên đường" },
  ];
  const hashtags = ["#TiếtKiệmThờiGian", "#TốiƯuKhôngGian", "#TiếtKiệmChiPhí", "#BảoVệMôiTrường"];
  return (
    <section id="battery" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="reveal">
            <SectionEyebrow>Công nghệ Pin LFP</SectionEyebrow>
            <h2 className="mt-3 text-3xl font-black text-primary-dark sm:text-4xl">
              Đổi pin trong <span className="text-eco">2 phút</span> – Đi xa không giới hạn
            </h2>
            <p className="mt-4 text-muted-foreground">
              Pin Lithium Ferrous Phosphate (LFP) an toàn vượt trội, tuổi thọ trên{" "}
              <b>2.000 lần sạc/xả</b>, chịu nhiệt tốt và dòng xả ổn định. Hệ thống trạm đổi pin phủ
              khắp thành phố giúp bạn không bao giờ lo hết pin giữa đường.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {hashtags.map((h) => (
                <span
                  key={h}
                  className="rounded-full bg-eco-gradient px-3 py-1.5 text-xs font-bold text-white shadow-eco"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal">
            <ol className="relative space-y-4 lg:space-y-0">
              <div className="pointer-events-none absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-0.5 bg-gradient-to-b from-primary via-eco to-primary/20 lg:block" />
              <div className="grid gap-4 lg:grid-cols-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-4 lg:block lg:text-center">
                    <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white shadow-brand lg:mx-auto">
                      <s.icon className="h-5 w-5" />
                      <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-promo text-[10px] font-black text-primary-dark">
                        {i + 1}
                      </span>
                    </div>
                    <div className="min-w-0 lg:mt-3">
                      <p className="text-sm font-extrabold text-primary-dark">{s.title}</p>
                      <p className="text-xs text-muted-foreground">{s.desc}</p>
                    </div>
                  </li>
                ))}
              </div>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================ Testimonials ============================ */
function Testimonials() {
  // TESTIMONIAL PLACEHOLDER - thay bằng đánh giá khách hàng thật
  return (
    <section id="reviews" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <SectionEyebrow center>Khách hàng nói gì</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-black text-primary-dark sm:text-4xl">
            Hơn 1.500+ khách hàng đã tin chọn chúng tôi
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex h-full flex-col rounded-3xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-brand"
            >
              <div className="flex items-center gap-1 text-promo">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-gradient text-sm font-black text-white">
                  {t.name.split(" ").slice(-1)[0][0]}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-primary-dark">{t.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ Why Us ============================ */
function WhyUs() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Đại lý ủy quyền chính thức",
      desc: "Xe chính hãng, đầy đủ giấy tờ, bảo hành theo tiêu chuẩn VinFast.",
    },
    {
      icon: Wallet,
      title: "Giá tốt nhất khu vực",
      desc: "Cam kết giá cạnh tranh, trả góp linh hoạt, lãi suất ưu đãi.",
    },
    {
      icon: Timer,
      title: "Giao xe nhanh trong 24h",
      desc: "Xe có sẵn, thủ tục nhanh gọn, giao tận nhà nội thành.",
    },
    {
      icon: Wrench,
      title: "Hậu mãi tận tâm",
      desc: "Bảo hành, bảo trì, đổi pin, hỗ trợ 24/7 tại showroom.",
    },
  ];
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <SectionEyebrow center>Vì sao chọn chúng tôi</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-black text-primary-dark sm:text-4xl">
            4 lý do để bạn an tâm giao lựa chọn cho chúng tôi
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-brand"
            >
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-brand">
                <it.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-primary-dark">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ FAQ ============================ */
function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <SectionEyebrow center>Câu hỏi thường gặp</SectionEyebrow>
          <h2 className="mt-3 text-3xl font-black text-primary-dark sm:text-4xl">
            Bạn đang thắc mắc điều gì?
          </h2>
        </div>
        <div className="mt-8 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-sm"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-bold text-primary-dark sm:text-base">{f.q}</span>
                  <ChevronRight
                    className={`h-5 w-5 shrink-0 text-primary transition-transform ${
                      isOpen ? "rotate-90" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-border bg-secondary/40 px-5 py-4 text-sm text-foreground/80">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================ Contact ============================ */
function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brand-gradient py-16 text-white sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-eco/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-promo/30 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-eco px-3 py-1.5 text-xs font-black uppercase tracking-wider text-white">
            Miễn phí tư vấn
          </span>
          <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
            Nhận Báo Giá & Ưu Đãi Mới Nhất – Miễn Phí Tư Vấn
          </h2>
          <p className="mt-3 text-white/85">
            Điền thông tin, đại lý sẽ liên hệ tư vấn trong vòng{" "}
            <b className="text-promo">15 phút</b>.
          </p>

          <div className="mt-8 space-y-4">
            <ContactRow icon={Phone} label="Hotline">
              <a
                href={`tel:${HOTLINE.replace(/\s/g, "")}`}
                className="text-lg font-black text-promo"
              >
                {HOTLINE}
              </a>
            </ContactRow>
            <ContactRow icon={MapPin} label="Showroom">
              {ADDRESS}
            </ContactRow>
            <ContactRow icon={Clock} label="Giờ mở cửa">
              {WORK_HOURS}
            </ContactRow>
            <ContactRow icon={Mail} label="Email">
              {EMAIL}
            </ContactRow>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-white/20">
            {/* Google Maps placeholder */}
            <div className="flex aspect-[16/9] items-center justify-center bg-white/10 text-sm text-white/70">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.3049090078516!2d106.6407862!3d10.7879428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175298c497275c5%3A0x3bd4d7373222452!2zU2hvd3Jvb20gWE3EkCBWaW5GYXN0IEdp4bqjaSBQaMOhcCBWaeG7h3QgVMOibiBQaMO6!5e0!3m2!1svi!2sus!4v1783533989810!5m2!1svi!2sus"
                width="600"
                height="450"
                style={{ border: 0, width: "100%" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <SocialLink icon={Facebook} href="#" label="Facebook" />
            <SocialLink icon={Youtube} href="#" label="Youtube" />
            <SocialLink icon={MessageCircle} href="#" label="Zalo" />
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15 text-white ring-1 ring-white/20 backdrop-blur">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/70">{label}</p>
        <p className="text-sm font-semibold text-white">{children}</p>
      </div>
    </div>
  );
}

function SocialLink({
  icon: Icon,
  href,
  label,
}: {
  icon: typeof Phone;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-white hover:text-primary-dark"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Validate cơ bản
    const errs: Record<string, string> = {};
    if (!String(data.name || "").trim()) errs.name = "Vui lòng nhập họ tên";
    const phone = String(data.phone || "").replace(/\s/g, "");
    if (!/^(0|\+84)\d{9,10}$/.test(phone)) errs.phone = "Số điện thoại không hợp lệ";
    if (!data.consent) errs.consent = "Vui lòng đồng ý để tiếp tục";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    // TODO: Tích hợp API/CRM/Google Sheet/Zalo OA thật tại đây.
    try {
      const list = JSON.parse(localStorage.getItem("vf_leads") || "[]");
      list.push({ ...data, at: new Date().toISOString() });
      localStorage.setItem("vf_leads", JSON.stringify(list));
      console.log("[LEAD]", data);
      await new Promise((r) => setTimeout(r, 600));
      setSubmitted(true);
      form.reset();
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center text-foreground shadow-2xl">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-eco text-white">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 text-2xl font-black text-primary-dark">Cảm ơn bạn đã liên hệ!</h3>
        <p className="mt-2 text-muted-foreground">
          Đại lý sẽ liên hệ tư vấn trong vòng <b>15 phút</b>. Bạn cũng có thể gọi ngay hotline{" "}
          <b className="text-primary">{HOTLINE}</b> để được hỗ trợ ngay.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border-2 border-primary px-5 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-white"
        >
          Thêm liên hệ khác
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      className="rounded-3xl bg-white p-6 text-foreground shadow-2xl sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Họ và tên *" error={errors.name}>
          <input
            name="name"
            type="text"
            placeholder="Nguyễn Văn A"
            className="input-brand"
            required
          />
        </Field>
        <Field label="Số điện thoại *" error={errors.phone}>
          <input
            name="phone"
            type="tel"
            placeholder="0909 xxx xxx"
            className="input-brand"
            required
          />
        </Field>
        <Field label="Khu vực">
          <select name="area" className="input-brand" defaultValue="Tân Phú">
            <option>Tân Phú</option>
            <option>Bình Tân</option>
            <option>Tân Bình</option>
            <option>Gò Vấp</option>
            <option>Quận 6</option>
            <option>Khác</option>
          </select>
        </Field>
        <Field label="Dòng xe quan tâm">
          <select name="segment" className="input-brand" defaultValue="">
            <option value="">-- Chọn phân khúc --</option>
            <option>Cao cấp</option>
            <option>Trung cấp</option>
            <option>Phổ thông</option>
            <option>Học sinh – Sinh viên</option>
            <option>Chưa xác định</option>
          </select>
        </Field>
      </div>

      <fieldset className="mt-4">
        <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Hình thức mua
        </legend>
        <div className="flex flex-wrap gap-2">
          {["Mua thẳng", "Trả góp", "Thuê pin"].map((opt, i) => (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-border px-4 py-2 text-sm font-medium hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <input
                type="radio"
                name="payment"
                value={opt}
                defaultChecked={i === 1}
                className="accent-primary"
              />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Ghi chú thêm" className="mt-4">
        <textarea
          name="note"
          rows={3}
          placeholder="Bạn cần tư vấn thêm gì?"
          className="input-brand resize-none"
        />
      </Field>

      <label className="mt-4 flex items-start gap-2 text-xs text-muted-foreground">
        <input type="checkbox" name="consent" value="1" className="mt-0.5 accent-primary" />
        <span>
          Tôi đồng ý cho VinFast Giải Pháp Việt Tân Phú liên hệ tư vấn qua điện thoại/Zalo. *
        </span>
      </label>
      {errors.consent && <p className="mt-1 text-xs text-destructive">{errors.consent}</p>}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-full bg-brand-gradient px-6 py-4 text-base font-black text-white shadow-brand transition-transform hover:scale-[1.02] disabled:opacity-70 cursor-pointer"
      >
        {loading ? "Đang gửi..." : "Gửi thông tin ngay →"}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Cam kết bảo mật thông tin – Không spam.
      </p>

      <style>{`
        .input-brand {
          width: 100%;
          border-radius: 0.75rem;
          border: 2px solid var(--color-border);
          background: white;
          padding: 0.7rem 0.9rem;
          font-size: 0.9rem;
          color: var(--color-foreground);
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input-brand:focus {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-primary) 20%, transparent);
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

/* ============================ Footer ============================ */
function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white shadow-brand">
                <span className="text-lg font-black">V</span>
              </div>
              <div className="leading-tight">
                <p className="text-base font-extrabold text-white">VinFast Giải Pháp Việt</p>
                <p className="text-[11px] uppercase tracking-widest text-white/60">
                  Đại lý · Tân Phú
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm italic text-white/70">"Cùng bạn bứt phá mọi giới hạn"</p>
            <p className="mt-4 text-xs leading-relaxed text-white/60">
              VinFast Giải Pháp Việt Tân Phú là đại lý ủy quyền chính thức phân phối xe máy điện
              VinFast. Mọi thông tin giá bán, chính sách ưu đãi có thể thay đổi theo từng thời điểm,
              vui lòng liên hệ trực tiếp đại lý để được cập nhật chính xác nhất.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-wider text-white">Liên hệ</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-eco" />
                {ADDRESS}
              </li>
              <li className="flex gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-eco" />
                {HOTLINE}
              </li>
              <li className="flex gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-eco" />
                {EMAIL}
              </li>
              <li className="flex gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-eco" />
                {WORK_HOURS}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-wider text-white">Menu nhanh</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {["Sản phẩm", "Bảng giá", "Ưu đãi", "Đổi pin", "Đánh giá", "Liên hệ"].map((x) => (
                <li key={x}>
                  <a href="#products" className="hover:text-white">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-black uppercase tracking-wider text-white">Kết nối</h4>
            <div className="mt-4 flex gap-3">
              <SocialLink
                icon={Facebook}
                href="https://www.facebook.com/vinfastgiaiphapviet11"
                label="Facebook"
              />
              <SocialLink icon={Youtube} href="#" label="Youtube" />
              <SocialLink icon={MessageCircle} href="#" label="Zalo" />
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-eco-gradient px-5 py-2.5 text-sm font-bold text-white shadow-eco"
            >
              Liên hệ ngay <ChevronRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} VinFast Giải Pháp Việt Tân Phú. All rights reserved by
          <a className="hover:text-white" href="https://github.com/DangK3/VF-GPV-TanPhu">
            {" "}
            DangK3.
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ============================ Floating buttons ============================ */
function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Lên đầu trang"
          className="grid h-11 w-11 place-items-center rounded-full bg-primary-dark text-white shadow-xl hover:bg-primary"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href="https://zalo.me/0903481840"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo"
        className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white shadow-xl hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={`tel:${HOTLINE.replace(/\s/g, "")}`}
        aria-label="Gọi ngay"
        className="animate-pulse-ring grid h-14 w-14 place-items-center rounded-full bg-eco text-white shadow-2xl hover:scale-110"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}

/* ============================ Helpers ============================ */
function SectionEyebrow({
  children,
  center = false,
}: {
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-black uppercase tracking-wider text-primary ${
        center ? "" : ""
      }`}
    >
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("reveal-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("reveal-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
