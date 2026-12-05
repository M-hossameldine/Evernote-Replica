import FooterColumn from './footer-column';
import FooterInfoRow from './footer-info-row';

import { FooterData } from '../_constants/footer.consts';
import HorizontalLogo from '@/assets/images/logo/horizontal-logo.svg';

type FooterProps = { className: string };

export const Footer = (props: FooterProps): React.ReactElement => {
  const footerClasses = `pb-20 ${props.className} `;

  return (
    <footer className={footerClasses}>
      {/* logo */}
      <div className="mb-14 border-b-2 border-black pb-14">
        <img
          className="w-[9rem] sm:w-auto"
          src={HorizontalLogo}
          alt="Evernote Logo"
        />
      </div>

      {/* Footer Columns */}
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-6">
        {FooterData.map((col, index) => (
          <FooterColumn
            key={index + col.colTitle}
            title={col.colTitle}
            featuresData={col.colFeatures}
          />
        ))}
      </ul>

      <FooterInfoRow />
    </footer>
  );
};

export default Footer;
