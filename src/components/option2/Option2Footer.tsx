import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import AppStoreBadges from '../AppStoreBadges';
import FooterAccordion from '../FooterAccordion';
import PaymentStrip from '../PaymentStrip';
import { FOOTER_CONTENT } from '../../data/homepageData';

export default function Option2Footer() {
  return (
    <footer className="w-full border-t border-[#E6E6E6] bg-white pb-16 sm:pb-14">
      <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8 sm:py-14">
        <div className="grid grid-cols-1 gap-0 md:grid-cols-12 md:gap-10">
          <div className="pb-6 md:col-span-4 md:pb-0">
            <img
              src="/assets/aistudio/logo_adc77c6c.png"
              alt="A La Mode"
              className="h-8 w-auto object-contain"
            />
            <p className="mt-4 max-w-[360px] text-[12.5px] font-normal leading-[1.65] text-[#444444]">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:col-span-4 md:grid-cols-2 md:gap-8">
            <FooterAccordion
              title="CATEGORIES"
              headingClassName="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]"
              borderClassName="border-[#E6E6E6]"
              iconClassName="text-[#000000]"
            >
              <ul className="mt-3 space-y-2 text-[12px] text-[#333333] md:mt-3.5">
                {FOOTER_CONTENT.categoriesLinks.map((label) => (
                  <li key={label}>
                    <a href="#o2-new-arrivals" className="hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterAccordion>

            <FooterAccordion
              title="SITEMAP"
              headingClassName="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]"
              borderClassName="border-[#E6E6E6]"
              iconClassName="text-[#000000]"
            >
              <ul className="mt-3 space-y-2 text-[12px] text-[#333333] md:mt-3.5">
                {FOOTER_CONTENT.sitemapLinks.map((label) => (
                  <li key={label}>
                    <a href="#o2-stores-intro" className="hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </FooterAccordion>
          </div>

          <div className="md:col-span-4">
            <FooterAccordion
              title="CONTACT US"
              defaultOpen
              headingClassName="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]"
              borderClassName="border-[#E6E6E6]"
              iconClassName="text-[#000000]"
            >
              <div className="mt-3 space-y-2 text-[12.5px] text-[#333333] tabular-nums md:mt-3.5">
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" />
                  {FOOTER_CONTENT.phone}
                </p>
                <p className="flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5" />
                  {FOOTER_CONTENT.whatsapp}
                </p>
              </div>

              <AppStoreBadges href="#o2-top" className="mt-5" />

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="#o2-top"
                  aria-label="Facebook"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000000] text-white hover:opacity-80"
                >
                  <Facebook className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href="#o2-top"
                  aria-label="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000000] text-white hover:opacity-80"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.8} />
                </a>
                <a
                  href="#o2-top"
                  aria-label="WhatsApp"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000000] text-white hover:opacity-80"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                </a>
              </div>
            </FooterAccordion>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E6E6E6]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-4 py-6 text-[11.5px] text-[#555555] lg:flex-row lg:items-center sm:px-8">
          <PaymentStrip variant="light" />
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#555555]">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{FOOTER_CONTENT.poweredBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
