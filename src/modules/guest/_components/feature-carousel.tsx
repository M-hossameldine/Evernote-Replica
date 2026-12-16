import Slider from 'react-slick';

import SimpleFeatureBlock from './simple-feature-block';

interface FeatureCarouselDataItem {
  title: string;
  description: string;
}

type PropsType = {
  data: FeatureCarouselDataItem[];
  settings: object;
};

export const FeatureCarousel = (props: PropsType): React.ReactElement => {
  const { data, settings } = props;

  return (
    <Slider {...settings}>
      {data.map((feature, index) => (
        <SimpleFeatureBlock
          key={index + feature.title}
          className="text-center"
          title={{
            text: feature.title,
            className: 'text-xl font-semibold uppercase pb-2',
          }}
          description={{ text: feature.description }}
        />
      ))}
    </Slider>
  );
};

export default FeatureCarousel;
