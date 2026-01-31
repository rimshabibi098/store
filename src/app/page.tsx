import Image from "next/image";

export default function Page() {
  return (
    <main className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white min-h-screen">
      
      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur bg-white/70 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">Rimsha.dev</h1>
          <div className="space-x-6 text-sm font-medium">
            <a href="#home" className="hover:text-sky-500">Home</a>
            <a href="#about" className="hover:text-sky-500">About</a>
            <a href="#services" className="hover:text-sky-500">Services</a>
            <a href="#skills" className="hover:text-sky-500">Skills</a>
          </div>
        </div>
      </nav>

      {/* ================= HOME ================= */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
          
          {/* Text */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Hi, I’m <span className="text-sky-500">Rimsha Sher</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              AI Automation Developer building intelligent systems, 
              smart workflows, and modern web solutions.
            </p>
            <button className="px-6 py-3 bg-sky-500 text-white rounded-xl shadow-lg hover:scale-105 transition">
              Contact Me
            </button>
          </div>

          {/* 3D Image Card */}
          <div className="flex justify-center">
            <div className="group perspective">
              <div className="relative w-64 h-80 rounded-2xl overflow-hidden shadow-2xl 
                              transition-transform duration-500 
                              group-hover:rotate-y-12 group-hover:-rotate-x-6">
                <Image
                  src="/rumaisa.jpeg"
                  alt="Rimsha Sher"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-3xl font-bold">About Me</h3>
          <p className="text-slate-600 dark:text-slate-300">
            I specialize in AI automation, workflow optimization, and
            building scalable digital solutions. My goal is to help
            businesses save time and grow using smart technology.
          </p>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="py-24 px-6 bg-slate-100 dark:bg-slate-800">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Services</h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              "AI Automation",
              "Web Development",
              "Workflow Optimization",
            ].map((service) => (
              <div
                key={service}
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-lg
                           transition transform hover:-translate-y-2 hover:rotate-1"
              >
                <h4 className="font-semibold text-xl mb-2">{service}</h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  High-quality solutions tailored for performance and scalability.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-10">Skills</h3>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "AI Automation",
              "APIs",
              "No-Code Tools",
            ].map((skill) => (
              <span
                key={skill}
                className="px-5 py-2 rounded-full bg-sky-100 dark:bg-sky-900 
                           text-sky-600 dark:text-sky-300 
                           hover:scale-110 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
