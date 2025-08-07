import  { useState, useEffect } from 'react';
import  { Download, Mail, Phone, Code, Globe, MessageCircle } from 'lucide-react'; 
import profile from '../src/assests/profile.jpg';
function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'tech', 'projects', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const projects = [
    {
      name: "E-Commerce Platform",
      description: "Full-stack online store with payment integration and admin dashboard.",
      tech: ["React", "Node.js", "MySQL"],
      live: "#",
      code: "#"
    },
    {
      name: "Unity RPG Game",
      description: "2D role-playing game with quest system and character progression.",
      tech: ["Unity", "C#"],
      live: "#",
      code: "#"
    },
    {
      name: "sybot ai chatbot",
      description: "Collaborative project made with sycom team real-time chatbot.",
      tech: [""],
      live: "sybotai.it.com",
      code: "#"
    }
  ];

  const techStack = {
    Frontend: ["React", "Tailwind CSS", "HTML5", "CSS3", "JavaScript (ES6+)"],
    Backend: ["Node.js", "Express.js", "REST APIs"],
    Databases: ["MySQL", "PlanetScale", "SQLite"],
    Tools: ["Git", "GitHub", "Vercel", "Postman", "Figma"],
    "Game Dev": ["Unity", "C#"]
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="font-bold text-xl text-gray-900">Nshuti Moise</div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Tech Stack', 'Projects', 'Resume', 'Contact'].map((item) => {
                const sectionId = item.toLowerCase().replace(' ', '');
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId === 'techstack' ? 'tech' : sectionId)}
                    className={`font-medium transition-colors duration-200 ${
                      activeSection === (sectionId === 'techstack' ? 'tech' : sectionId)
                        ? 'text-gray-900'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between section-fade">
          {/* Left Column - Text Content */}
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0 md:pr-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Hi, I'm Nshuti Moise
            </h1>
            <h2 className="text-2xl md:text-3xl font-light text-gray-600 mb-8">
              CEO & Founder of <a href="https://sycomindustry-ten.vercel.app" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Sycom industry</a><br />
              Software Developer 
            </h2>
            <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto md:mx-0">
              I craft software and games that are fast, meaningful, and intuitive.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-gray-900 text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                View Resume
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-200 font-medium flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Contact Me
              </button>
            </div>
          </div>
          
          {/* Right Column - Professional Headshot */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={profile}
              alt="Nshuti Moise - Professional Headshot"
              className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover shadow-xl border-4 border-white"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 border-t border-gray-200">
        <div className="max-w-4xl mx-auto section-fade">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                I'm a passionate Software Developer and Game Designer from Rwanda, dedicated to creating digital experiences that make a difference. With expertise in modern web technologies and game development, I bring ideas to life through clean, efficient code.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                My journey spans from building robust web applications to crafting engaging game experiences. I believe in the power of technology to solve real-world problems and create lasting impact.
              </p>
              <blockquote className="text-xl font-medium text-gray-800 italic border-l-4 border-gray-300 pl-4">
                "I believe in building things that matter, and that last."
              </blockquote>
            </div>
            <div className="relative">
              <img
                src={profile}
                alt="Professional developer workspace"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="tech" className="py-20 px-6 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto section-fade">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Tech Stack</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(techStack).map(([category, technologies]) => (
              <div key={category} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto section-fade">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200"
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={project.live}
                      className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200 text-sm font-medium"
                    >
                      <Globe className="w-4 h-4" />
                      Live
                    </a>
                    <a
                      href={project.code}
                      className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium"
                    >
                      <Code className="w-4 h-4" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20 px-6 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center section-fade">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Resume</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Download my complete resume to learn more about my experience, education, and professional journey.
          </p>
          <button className="bg-gray-900 text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium flex items-center justify-center gap-2 mx-auto">
            <Download className="w-5 h-5" />
            Download Resume PDF
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center section-fade">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Get In Touch</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <a
              href="mailto:mosesnshuti711@gmail.com"
              className="flex items-center justify-center gap-3 bg-white border-2 border-gray-200 p-6 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all duration-200"
            >
              <Mail className="w-6 h-6 text-gray-600" />
              <span className="font-medium text-gray-800">mosesnshuti711@gmail.com</span>
            </a>
            <a
              href="tel:+250782858703"
              className="flex items-center justify-center gap-3 bg-white border-2 border-gray-200 p-6 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all duration-200"
            >
              <Phone className="w-6 h-6 text-gray-600" />
              <span className="font-medium text-gray-800">+250 782 858 703</span>
            </a>
          </div>
          <div className="mt-8">
            <a
              href="https://wa.me/250782858703"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 Nshuti Moise. Built with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
 