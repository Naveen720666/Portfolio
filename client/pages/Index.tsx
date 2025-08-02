import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Github, ExternalLink, Download, Code, Briefcase, GraduationCap, User } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gray-900">
              Naveen<span className="text-blue-600">.</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
              <a href="#projects" className="text-gray-700 hover:text-blue-600 transition-colors">Projects</a>
              <a href="#skills" className="text-gray-700 hover:text-blue-600 transition-colors">Skills</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
            </div>
            <a 
              href="mailto:naveensingh720666@gmail.com"
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
            >
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-32 px-6 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 lg:order-1">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  Available for work
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
                  Hello, I'm{" "}
                  <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                    Naveen Singh
                  </span>
                </h1>
                
                <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed">
                  Fresher Software Engineer passionate about full-stack development with React.js and Node.js.
                  I'm eager to learn and contribute to building modern, scalable web applications.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#projects"
                  className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all transform hover:scale-105 font-medium"
                >
                  View My Work
                </a>
                <a 
                  href="mailto:naveensingh720666@gmail.com"
                  className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full hover:bg-gray-50 transition-all font-medium"
                >
                  Get In Touch
                </a>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <a
                  href="https://github.com/Naveensingh720666/Naveen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/checkpoint/challenge/AgF2-aPdMbhdNwAAAZhp0J7MSwmp_Hr3Wvc_ZGuc5VdQPAcEIr-QwmS7QDqbC4L5Vlm6yMy4M9Zi6YaTpjydfQ6tCPfP2Q?ut=2LCFdeT7qB6bU1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href="mailto:naveensingh720666@gmail.com"
                  className="text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <Mail size={24} />
                </a>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={20} />
                  <span>Noida, India</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end lg:order-2">
              <div className="relative">
                <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white relative">
                  <img 
                    src="https://cdn.builder.io/api/v1/assets/e2b7910de116457fb5cdcde17689bb70/9ca2e2af-ed55-4b9f-b9f3-8f074d4188cf-5d1968?format=webp&width=800"
                    alt="Naveen Singh"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
                </div>
                
                {/* Floating elements */}
                <div className="absolute -top-6 -right-6 bg-white shadow-xl rounded-2xl p-4 animate-bounce">
                  <Code className="text-blue-600" size={24} />
                </div>
                
                <div className="absolute -bottom-6 -left-6 bg-white shadow-xl rounded-2xl p-4 animate-pulse">
                  <Briefcase className="text-purple-600" size={24} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">About Me</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              I'm passionate about creating innovative digital solutions that make a real difference. 
              With a strong foundation in modern web technologies, I transform ideas into reality.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">My Journey</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Currently pursuing BCA from Maharishi Dayanand University, I've been learning
                  and building personal projects to strengthen my skills. As a fresher, I'm eager
                  to start my professional journey and apply my knowledge in real-world projects.
                </p>
              </div>
              
              <div className="grid grid-cols-1 gap-6 max-w-md">
                <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                  <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
                  <div className="text-gray-600">Learning Projects</div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <GraduationCap className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">Education</h4>
                    <p className="text-gray-600">BCA - MDU, Rohtak (2022-2025)</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-green-600">60%</span>
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <User className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900">Status</h4>
                    <p className="text-gray-600">Seeking Opportunities</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm text-green-600 font-medium">Fresher</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Learning Projects</h2>
            <p className="text-xl text-gray-600">
              Personal projects I've built while learning and developing my skills
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-white text-2xl font-bold">V</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vikson Website</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                A practice project for pharma product showcase, built while learning React.js and responsive design.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">React.js</span>
                  <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-sm">Tailwind</span>
                </div>
                <a 
                  href="https://vikson.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <div className="group bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-white text-2xl font-bold">T</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Tathagat Platform</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Learning project using MERN stack to build a coaching platform with admin controls and video modules.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">MERN</span>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">MongoDB</span>
                </div>
                <a 
                  href="https://tathagat.satyaka.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 hover:text-purple-700"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>

            <div className="group bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-white text-2xl font-bold">J</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">JBinds Industrial</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Practice project to build a tools catalog with filtering system, learning practical web development.
              </p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">Catalog</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Filter</span>
                </div>
                <a 
                  href="https://jbinds.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-600 hover:text-green-700"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Skills & Technologies</h2>
            <p className="text-xl text-gray-600">
              The tools and technologies I use to bring ideas to life
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Frontend</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700">JavaScript (ES6+)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                  <span className="text-gray-700">React.js</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-700">HTML5</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">CSS3</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                  <span className="text-gray-700">Tailwind CSS</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Backend</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Node.js</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                  <span className="text-gray-700">Express.js</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700">Redux</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Database</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span className="text-gray-700">MongoDB</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-700">Firebase</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <span className="text-gray-700">MySQL</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Tools</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-gray-700">Git</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-gray-800 rounded-full"></div>
                  <span className="text-gray-700">GitHub</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-teal-600 rounded-full"></div>
                  <span className="text-gray-700">Netlify</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">Vite</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-bold mb-8">Ready to Start My Journey</h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            As a fresher, I'm excited to begin my career and contribute to meaningful projects.
            I'm eager to learn, grow, and collaborate with experienced teams.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <a 
              href="mailto:naveensingh720666@gmail.com"
              className="bg-white/10 backdrop-blur p-6 rounded-2xl hover:bg-white/20 transition-all group"
            >
              <Mail className="mx-auto mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm opacity-80">naveensingh720666@gmail.com</p>
            </a>
            
            <a 
              href="tel:+917206667105"
              className="bg-white/10 backdrop-blur p-6 rounded-2xl hover:bg-white/20 transition-all group"
            >
              <Phone className="mx-auto mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-sm opacity-80">+91-7206667105</p>
            </a>
            
            <a
              href="https://github.com/Naveensingh720666/Naveen"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur p-6 rounded-2xl hover:bg-white/20 transition-all group"
            >
              <Github className="mx-auto mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="font-semibold mb-2">GitHub</h3>
              <p className="text-sm opacity-80">@Naveensingh720666/Naveen</p>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="mailto:naveensingh720666@gmail.com"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <Mail size={20} />
              Hire Me as Fresher
            </a>
            <button className="border border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all flex items-center gap-2">
              <Download size={20} />
              Download Resume
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-2xl font-bold mb-4">
            Naveen<span className="text-blue-400">.</span>
          </div>
          <p className="text-gray-400 mb-6">
            Building the future, one line of code at a time.
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/Naveensingh720666/Naveen"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/checkpoint/challenge/AgF2-aPdMbhdNwAAAZhp0J7MSwmp_Hr3Wvc_ZGuc5VdQPAcEIr-QwmS7QDqbC4L5Vlm6yMy4M9Zi6YaTpjydfQ6tCPfP2Q?ut=2LCFdeT7qB6bU1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="mailto:naveensingh720666@gmail.com"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-gray-500 text-sm">
            © 2024 Naveen Singh. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
