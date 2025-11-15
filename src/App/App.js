import { React } from "react";
import Header from "../Components/Header";
import Home from "../Components/Home";
import Results from "../Components/Results";
import TradeHistory from "../Components/TradeHistory";
import About from "../Components/About/About";
import Tariffs from "../Components/Tariffs/Tariffs";
import Faq from "../Components/ProductFAQ";
import Footer from "../Components/Footer/Footer";

export function App() {
  return (
    <main>
      <Header />
      <Home />
      <Results />
      <TradeHistory />
      <About />
      <Tariffs />
      <Faq />
      <Footer />
    </main>
  );
}
