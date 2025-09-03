function TabNavigation({ tabs, activeTab, onTabChange }) {
  return (
    <div className="flex flex-wrap justify-center md:gap-4 space-x-2">
      {tabs.map((tab) => {
        return (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`py-2 px-2 md:px-8 font-semibold rounded-lg text-sm transition-colors duration-200
            ${
              tab === activeTab
                ? "bg-gradient-to-r from-[#101828] to-[#233250] text-white"
                : "bg-transparent text-gray-600 hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}

export default TabNavigation;
