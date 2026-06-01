import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import Workshop from "./components/Workshop";
import Footer from "./components/Footer";

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <>
      <Navbar theme={theme} onThemeToggle={handleThemeToggle} />
      <main>
        <Hero />
        <About />
        <Programs />
        <Workshop />

        <section id="partnership" className="section final-cta">
          <div className="container cta-panel">
            <p className="eyebrow">Partnership</p>
            <h2>Let&apos;s Build the Next Generation of Musicians</h2>
            <a className="btn btn-primary" href="mailto:codettamusicgh@gmail.com">
              Start Partnership
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
