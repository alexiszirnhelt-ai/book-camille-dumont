import { useState } from "react";
import { type PageId } from "./page";
import Navbar from "./components/Navbar";
import Cover from "./pages/Cover";
import Profil from "./pages/Profil";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";

function App() {
  const [current, setCurrent] = useState<PageId>("cover");

  return (
    <div className="min-h-screen">
      <Navbar current={current} onNavigate={setCurrent} />

      <main key={current} className="animate-page-in">
        {current === "cover" && <Cover />}
        {current === "profil" && <Profil />}
        {current === "portfolio" && <Portfolio />}
        {current === "contact" && <Contact />}
      </main>
    </div>
  );
}

export default App;
