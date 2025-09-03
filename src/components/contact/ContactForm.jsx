function ContactForm() {
  return (
    <form className="order-2 xl:order-1 p-16 rounded-2xl space-y-6 bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col">
          <label
            htmlFor="firstName"
            className="text-sm text-[#101828] font-medium mb-1"
          >
            First name
          </label>
          <input
            type="text"
            id="firstName"
            placeholder="First name"
            className=" border border-gray-600/30 text-[#101828] rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#101828]"
          />
        </div>
        <div className="flex flex-col">
          <label
            htmlFor="lastName"
            className="text-sm font-medium mb-1 text-[#101828]"
          >
            Last name
          </label>
          <input
            type="text"
            id="lastName"
            placeholder="Last name"
            className=" border border-gray-600/30 text-[#101828] rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#101828]"
          />
        </div>
      </div>
      <div className="flex flex-col">
        <label
          htmlFor="email"
          className="text-sm font-medium mb-1 text-[#101828]"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="you@company.com"
          className=" border border-gray-600/30 text-[#101828] rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#101828]"
        />
      </div>
      <div className="flex flex-col">
        <label
          htmlFor="message"
          className="text-sm font-medium mb-1 text-[#101828]"
        >
          Message
        </label>
        <textarea
          id="message"
          rows="4"
          className=" border border-gray-600/30 text-[#101828] rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#101828]"
        ></textarea>
      </div>
      <div className="flex items-center">
        <input
          type="checkbox"
          id="privacyPolicy"
          className="h-4 w-4 rounded accent-white border-gray-600/30 bg-white focus:ring-[#101828]"
        />
        <label
          htmlFor="privacyPolicy"
          className="ml-2 text-sm text-[#101828]/60"
        >
          You agree to our friendly{" "}
          <a href="#" className="underline hover:text-blue-500">
            privacy policy
          </a>
        </label>
      </div>
      <button className="bg-gradient-to-r from-[#101828] to-[#233250] text-white px-4 md:px-6 py-2 md:py-3 rounded-xl hover:scale-105 transition-all w-full tracking-[0.5px] font-semibold">
        Send message
      </button>
    </form>
  );
}

export default ContactForm;
