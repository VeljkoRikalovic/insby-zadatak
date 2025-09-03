function Newsletter() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between mb-12">
      <div className="text-center md:text-left gap-4 mb-6 md:mb-0">
        <h3 className="text-xl font-semibold text-white mb-2">
          Join our newsletter
        </h3>
        <p className="text-sm">
          Be the first to receive latest updates on promo, sales and offers
        </p>
      </div>
      <div className="flex flex-col sm:flex-row w-full md:w-auto">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full sm:w-64 p-3 bg-gray-200/90 text-white placeholder-gray-400 rounded-md outline-none focus:ring-2 focus:ring-white mb-2 sm:mb-0 sm:mr-2"
        />
        <button className="w-full sm:w-auto p-3 bg-white text-[#101828] font-semibold rounded-md hover:bg-gray-200 transition-colors duration-300">
          Subscribe
        </button>
      </div>
    </div>
  );
}

export default Newsletter;
