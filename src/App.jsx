import React from "react";
import NavBar from "./components/NavBar";
import Hero from "./sections/Hero";
import PopularProducts from "./sections/PopularProducts";
import SuperQuality from "./sections/SuperQuality";
import Services from "./sections/Services";
import SpecialOffers from "./sections/SpecialOffers";
import CustomerReviews from "./sections/CustomerReviews";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const App = () => {
  return (
    <main className="relative">
      <NavBar />
      <section className="xl-padding-l wide-padding-r padding-b">
        <Hero />
      </section>

      <section className="padding">
        <PopularProducts />
      </section>

      <section className="padding">
        <SuperQuality />
      </section>

      <section className="padding">
        <Services />
      </section>

      <section className="padding">
        <SpecialOffers />
      </section>

      <section className="padding">
        <CustomerReviews />
      </section>

      <section className="padding">
        <Contact />
      </section>

      <Footer />
    </main>
  );
};

export default App;
