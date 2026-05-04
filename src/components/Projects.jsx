import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "Project Management System",
      tech: "MERN Stack, Tailwind CSS, JWT, RBAC",
      type: "Final Year Project",
      github: "https://github.com/manishyadav02/Project_Management_System_FrontEnd", // Add your repo link here
      live: "https://project-management-system-manishyadav.netlify.app", // Add your live link here
      description: [
        "Engineered a comprehensive project tracking platform with real-time task updates, team collaboration tools, and automated deadline tracking.",
        "Developed secure RESTful APIs with Node.js and Express.js, implementing JWT-based authentication and RBAC for Admin, Teacher, and Student roles.",
        "Managed complex data relationships using MongoDB and Mongoose for efficient data retrieval and personalized user dashboards."
      ]
    },
    {
      title: "Wanderlust — Airbnb Clone",
      tech: "Node.js, Express.js, MongoDB, EJS, MVC Architecture",
      type: "Full Stack",
      github: "https://github.com/manishyadav02/wandelustProject25", // Add your repo link here
      live: "https://wandelustproject25.onrender.com/", // Add your live link here
      description: [
        "Built a full-stack Server-Side Rendered (SSR) web application applying MVC architecture, RESTful routing, and full CRUD functionality for listings and reviews.",
        "Implemented session management, cookie-based authentication, and environment variable handling for secure deployment."
      ]
    },
    {
      title: "Food Delivery System",
      tech: "React.js, Redux Toolkit, Tailwind CSS",
      type: "Frontend",
      github: "https://github.com/manishyadav02/Food-Delivery-Website", // Add your repo link here
      live: "https://food-delivery-website-red-two.vercel.app/", // Add your live link here
      description: [
        "Built a high-performance frontend application using React hooks and optimized rendering, integrated with Redux Toolkit for centralized state management.",
        "Designed a fully responsive, mobile-first UI using Tailwind CSS with smooth UX and fast load times."
      ]
    }
  ];

  return (
    <section id="projects" className="section-container bg-surface/30">
      <h2 className="section-title">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-surface rounded-xl border border-surface/50 overflow-hidden flex flex-col hover:border-primary/50 transition-all hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(16,185,129,0.1)] group">
            <div className="h-48 bg-background relative overflow-hidden flex items-center justify-center border-b border-surface">
              <span className="text-primary text-opacity-30 text-6xl font-bold font-sans group-hover:scale-110 transition-transform duration-500">
                {project.title.substring(0, 2).toUpperCase()}
              </span>
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-80"></div>
              <div className="absolute top-4 right-4 bg-surface px-3 py-1 rounded-full text-xs text-primary font-medium border border-primary/20">
                {project.type}
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-textPrimary mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-sm text-primary mb-4">{project.tech}</p>
              <div className="flex-1">
                <ul className="list-disc list-outside ml-4 text-textSecondary text-sm space-y-2 mb-6">
                  {project.description.map((desc, i) => (
                    <li key={i}>{desc}</li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-4 pt-4 border-t border-surface mt-auto">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-textSecondary hover:text-primary transition-colors">
                    <FaGithub size={16} /> Code
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-textSecondary hover:text-primary transition-colors">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
