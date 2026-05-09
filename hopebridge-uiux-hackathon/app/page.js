import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Programs from "../components/Programs";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Stats />
      <Programs />
      <Testimonials />
    </main>
  );
}