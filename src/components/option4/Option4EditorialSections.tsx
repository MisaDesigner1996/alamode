import AnimatedImage from '../AnimatedImage';
import BrandMarqueeSlider from '../BrandMarqueeSlider';
import SmoothReveal from '../SmoothReveal';
import {
  ACCESSORIES_CATEGORY_CONTENT,
  TRADITIONAL_CATEGORY_CONTENT,
  WATCHES_CATEGORY_CONTENT,
} from '../../data/homepageData';

interface EditorialTile {
  id: string;
  eyebrow: string;
  headline: string;
  ctaLabel: string;
  image: string;
  isCutout?: boolean;
}

interface Option4ThreeColEditorialProps {
  id?: string;
  sectionHeading: string;
  tiles: EditorialTile[];
  largeCaptions?: boolean;
  onViewAll: () => void;
}

export function Option4ThreeColEditorial({
  id,
  sectionHeading,
  tiles,
  largeCaptions = false,
  onViewAll,
}: Option4ThreeColEditorialProps) {
  return (
    <section
      id={id}
      className="w-full border-t border-[#EBEBEB] bg-white py-8 sm:py-12"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <SmoothReveal>
          <h2 className="font-mo-serif text-center text-[15px] font-normal uppercase tracking-[0.14em] text-[#1C1C1C] sm:text-[17px]">
            {sectionHeading}
          </h2>
        </SmoothReveal>

        <div className="no-scrollbar mt-6 flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 md:mt-7 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
          {tiles.map((tile, idx) => (
            <button
              key={tile.id}
              type="button"
              onClick={onViewAll}
              className="group flex w-[74%] shrink-0 snap-start flex-col items-center text-center sm:w-[48%] md:w-auto"
            >
              <AnimatedImage
                src={tile.image}
                alt={tile.headline}
                isCutout={tile.isCutout}
                ambientDrift={!tile.isCutout}
                delay={idx * 0.08}
                containerClassName="aspect-[3/3.45] w-full bg-[#F6F6F6]"
                className={
                  tile.isCutout
                    ? 'object-contain p-8 mix-blend-multiply'
                    : 'object-cover'
                }
              />

              {tile.eyebrow && (
                <p className="mt-4 text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#777777]">
                  {tile.eyebrow}
                </p>
              )}

              <h3
                className={`font-mo-serif mt-1.5 font-normal leading-[1.25] text-[#1C1C1C] ${
                  largeCaptions
                    ? 'text-[19px] uppercase tracking-[0.04em] sm:text-[24px]'
                    : 'max-w-[340px] text-[16.5px] sm:text-[19px]'
                }`}
              >
                {tile.headline}
              </h3>

              <span className="mt-3 inline-block text-[10px] font-medium uppercase tracking-[0.14em] text-[#1C1C1C] underline underline-offset-4 transition-opacity group-hover:opacity-70">
                {tile.ctaLabel}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Option4EditorialCollections({
  onViewAll,
}: {
  onViewAll: () => void;
}) {
  const watchesEditorialTiles: EditorialTile[] = [
    {
      id: 'mo-ed-watches',
      eyebrow: WATCHES_CATEGORY_CONTENT.eyebrow,
      headline: WATCHES_CATEGORY_CONTENT.description,
      ctaLabel: WATCHES_CATEGORY_CONTENT.ctaLabel,
      image: WATCHES_CATEGORY_CONTENT.mainImage,
    },
    {
      id: 'mo-ed-fragrances',
      eyebrow: 'FRAGRANCES',
      headline: 'Signature Luxury Scents & Collector Coffrets',
      ctaLabel: 'Explore More',
      image: '/assets/aistudio/parfume-banner-oct26-1600x570_cec98bb8.jpg',
    },
    {
      id: 'mo-ed-accessories',
      eyebrow: ACCESSORIES_CATEGORY_CONTENT.eyebrow,
      headline: ACCESSORIES_CATEGORY_CONTENT.description,
      ctaLabel: ACCESSORIES_CATEGORY_CONTENT.ctaLabel,
      image: '/src/assets/images/accessories_editorial_1796163531347.jpg',
    },
  ];

  const traditionalTiles: EditorialTile[] = [
    {
      id: 'mo-trad-main',
      eyebrow: TRADITIONAL_CATEGORY_CONTENT.eyebrow,
      headline: 'Signature Shmagh & Gtra',
      ctaLabel: TRADITIONAL_CATEGORY_CONTENT.ctaLabel,
      image: TRADITIONAL_CATEGORY_CONTENT.mainImage,
    },
    {
      id: 'mo-trad-woolhouse',
      eyebrow: 'WOOL HOUSE',
      headline: TRADITIONAL_CATEGORY_CONTENT.subImages[1].title,
      ctaLabel: TRADITIONAL_CATEGORY_CONTENT.ctaLabel,
      image: TRADITIONAL_CATEGORY_CONTENT.subImages[1].image,
    },
    {
      id: 'mo-trad-kids',
      eyebrow: 'TAILORED BY MASTER HANDS',
      headline: TRADITIONAL_CATEGORY_CONTENT.subImages[2].title,
      ctaLabel: TRADITIONAL_CATEGORY_CONTENT.ctaLabel,
      image: TRADITIONAL_CATEGORY_CONTENT.subImages[2].image,
    },
  ];

  return (
    <>
      <Option4ThreeColEditorial
        sectionHeading="A LA MODE COLLECTIONS"
        tiles={watchesEditorialTiles}
        onViewAll={onViewAll}
      />

      <Option4ThreeColEditorial
        id="o4-traditional-wear-section"
        sectionHeading={TRADITIONAL_CATEGORY_CONTENT.title}
        tiles={traditionalTiles}
        largeCaptions
        onViewAll={onViewAll}
      />

      {/* OUR BRANDS — Two-Row Opposite-Direction 15-Brand Slider */}
      <section
        id="o4-our-brands"
        className="w-full border-t border-[#EBEBEB] bg-white py-12"
      >
        <div className="mx-auto max-w-[1400px] px-4 text-center sm:px-8">
          <SmoothReveal>
            <h2 className="font-mo-serif text-[22px] font-normal uppercase tracking-[0.08em] text-[#1C1C1C] sm:text-[26px]">
              OUR BRANDS
            </h2>
            <button
              type="button"
              onClick={onViewAll}
              className="mt-2 inline-block text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#1C1C1C] underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              EXPLORE OUR BRANDS
            </button>
          </SmoothReveal>

          <BrandMarqueeSlider variant="option4" onSelectBrand={onViewAll} />
        </div>
      </section>
    </>
  );
}
