import Link from "next/link";
import { ArrowRight, Headphones, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export function UnderConstruction() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-mortar">
      <header className="h-[84px] border-b border-line bg-white">
        <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between px-6 sm:px-10">
          <Logo className="w-36" priority />

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            <Link href="/" className="relative py-7 font-display text-[15px] font-semibold text-blue after:absolute after:bottom-0 after:left-0 after:h-1 after:w-full after:rounded-t-full after:bg-blue">
              Home
            </Link>
            <Link href="/products" className="py-7 font-display text-[15px] font-medium text-blue/80 hover:text-navy">
              Products
            </Link>
            <Link href="/solutions" className="py-7 font-display text-[15px] font-medium text-blue/80 hover:text-navy">
              Solutions
            </Link>
            <Link href="/developers" className="py-7 font-display text-[15px] font-medium text-blue/80 hover:text-navy">
              Developers
            </Link>
            <Link href="/about" className="py-7 font-display text-[15px] font-medium text-blue/80 hover:text-navy">
              About Us
            </Link>
          </nav>

          <Link
            href="/contact"
            className="hidden h-11 items-center gap-2 rounded-full bg-navy px-6 font-display text-sm font-semibold text-white shadow-card transition-colors hover:bg-blue sm:inline-flex"
          >
            <Mail className="size-4" aria-hidden="true" />
            Contact Us
          </Link>
        </div>
      </header>

      <main className="relative flex flex-1 items-center overflow-hidden bg-[linear-gradient(180deg,#f1f5fd_0%,#f7f9fe_100%)]">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-4 px-6 py-10 lg:grid-cols-[0.85fr_1.15fr] sm:px-10 lg:py-12">
          <section>
            <h1 className="max-w-xl font-display text-[clamp(3.25rem,6vw,5.25rem)] font-bold leading-[0.88] tracking-[-0.035em] text-navy">
              Under
              <br />
              Construction
            </h1>
            <p className="mt-7 max-w-[520px] text-[clamp(1.05rem,1.7vw,1.45rem)] leading-[1.35] text-navy/80">
              We&apos;re working hard to bring you an even
              <br className="hidden sm:block" /> better experience. Please check back soon!
            </p>
            <Link
              href="/"
              className="mt-7 inline-flex h-13 items-center gap-4 rounded-full bg-blue px-7 font-display text-base font-semibold text-white shadow-card transition-transform hover:-translate-y-0.5"
            >
              Go to Homepage
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </section>

          <img
            src="/under-construction.svg"
            alt="Billpay under construction"
            className="mx-auto w-full max-w-[680px] lg:justify-self-end"
          />
        </div>
      </main>

      <footer>
        <div className="bg-white">
          <div className="mx-auto grid min-h-[122px] max-w-[1280px] grid-cols-1 items-center gap-6 px-6 py-6 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.15fr_0.8fr] sm:px-10">
            <div className="hidden lg:block">
              <Logo className="w-36" />
              <p className="mt-1 font-display text-sm italic text-blue">
                Simplify Payments, Amplify Business
              </p>
            </div>
            <div className="hidden items-center gap-3 border-l border-line pl-6 sm:flex">
              <Headphones className="size-7 shrink-0 text-navy" aria-hidden="true" />
              <div>
                <p className="text-sm text-navy/70">Support</p>
                <p className="font-semibold text-navy">+251 11 123 4567</p>
              </div>
            </div>
            <div className="hidden items-center gap-3 border-l border-line pl-6 sm:flex">
              <Mail className="size-7 shrink-0 text-navy" aria-hidden="true" />
              <div>
                <p className="text-sm text-navy/70">Email Us</p>
                <p className="font-semibold text-navy">info@billpay.et</p>
              </div>
            </div>
            <div className="hidden items-center gap-3 border-l border-line pl-6 lg:flex">
              <MapPin className="size-7 shrink-0 text-navy" aria-hidden="true" />
              <div>
                <p className="text-sm text-navy/70">Our Office</p>
                <p className="font-semibold text-navy">Addis Ababa, Ethiopia</p>
              </div>
            </div>
            <div className="flex justify-start gap-2 lg:justify-end">
              {[
                ["LinkedIn", "/social/linkedin.svg"],
                ["X", "/social/x.svg"],
                ["YouTube", "/social/youtube.svg"],
                ["Telegram", "/social/telegram.svg"],
              ].map(([label, icon]) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full bg-navy/45 transition-colors hover:bg-navy"
                >
                  <img src={icon} alt="" className="size-4 brightness-0 invert" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-[#3f5f91] text-white">
          <div className="mx-auto flex min-h-[58px] max-w-[1280px] items-center justify-between px-6 text-sm sm:px-10">
            <p>© 2026 BillPay Financial Technology. All rights reserved.</p>
            <p className="hidden italic text-white/80 sm:block">
              Building a smarter payment ecosystem
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
