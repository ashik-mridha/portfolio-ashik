import About from "@/components/About";
import Contact from "@/components/Contact";
import CoreExpertise from "@/components/CoreExpertise";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    
    <div className="relative flex flex-col flex-1 w-full items-center justify-center">

      {/* Background Dots Pattern */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(120,120,255,.5) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* 1. Home / About Section */}
      <section id="home" className="w-full flex justify-center">
        <section id="about" className="w-full flex justify-center">
          <About />
        </section>
      </section>

      {/* 2. Core Expertise Section */}
      <section id="expertise" className="w-full flex justify-center">
        <CoreExpertise />
      </section>

      {/* 3. Skills Section */}
      <section id="skills" className="w-full flex justify-center">
        <Skills />
      </section>

      {/* 4. Projects Section */}
      <section id="projects" className="w-full flex justify-center">
        <Projects />
      </section>

      {/* 5. Contact Section */}
      <section id="contact" className="w-full flex justify-center">
        <Contact />
      </section>

    </div>
  );
}