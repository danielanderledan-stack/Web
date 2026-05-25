import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PhoneBar from "./components/PhoneBar";
import QuoteForm from "./components/QuoteForm";
import Services from "./components/Services";
import Work from "./components/Work";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PhoneBar />
        <QuoteForm />
        <Services />
        <Work />
      </main>
      <Footer />
    </>
  );
}
