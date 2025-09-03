import { lazy, Suspense } from "react";
import Hero from "./components/Hero";

const Shop = lazy(() => import("./components/shop/Shop"));
const Services = lazy(() => import("./components/services/Services"));
const AboutUs = lazy(() => import("./components/AboutUs"));
const Blog = lazy(() => import("./components/Blog"));
const Team = lazy(() => import("./components/team/Team"));
const Contact = lazy(() => import("./components/contact/Contact"));
const Footer = lazy(() => import("./components/footer/Footer"));

function App() {
  return (
    <>
      <Hero />
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            Loading...
          </div>
        }
      >
        <Shop />
        <Services />
        <AboutUs />
        <div className="md:hidden">
          <Blog />
          <Team />
        </div>
        <div className="hidden md:block">
          <Team />
          <Blog />
        </div>
        <Contact />
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
