import Navbar from './components/layout/Navbar';
import Hero from './sections/Hero/Hero';
import Trending from './sections/Trending/Trending';
import TopSelling from './sections/TopSelling/TopSelling';
import Reviews from './sections/Reviews/Reviews';
import O2Section from './sections/O2Section/O2Section';
import Footer from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#080d09] text-white flex flex-col relative selection:bg-accent-green selection:text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 flex flex-col">
        <Hero />
        <Trending />
        <TopSelling />
        <Reviews />
        <O2Section />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
