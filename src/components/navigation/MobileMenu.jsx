import { useState } from "react";
import { menuData } from "./menuData";

function MobileMenu({ isOpen, onClose }) {
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  if (!isOpen) return null;

  const MobileDropdown = ({ title, items, isDropdownOpen, toggleDropdown }) => (
    <li className="border-b border-sky-700/50">
      <button
        className="w-full flex items-center justify-between px-6 py-4 text-white hover:bg-blue-700/50 transition-all duration-200 font-medium"
        onClick={toggleDropdown}
      >
        {title}
        <svg
          className={`w-5 h-5 transition-transform duration-300 ${
            isDropdownOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isDropdownOpen && (
        <ul className="bg-sky-800/80 backdrop-blur-sm">
          {items.map((item, index) => (
            <li
              key={index}
              className="border-b border-sky-600/30 last:border-b-0"
            >
              <a
                href={item.href}
                className="block px-10 py-3 text-blue-100 hover:bg-blue-600/50 hover:text-white transition-all duration-200 text-sm font-light"
                onClick={onClose}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );

  return (
    <div className="lg:hidden absolute top-full left-0 right-0 bg-gradient-to-r from-[#101828] to-[#233250] shadow-2xl">
      <ul className="flex flex-col">
        <MobileDropdown
          title={menuData.shop.title}
          items={menuData.shop.items}
          isDropdownOpen={mobileShopOpen}
          toggleDropdown={() => setMobileShopOpen(!mobileShopOpen)}
        />

        <MobileDropdown
          title={menuData.services.title}
          items={menuData.services.items}
          isDropdownOpen={mobileServicesOpen}
          toggleDropdown={() => setMobileServicesOpen(!mobileServicesOpen)}
        />

        {menuData.regular.map((item, index) => (
          <li key={index} className="border-b border-sky-700/50">
            <a
              href={item.href}
              className="block px-6 py-4 text-white hover:bg-blue-700/50 transition-all duration-200 font-medium"
              onClick={onClose}
            >
              {item.name}
            </a>
          </li>
        ))}

        <li className="border-b border-sky-600/30 p-6">
          <button className="w-full bg-white text-[#101828] px-6 py-3 rounded-full font-semibold hover:bg-blue-50 hover:scale-105 transition-all duration-200 shadow-lg">
            Get Started
          </button>
        </li>
      </ul>
    </div>
  );
}

export default MobileMenu;
