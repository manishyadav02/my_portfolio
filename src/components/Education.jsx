const Education = () => {
  const education = [
    {
      degree: "B.Tech – Computer Science & Engineering",
      institution: "Laxmi Devi Institute of Engineering & Technology, Alwar, Rajasthan",
      score: "8.6 CGPA",
      date: "2022 – 2026"
    },
    {
      degree: "Senior Secondary (Class XII)",
      institution: "Axis Academy Sr. Sec. School, Khairthal",
      score: "97% score",
      date: "2020 – 2021"
    },
    {
      degree: "Secondary (Class X)",
      institution: "Axis Academy Sr. Sec. School, Khairthal",
      score: "87% score",
      date: "2018 – 2019"
    }
  ];

  return (
    <section id="education" className="section-container">
      <h2 className="section-title">Education</h2>
      <div className="max-w-4xl mx-auto space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="bg-surface p-6 rounded-xl border border-surface hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-textPrimary flex flex-wrap items-center gap-3">
                {edu.degree}
                <span className="text-sm font-normal px-2 py-1 bg-primary/10 text-primary rounded-md border border-primary/20">
                  {edu.score}
                </span>
              </h3>
              <p className="text-textSecondary mt-2">{edu.institution}</p>
            </div>
            <div className="text-primary font-medium whitespace-nowrap bg-background px-4 py-2 rounded-lg border border-surface text-center md:text-left">
              {edu.date}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
