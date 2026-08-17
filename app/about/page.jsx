import Header from "../../components/Header";
import About from "../../components/About";
import Footer from "../../components/Footer";

export const metadata = {
  title: "About CarHub",
  description: "Learn how the CarHub demonstration website works.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="inner-page">
        <div className="page-intro">
          <p className="eyebrow">About the project</p>
          <h1>A simple way to explore premium cars.</h1>
          <p>
            CarHub is a beginner-friendly learning project. It displays a car
            catalogue and demonstrates how React components, state, props, and
            forms work together.
          </p>
        </div>
        <About />
      </main>
      <Footer />
    </>
  );
}
