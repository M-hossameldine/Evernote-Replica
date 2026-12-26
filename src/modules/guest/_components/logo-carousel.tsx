import { cn } from '@/libs/utils/cn';
import { useAutoplayCarousel } from '../_hooks/use-autoplay-carousel';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import TestimonialCard from '@/modules/guest/_components/testimonial-card';

import { TestimonialCarouselData } from '../_constants/testimonial-carousel.consts';

// some logos are wider than others; cap them so the row looks balanced
const LOGO_MAX_WIDTH: Record<string, string> = {
  'Inc. Magazine': 'max-w-[5.6rem]',
  Forbes: 'max-w-28',
};

/** The testimonials, with a row of logos that shows and picks the current one. */
const LogoCarousel = (): React.ReactElement => {
  const { carouselProps, selectedIndex, goToSlide } = useAutoplayCarousel();

  return (
    <Carousel {...carouselProps} aria-label="Testimonials">
      <div className="mx-auto max-w-[925px]">
        <CarouselContent>
          {TestimonialCarouselData.map(testimonial => (
            <CarouselItem key={testimonial.reviewer}>
              <TestimonialCard {...testimonial} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </div>

      {/* Logo row */}
      <div className="mt-12 grid grid-cols-6 items-center">
        {TestimonialCarouselData.map((testimonial, index) => (
          <button
            key={testimonial.reviewer}
            type="button"
            aria-current={index === selectedIndex}
            onClick={() => goToSlide(index)}
            className={cn(
              'mx-auto w-full max-w-[150px] px-[1vw] transition-opacity duration-100 ease-out',
              index === selectedIndex ? 'opacity-100' : 'opacity-25'
            )}
          >
            <img
              className={cn(
                'mx-auto block w-full',
                LOGO_MAX_WIDTH[testimonial.altText]
              )}
              src={testimonial.logo}
              alt={testimonial.altText}
            />
          </button>
        ))}
      </div>
    </Carousel>
  );
};

export default LogoCarousel;
