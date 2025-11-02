import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Downloads from '@/components/Downloads';
import Features from '@/components/Features';
import Contributors from '@/components/Contributors';
import GlobalUsers from '@/components/GlobalUsers';
import Organizations from '@/components/Organizations';
import Footer from '@/components/Footer';
import Loading from '@/components/Loading';

export default function Home() {
  return (
    <>
      <Loading />
      <div className="min-h-screen bg-black text-white flex flex-col gap-20">
        <Navigation />
        <main className="flex flex-col gap-20">
          <Hero />
          <About />
          <Downloads />
          <Features />
          <Contributors />
          <GlobalUsers />
          <Organizations />
        </main>
        <Footer />
      </div>
    </>
  );
}
