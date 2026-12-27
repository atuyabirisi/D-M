import ContactHeading from "../components/contact/ContactHeading";
import ContactLocation from "../components/contact/ContactLocation";
import ContactForm from "../components/contact/ContactForm";
import ContactDetails from "../components/contact/ContactDetails";

function Contact() {
  return (
    <>
      <ContactHeading />
      <ContactLocation />
      <ContactDetails />
      <ContactForm />
    </>
  );
}

export default Contact;
