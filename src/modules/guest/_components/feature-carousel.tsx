import DefaultCarousel from './default-carousel';
import SimpleFeatureBlock from './simple-feature-block';

interface FeatureCarouselDataItem {
  title: string;
  description: string;
}

type PropsType = {
  data: FeatureCarouselDataItem[];
};

export const FeatureCarousel = (props: PropsType): React.ReactElement => {
  const { data } = props;

  return (
    <DefaultCarousel
      label="Features"
      slides={data.map(feature => (
        <SimpleFeatureBlock
          key={feature.title}
          className="text-center"
          title={{
            text: feature.title,
            className: 'text-xl font-semibold uppercase pb-2',
          }}
          description={{ text: feature.description }}
        />
      ))}
    />
  );
};

export default FeatureCarousel;
