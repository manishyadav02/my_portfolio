const About = () => {
  return (
    <section id="about" className="section-container bg-surface/30">
      <h2 className="section-title">About Me</h2>
      <div className="max-w-6xl mx-auto bg-surface p-8 md:p-12 rounded-2xl shadow-xl border border-surface/50 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/3 flex justify-center">
          <div className="relative w-64 h-64 md:w-full md:h-80 rounded-2xl border-4 border-surface overflow-hidden hover:border-primary transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] p-2 group">
            <div className="w-full h-full rounded-2xl bg-surface overflow-hidden flex items-center justify-center border border-surface relative">
              <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-all duration-500 z-10 rounded-2xl"></div>
              <img src="/hero2.png" alt="About Manish" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 rounded-xl" />
            </div>
          </div>
        </div>
        <div className="w-full md:w-2/3">
          <p className="text-textSecondary text-lg leading-relaxed mb-6">
            Full Stack Developer with hands-on experience in designing and developing dynamic, scalable, and user-centric web applications. Proficient in MongoDB, Express.js, React.js, and Node.js (MERN Stack), with expertise in RESTful API design, JWT-based authentication, Role-Based Access Control (RBAC), responsive UI/UX development, Redux Toolkit state management, and deployment of production-ready applications.
          </p>
          <p className="text-textSecondary text-lg leading-relaxed mb-8">
            Strong problem-solving skills with experience in Agile development workflows and OOP principles. I am passionate about learning new technologies and bringing ideas to life through elegant and efficient code.
          </p>
          <a href="/resume.pdf" download="Manish_Yadav_Resume.pdf" className="inline-block bg-primary hover:bg-primary_dark text-background px-8 py-3 rounded-full font-semibold transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
