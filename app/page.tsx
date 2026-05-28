import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {

  return (
    <main>

      <Navbar />

      <Hero />

      <Categories />

      <Stats />

      <About />

      <Testimonials />

      <Gallery />

      <Contact />

      <Footer />

    </main>
  );
}