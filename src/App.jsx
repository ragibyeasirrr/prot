import r from "./assets/r.jpg";
export default function App() {
  const skills = [
    { name: "C", icon: "💻" },
    { name: "C++", icon: "⚡" },
    { name: "DSA with C++", icon: "🧠" },
    { name: "Python OOP", icon: "🐍" },
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "Tailwind CSS", icon: "💨" },
    { name: "Bootstrap", icon: "🅱️" },
    { name: "Git", icon: "🔧" },
    { name: "GitHub", icon: "🚀" },
    { name: "Django", icon: "🧩" },
    { name: "ReactJS", icon: "⚛️" },
  ];

  const projects = [
    {
      title: "Hotel Booking System",
      type: "Full Stack Project",
      description:
        "A complete hotel booking system with room management, booking features, and user-friendly interface.",
      tech: "React, Tailwind CSS, Django",
      github: "https://github.com/ragibyeasirrr/full-stack",
      demo: "https://full-stack-bxlh.vercel.app/",
    },
    {
      title: "Authentication System",
      type: "Backend Project",
      description:
        "Secure authentication system with user login, registration, and validation using Django.",
      tech: "Python, Django",
      github: "https://github.com/ragibyeasirrr/final",
      demo: "https://final-dusky-seven.vercel.app/",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-800 sticky top-0 bg-black/90 backdrop-blur z-50">
        <h1 className="text-2xl font-bold">Ragib Yeasir</h1>

        <div className="hidden md:flex gap-6 text-gray-300">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#skills" className="hover:text-white transition">Skills</a>
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 text-center">
       <img
  src={r}
  alt="Ragib Yeasir"
  className="w-40 h-40 mx-auto rounded-full border-4 border-gray-700 object-cover hover:scale-105 transition duration-300"
/>

        <h1 className="text-4xl md:text-6xl font-bold mt-8">
          Full Stack Developer
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Passionate Full Stack Developer focused on building real-world projects
          using React, Django, and strong problem-solving with DSA in C++.
        </p>

        <div className="flex gap-4 justify-center mt-8">
          <a className="bg-white text-black px-6 py-3 rounded-xl hover:scale-105 transition" href="#projects">
            View Projects
          </a>
          <a className="border border-gray-600 px-6 py-3 rounded-xl hover:scale-105 transition" href="#contact">
            Contact Me
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 md:px-20 py-20">
        <h2 className="text-3xl font-bold mb-6">About</h2>

        <div className="bg-gray-900 p-8 rounded-2xl leading-relaxed hover:shadow-lg transition">
          I am a passionate Full Stack Developer with strong skills in
          C, C++, Python (OOP), and Data Structures & Algorithms.
          I enjoy solving complex problems and continuously exploring new technologies.
          <br /><br />
          I have hands-on experience in building real-life projects using
          ReactJS, Django, Tailwind CSS, and Bootstrap.
          My focus is to become a strong software engineer by improving
          problem-solving skills and building impactful projects.
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 md:px-20 py-20">
        <h2 className="text-3xl font-bold mb-8">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((s, i) => (
            <div
              key={i}
              className="bg-gray-900 p-6 rounded-xl text-center hover:scale-105 transition duration-300"
            >
              <div className="text-3xl">{s.icon}</div>
              <p className="mt-2">{s.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 md:px-20 py-20">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition duration-300"
            >
              <span className="text-sm text-green-400">{p.type}</span>

              <h3 className="text-xl font-bold mt-2">{p.title}</h3>

              <p className="text-gray-400 mt-2">{p.description}</p>

              <p className="text-sm mt-3 text-gray-500">
                Tech: {p.tech}
              </p>

              <div className="flex gap-4 mt-4">
                <a
                  href={p.github}
                  className="px-4 py-2 bg-white text-black rounded-lg text-sm hover:scale-105 transition"
                >
                  GitHub
                </a>
                <a
                  href={p.demo}
                  className="px-4 py-2 border border-gray-600 rounded-lg text-sm hover:scale-105 transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
<section id="contact" className="px-8 md:px-20 py-20">
  <h2 className="text-3xl font-bold mb-6">Contact</h2>

  <div className="bg-gray-900 p-8 rounded-2xl hover:shadow-lg transition space-y-3">
    
    <p>
      Email:{" "}
     
      
 ragib0072020@gmail.com

    </p>

    <p>
      GitHub:{" "}
      <a
        href="https://github.com/ragibyeasirrr"
        target="_blank"
        rel="noreferrer"
        className="text-blue-400 hover:underline"
      >
        github.com/ragibyeasirrr
      </a>
    </p>

    <p>
      LinkedIn:{" "}
      <a
        href="https://www.linkedin.com/in/ragib-yeasir-711574402/"
        target="_blank"
        rel="noreferrer"
        className="text-blue-400 hover:underline"
      >
        linkedin.com/in/ragib-yeasir
      </a>
    </p>

  </div>
</section>

     
      <footer className="border-t border-gray-800 text-center py-10 text-gray-500">
        <p>© 2026 Ragib Yeasir. All Rights Reserved.</p>
        <p className="text-sm mt-2">
          Built with React ⚛️ & Tailwind CSS 💨
        </p>
      </footer>
    </div>
  );
}