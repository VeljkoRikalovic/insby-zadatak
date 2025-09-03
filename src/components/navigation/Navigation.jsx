import { useState } from "react";
import DropdownMenu from "./DropdownMenu";
import MobileMenu from "./MobileMenu";
import { menuData } from "./menuData";
import Logo from "../logo/Logo";

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  return (
    <div className="absolute top-0 left-0 right-0 z-10 flex justify-between px-2 md:px-8 xl:px-32 py-6">
      <div className="flex items-center gap-18">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="text-white font-semibold text-lg">Paws n' Play</span>
        </div>
        <ul className="hidden lg:flex items-center gap-8 tracking-[2px]">
          <DropdownMenu
            title={menuData.shop.title}
            items={menuData.shop.items}
            isOpen={shopDropdownOpen}
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          />
          <DropdownMenu
            title={menuData.services.title}
            items={menuData.services.items}
            isOpen={servicesDropdownOpen}
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          />
          {menuData.regular.map((item, index) => (
            <li key={index}>
              <a
                href={item.href}
                className="text-white hover:text-blue-200 transition-colors"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button className="hidden lg:block bg-white text-[#101828] px-6 py-2 rounded-full font-bold hover:bg-blue-200 transition-colors w-full sm:w-40 tracking-[0.5px]">
        Get Started
      </button>
      <button
        className="lg:hidden flex flex-col gap-1 w-6 h-6 justify-center"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span
          className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
            isMenuOpen ? "rotate-45 translate-y-1.5" : ""
          }`}
        ></span>
        <span
          className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
            isMenuOpen ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`block h-0.5 bg-white transition-all duration-300 ${
            isMenuOpen ? "-rotate-45 -translate-y-1.5 " : "w-3 self-end"
          }`}
        ></span>
      </button>
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
}

export default Navigation;
