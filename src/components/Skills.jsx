const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["JavaScript (ES6+)", "C", "C++"]
    },
    {
      title: "Frontend",
      skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Redux Toolkit"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST API", "EJS (SSR)", "JWT Authentication", "RBAC"]
    },
    {
      title: "Database",
      skills: ["MongoDB", "Mongoose", "Firebase"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "Postman", "Hoppscotch", "Thunder Client", "Render", "Razorpay"]
    },
    {
      title: "Concepts",
      skills: ["MVC Architecture", "OOP", "CRUD Operations", "Agile", "CI/CD Basics", "Responsive Design"]
    }
  ];

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">Technical Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-surface p-6 rounded-xl border border-surface hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-lg">
            <h3 className="text-xl font-semibold text-textPrimary mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-primary rounded-full"></span>
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, skillIndex) => (
                <span key={skillIndex} className="px-3 py-1 bg-background text-textSecondary rounded-full text-sm border border-surface/50 hover:text-primary transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
