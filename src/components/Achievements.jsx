import { Trophy, Award, Users } from 'lucide-react';

const Achievements = () => {
  const items = [
    {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      title: "College Hackathon (SIH) [2024]",
      description: "Secured 1st place in a 48-hour coding challenge at college Internal Hackathon."
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Certification",
      description: "MERN Stack Development: Apna College (Delta Batch)"
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Technical Fest Coordinator",
      description: "Led 10+ volunteers to organize the college's largest technical fest, managing logistics and vendor coordination."
    }
  ];

  return (
    <section id="achievements" className="section-container">
      <h2 className="section-title">Achievements & Volunteering</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {items.map((item, index) => (
          <div key={index} className="bg-surface p-8 rounded-xl border border-surface hover:border-primary/50 transition-all text-center flex flex-col items-center hover:-translate-y-1 hover:shadow-lg">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              {item.icon}
            </div>
            <h3 className="text-lg font-bold text-textPrimary mb-3">{item.title}</h3>
            <p className="text-textSecondary text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
