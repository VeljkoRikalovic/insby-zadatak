import Container from "../Container";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

function Contact() {
  return (
    <div className="border-b-1 border-gray-300/50">
      <Container title="Get in touch" dark="true">
        <div className="bg-[#101828] flex justify-evenly items-center flex-col gap-24 xl:flex-row w-full">
          <ContactForm />
          <ContactInfo />
        </div>
      </Container>
    </div>
  );
}

export default Contact;
