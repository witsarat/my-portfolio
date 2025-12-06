import Navbar from '@/components/Navbar';
import Hero from '@/hero';
import Projects from '@/Projects';
import Contact from '@/Contact';
import Footer from '@/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <Hero 
        name="[ชื่อของคุณ]" 
        role="Frontend Developer" 
      />

      <Projects />
      
      <Contact />
      
      <Footer />
      
    </main>
  );
}