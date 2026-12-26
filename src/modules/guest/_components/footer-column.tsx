import { Link } from 'react-router-dom';

interface FooterColumnProps {
  title: string;
  featuresData: { text: string; route: string }[];
  className?: string;
}

export const FooterColumn = (props: FooterColumnProps): React.ReactElement => {
  const { featuresData, title } = props;

  return (
    <li className="mb-10 sm:text-sm">
      <h3 className="mb-6 font-bold uppercase">{title}</h3>
      <ul className="flex flex-col items-start">
        {featuresData.map((feature, index) => (
          <li key={index + feature.text}>
            <Link
              to={feature.route}
              className="mb-6 block hover:text-green-600"
            >
              {feature.text}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
};

export default FooterColumn;
