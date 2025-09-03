import Logo from "../logo/Logo";
import Copyright from "./Copyright";
import { footerLinks } from "./footerLinks";
import Newsletter from "./Newsletter";

function Footer() {
  return (
    <footer className="bg-[#101828] text-gray-300 py-12 px-4 md:px-8 lg:px-16">
      <Newsletter />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 my-12">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-4 text-white mb-4 text-2xl font-bold">
            <span>
              <Logo />
            </span>{" "}
            Paws n' Play
          </div>
          <p className="text-sm text-gray-400">
            Where wagging tails and purring hearts reign supreme!
          </p>
        </div>
        {footerLinks.map((section, index) => (
          <div key={index}>
            <h4 className="font-semibold text-white mb-4">{section.title}</h4>
            <ul className="space-y-2 text-sm text-white/80">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <hr className="border-t border-[#CECECE80] mb-6" />
      <Copyright />
    </footer>
  );
}

export default Footer;
