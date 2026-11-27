import Header from "@/components/Header";
import Beneficios from "@/components/Beneficios";
import Instrumentos from "@/components/Instrumentos";
import Precos from "@/components/Precos";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Beneficios />
      <Instrumentos />
      <Precos />
      <Footer />
    </main>
  );
}
