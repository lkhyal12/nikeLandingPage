import { copyrightSign } from "../assets/icons";
import { footerLogo } from "../assets/images";
import { footerLinks, socialMedia } from "../constants/constants";
const Footer = () => {
  return (
    <footer className="min-w-full w-full bg-black p-10">
      <div className="flex justify-between items-start gap-20 flex-wrap max-lg:flex-col">
        <div className="flex flex-col items-start">
          <a href="/">
            <img src={footerLogo} alt="footer logo" className="w-28" />
          </a>
          <p className="mt-6 text-base leading-7 font-medium text-gray-400 sm:max-w-sm">
            Get shoes ready for the new term at your nearest Nike store. Find
            Your perfect Size In Store. Get Rewards
          </p>

          <div className="flex items-center gap-5">
            {socialMedia.map((icon) => {
              return (
                <div
                  key={icon.alt}
                  className="flex items-center justify-center mt-8 bg-white rounded-full p-2"
                >
                  <img src={icon.src} alt={icon.alt} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex-1 flex justify-between lg-gap-10 gap-20 flex-wrap">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-medium text-2xl leading-normal text-white mb-6">
                {section.title}
              </h4>

              <ul>
                {section.links.map((link) => (
                  <li
                    className="mt-3 font-medium text-base leading-normal text-white hover:text-slate-gray"
                    key={link.name}
                  >
                    <a href={link.link}>{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between text-white mt-24 max-sm:flex-col max-sm:items-center ">
        <div className="flex-1 flex justify-start items-center gap-2 font-medium cursor-pointer">
          <img
            src={copyrightSign}
            alt="copyright sign"
            className="w-5 h-5 rounded-full mt-0"
          />
          <p>Copyright. All rights reserved.</p>
        </div>
        <p className="font-medium cursor-pointer">Terms & Conditions</p>
      </div>
    </footer>
  );
};

export default Footer;
