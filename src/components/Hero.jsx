import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 section-container">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-xl md:text-2xl text-primary font-medium mb-4">Hi, I am</h2>
          <h1 className="text-5xl md:text-7xl font-bold text-textPrimary mb-6 tracking-tight">
            Manish Yadav
          </h1>
          <h3 className="text-2xl md:text-3xl text-textSecondary font-medium mb-6">
            Full Stack Developer | MERN Stack
          </h3>
          <p className="text-textSecondary text-lg mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed">
            I am a passionate Full Stack Developer with hands-on experience in designing and developing dynamic, scalable, and user-centric web applications.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6">
            <a href="#contact" className="bg-primary hover:bg-primary_dark text-background px-6 md:px-8 py-3 rounded-full font-semibold transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
              Contact Me
            </a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-background px-6 md:px-8 py-3 rounded-full font-semibold transition-all">
              View Resume
            </a>
            <div className="flex gap-4 ml-0 md:ml-2">
              <a href="https://github.com/manishyadav02" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface border border-surface hover:border-primary text-textSecondary hover:text-primary rounded-full transition-all">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/manish-yadav-5889a234a/" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface border border-surface hover:border-primary text-textSecondary hover:text-primary rounded-full transition-all">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-surface overflow-hidden hover:border-primary transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] p-2 group">
            <div className="w-full h-full rounded-full bg-surface overflow-hidden flex items-center justify-center border border-surface relative">
              {/* Add user's image, for now using a placeholder */}
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-all duration-500 z-10 rounded-full"></div>
              <img src="/hero1.png" alt="Manish Yadav" className=" w-full h-full object-cover object-top rounded-full filter grayscale group-hover:grayscale-0 transition-all duration-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
