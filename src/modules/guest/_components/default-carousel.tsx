import { cn } from '@/libs/utils/cn';
import { useAutoplayCarousel } from '../_hooks/use-autoplay-carousel';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';

interface DefaultCarouselProps {
  /** Names the carousel for screen readers. */
  label: string;
  slides: React.ReactElement[];
}

/**
 * A one-slide-at-a-time carousel with dots. The dots sit below its box, so
 * leave some space under it.
 */
const DefaultCarousel = (props: DefaultCarouselProps): React.ReactElement => {
  const { label, slides } = props;
  const { carouselProps, selectedIndex, goToSlide } = useAutoplayCarousel();

  return (
    <Carousel {...carouselProps} aria-label={label}>
      <CarouselContent>
        {slides.map(slide => (
          <CarouselItem key={slide.key}>{slide}</CarouselItem>
        ))}
      </CarouselContent>

      <div className="absolute inset-x-0 top-full mt-4 flex justify-center gap-2.5">
        {slides.map((slide, index) => (
          <button
            key={slide.key}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === selectedIndex}
            onClick={() => goToSlide(index)}
            className="group flex size-5 items-center justify-center"
          >
            <span
              className={cn(
                'size-1.5 rounded-full bg-black group-hover:opacity-100',
                index === selectedIndex ? 'opacity-75' : 'opacity-25'
              )}
            />
          </button>
        ))}
      </div>
    </Carousel>
  );
};

export default DefaultCarousel;
