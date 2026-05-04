import { Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" className="bg-surface/50 border-t border-surface pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12 text-center md:text-left">
          <div className="md:w-1/3">
            <h2 className="text-2xl font-bold text-textPrimary mb-4">Manish Yadav</h2>
            <p className="text-textSecondary">Full Stack Developer building dynamic and scalable web applications.</p>
          </div>
          <div className="md:w-1/3 flex flex-col items-center">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Contact Me</h3>
            <div className="flex flex-col gap-3 items-center md:items-start">
              <a href="mailto:raomanishyadav18@gmail.com" className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors">
                <Mail size={18} className="text-primary" /> raomanishyadav18@gmail.com
              </a>
              <a href="tel:+919587740107" className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors">
                <Phone size={18} className="text-primary" /> +91-9587740107
              </a>
              <div className="flex items-center gap-2 text-textSecondary">
                <MapPin size={18} className="text-primary" /> Alwar, Rajasthan, India
              </div>
            </div>
          </div>
          <div className="md:w-1/3 flex flex-col items-center md:items-end">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Social Profiles</h3>
            <div className="flex gap-4">
              <a href="https://github.com/manishyadav02" target="_blank" rel="noopener noreferrer" className="p-3 bg-background border border-surface hover:border-primary text-textSecondary hover:text-primary rounded-full transition-all">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/manish-yadav-5889a234a/" target="_blank" rel="noopener noreferrer" className="p-3 bg-background border border-surface hover:border-primary text-textSecondary hover:text-primary rounded-full transition-all">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-surface pt-8 text-center text-textSecondary text-sm">
          <p>&copy; {new Date().getFullYear()} Manish Yadav. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
