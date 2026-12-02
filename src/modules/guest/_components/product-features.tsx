import { ProductFeaturesData } from '../_constants/product-features.consts';

import RowCard from '@/components/shared/Cards/RowCard';

interface ProductFeaturesProps {
  className?: string;
}

export const ProductFeatures = (
  props: ProductFeaturesProps
): React.ReactElement => {
  const { className } = props;

  return (
    <section className={className ? className : ''}>
      {ProductFeaturesData.map((card, index) => {
        const isOdd = index % 2 !== 0; // reverse card direction

        return (
          <RowCard key={index} {...card} reverseDir={isOdd} className="mt-20" />
        );
      })}
    </section>
  );
};
