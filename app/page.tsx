import Calculator from "@/components/Calculator";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import QuickAccess from "@/components/QuickAccess";

export const metadata = {
  title: "Perfume Elixir — Viral Summer Mix Calculator & Compositions",
  description: "55+ viral 3-oil summer perfume mixes with batch calculator for any size. 15:5:30 formula (15ml oil + 5ml DPG + 30ml alcohol). All perfume numbers from your inventory.",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <QuickAccess />
      <Calculator />
      <Footer />
    </main>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-20 py-8 px-6 text-center text-gray-500 text-sm">
      <p>Perfume Elixir — Viral Summer Mixes & Calculator</p>
      <p className="mt-1">All perfume numbers reference the JOURYVEL PARFUM DATABASE</p>
      <p className="mt-2">Formula: 15ml oil + 5ml DPG + 30ml alcohol = 50ml Elixir Parfum</p>
    </footer>
  );
}
