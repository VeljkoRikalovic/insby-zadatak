import { contactData } from "./ContactInfoData";

function ContactInfo() {
  return (
    <div className="order-1 xl:order-2 flex-1 md:space-y-10">
      <div className="grid grid-cols-2 gap-y-10 gap-x-4 sm:gap-x-10">
        {contactData.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-start gap-3 space-x-4"
          >
            <div className="text-2xl">{item.icon}</div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-gray-400 text-sm">{item.description}</p>
            <a href="#" className="text-white hover:underline text-sm">
              {item.contact}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContactInfo;
