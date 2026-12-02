import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import AppStoreBadges from './AppStoreBadges';
import FooterAccordion from './FooterAccordion';
import PaymentStrip from './PaymentStrip';
import { FOOTER_CONTENT } from '../data/homepageData';

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E6E4DC] bg-[#000000] pb-16 text-white sm:pb-14">
      <div className="mx-auto max-w-[1360px] px-5 py-10 sm:px-8 sm:py-14">
        {/* Option 1 Editorial Multi-Column Grid + Mobile +/- Accordions */}
        <div className="grid grid-cols-1 gap-0 border-b border-white/15 pb-8 md:grid-cols-12 md:gap-10 md:pb-12">
          {/* Brand Editorial Column */}
          <div className="pb-6 md:col-span-4 md:pb-0">
            <img
              src="/assets/aistudio/logo_adc77c6c.png"
              alt="A La Mode"
              className="h-8 w-auto object-contain brightness-0 invert sm:h-9"
            />
            <p className="mt-4 max-w-[360px] text-[13.5px] leading-[1.65] text-white/80">
              {FOOTER_CONTENT.description}
            </p>
            <div className="mt-5 flex items-center gap-4 text-white/80">
              <a href="#o1-top" aria-label="Facebook" className="transition-colors hover:text-white">
                <Facebook className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a href="#o1-top" aria-label="Instagram" className="transition-colors hover:text-white">
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a href="#o1-top" aria-label="WhatsApp" className="transition-colors hover:text-white">
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Categories Column */}
          <div className="md:col-span-2">
            <FooterAccordion
              title="Categories"
              headingClassName="font-display text-[15px] font-normal tracking-[0.03em] text-white"
              borderClassName="border-white/15"
              iconClassName="text-white"
            >
              <ul className="mt-3.5 space-y-2.5 text-[12.5px] text-white/75 md:mt-4">
                {FOOTER_CONTENT.categoriesLinks.map((label) => (
                  <li key={label}>
                    <a href="#new-arrivals" className="transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterAccordion>
          </div>

          {/* Sitemap Column */}
          <div className="md:col-span-2">
            <FooterAccordion
              title="Sitemap"
              headingClassName="font-display text-[15px] font-normal tracking-[0.03em] text-white"
              borderClassName="border-white/15"
              iconClassName="text-white"
            >
              <ul className="mt-3.5 space-y-2.5 text-[12.5px] text-white/75 md:mt-4">
                {FOOTER_CONTENT.sitemapLinks.map((label) => (
                  <li key={label}>
                    <a href="#stores-intro" className="transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterAccordion>
          </div>

          {/* Contact Us & Mobile Apps */}
          <div className="md:col-span-4">
            <FooterAccordion
              title="Contact Us"
              defaultOpen
              headingClassName="font-display text-[15px] font-normal tracking-[0.03em] text-white"
              borderClassName="border-white/15"
              iconClassName="text-white"
            >
              <div className="mt-3.5 space-y-2.5 text-[13px] text-white/85 tabular-nums md:mt-4">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 text-white" strokeWidth={1.6} />
                  {FOOTER_CONTENT.phone}
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageCircle className="h-3.5 w-3.5 text-white" strokeWidth={1.6} />
                  {FOOTER_CONTENT.whatsapp}
                </p>
              </div>

              <AppStoreBadges href="#o1-top" className="mt-5" />
            </FooterAccordion>
          </div>
        </div>

        {/* Bottom Payment Strip & Attribution */}
        <div className="flex flex-col items-start justify-between gap-5 pt-7 text-[11.5px] text-white/75 lg:flex-row lg:items-center">
          <PaymentStrip variant="dark" />

          <div className="flex flex-wrap items-center gap-4 text-[11.5px] text-white/75">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{FOOTER_CONTENT.poweredBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
