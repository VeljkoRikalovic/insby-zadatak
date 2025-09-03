function ServiceModal({ service, isVisible }) {
  if (!isVisible || !service) return null;

  return (
    <div className="absolute z-20 w-full h-full inset-0 bg-[#1018288A]/95 flex flex-col justify-center gap-0 xl:gap-4 items-center rounded-lg opacity-100 transition-opacity p-2 md:p-8">
      <h3 className="text-white text-lg xl:text-5xl font-bold text-center">
        {service.alt}
      </h3>
      <p className="text-white text-xs 2xl:text-lg text-center lg:px-2 opacity-90 leading-tight xl:leading-relaxed">
        {service.description}
      </p>
      <button className="bg-gradient-to-r from-[#101828] to-[#233250] text-white px-2 md:px-6 sm:py-2 md:py-3 rounded-xl hover:scale-105 transition-all w-full sm:w-auto tracking-[0.5px] font-semibold">
        Learn More
      </button>
    </div>
  );
}

export default ServiceModal;
