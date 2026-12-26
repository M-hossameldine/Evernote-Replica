import DefaultCarousel from './default-carousel';
import LogoCarousel from './logo-carousel';
import TestimonialCard from '@/modules/guest/_components/testimonial-card';

import { TestimonialCarouselData } from '../_constants/testimonial-carousel.consts';

interface ComponentInterface {
  className?: string;
}
export const TestimonialSection = (
  props: ComponentInterface
): React.ReactElement => {
  const { className } = props;

  return (
    <div className={className}>
      <div className="hidden sm:block">
        <LogoCarousel />
      </div>
      <div className="sm:hidden">
        <DefaultCarousel
          label="Testimonials"
          slides={TestimonialCarouselData.map(testimonial => (
            <TestimonialCard key={testimonial.reviewer} {...testimonial} />
          ))}
        />
      </div>
    </div>
  );
};

export default TestimonialSection;
