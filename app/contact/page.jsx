import Header from "../../components/Header";
import ContactForm from "../../components/ContactForm";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Contact CarHub",
  description: "Use the CarHub demonstration contact form.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="inner-page">
        <div className="page-intro narrow-intro">
          <p className="eyebrow">Contact</p>
          <h1>How can we help?</h1>
          <p>
            Fill in this practice form to see a success message. The details
            are not sent or saved.
          </p>
        </div>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
