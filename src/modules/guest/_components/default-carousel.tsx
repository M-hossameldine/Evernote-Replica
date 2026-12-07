import Slider from 'react-slick';

interface DefaultCarouselProps {
  children?: React.ReactNode;
  settings: object;
  slides: React.ReactElement<React.ReactNode>[];
}

const DefaultCarousel = (props: DefaultCarouselProps): React.ReactElement => {
  const { settings, slides } = props;

  return <Slider {...settings}>{slides}</Slider>;
};

export default DefaultCarousel;
