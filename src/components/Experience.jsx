const Experience = () => {
  const experiences = [
    {
      role: "Full Stack Web Development Intern",
      company: "Unified Mentor, Gurugram, India",
      date: "May 2025 – Jul 2025",
      points: [
        "Built ResumeBuilder — a full-stack platform enabling users to create and manage professional resumes using smart templates, reducing resume-building time by ~80%.",
        "Developed RESTful APIs using Node.js and Express.js for resume data management, user authentication, and template rendering with MongoDB as the database.",
        "Built responsive React.js frontend with Tailwind CSS, ensuring seamless user experience across devices."
      ]
    },
    {
      role: "Full Stack Intern",
      company: "Upflairs Pvt. Ltd, Jaipur, Rajasthan",
      date: "May 2024 – Jun 2024",
      points: [
        "Collaborated with a cross-functional Agile team to redesign an educational website using HTML, CSS, and JavaScript, improving UI/UX and responsiveness.",
        "Contributed to frontend component development and ensured cross-browser compatibility and mobile-first responsive design."
      ]
    }
  ];

  return (
    <section id="experience" className="section-container bg-surface/30">
      <h2 className="section-title">Work Experience</h2>
      <div className="max-w-4xl mx-auto">
        <div className="relative border-l border-surface ml-3 md:ml-0 md:border-none">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 relative pl-8 md:pl-0">
              <div className="md:hidden absolute w-4 h-4 bg-primary rounded-full -left-[8px] top-1.5 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
              
              <div className="md:flex flex-row-reverse md:justify-between items-center w-full">
                {/* Timeline dot for desktop */}
                <div className="hidden md:block w-4 h-4 bg-primary rounded-full absolute left-1/2 -translate-x-1/2 shadow-[0_0_10px_rgba(16,185,129,0.5)] z-10"></div>
                {/* Desktop Line */}
                <div className="hidden md:block w-0.5 h-full bg-surface absolute left-1/2 -translate-x-1/2 top-4 -z-0"></div>
                
                <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8 md:ml-auto'}`}>
                  <div className="bg-surface p-6 rounded-xl border border-surface/50 hover:border-primary/50 transition-all hover:shadow-lg relative z-10">
                    <h3 className="text-xl font-bold text-textPrimary">{exp.role}</h3>
                    <h4 className="text-primary font-medium mt-1 mb-2">{exp.company}</h4>
                    <p className="text-sm text-textSecondary mb-4 block md:hidden">{exp.date}</p>
                    <ul className="list-disc list-outside ml-4 text-textSecondary text-sm space-y-2">
                      {exp.points.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className={`hidden md:block w-5/12 text-center ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'} relative z-10`}>
                  <span className="inline-block px-4 py-2 bg-surface text-primary rounded-full text-sm font-medium border border-surface/50">
                    {exp.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
