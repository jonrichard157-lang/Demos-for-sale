import { clinica } from './config/clinica';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { Specialties } from './components/Specialties';
import { Dentists } from './components/Dentists';
import { Testimonials } from './components/Testimonials';
import { FirstVisit } from './components/FirstVisit';
import { Location } from './components/Location';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-vinho-escuro focus:px-5 focus:py-3 focus:text-creme">{clinica.textos.geral.pularConteudo}</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <TrustBar />
        <Specialties />
        <Dentists />
        <Testimonials />
        <FirstVisit />
        <Location />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
