import React from 'react';
import { CVData } from '../../types/cv';
import { Mail, Phone, MapPin, Linkedin, Github, Globe as WebsiteIcon, ExternalLink } from 'lucide-react';

interface ExecutiveTemplateProps {
  data: CVData;
}

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest border-b pb-2 mb-4">{children}</h3>
);

const ExecutiveTemplate: React.FC<ExecutiveTemplateProps> = ({ data }) => {
  const { personalInfo, experiences, education, skills, projects, languages, interests } = data;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return `${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
  };

  const contactInfo = [
    { icon: <Mail size={14} />, text: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <Phone size={14} />, text: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <MapPin size={14} />, text: personalInfo.address },
    { icon: <Linkedin size={14} />, text: personalInfo.linkedin, href: personalInfo.linkedin && `https://${personalInfo.linkedin}` },
    { icon: <Github size={14} />, text: personalInfo.github, href: personalInfo.github && `https://github.com/${personalInfo.github}` },
    { icon: <WebsiteIcon size={14} />, text: personalInfo.website, href: personalInfo.website },
  ].filter(item => item.text);

  return (
    <div className="a4-page-container bg-gray-100 p-4 font-sans">
      <div id="cv-render-target" className="a4-page bg-white shadow-lg text-gray-800 p-8">
        
        {/* Header */}
        <header className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900">{personalInfo.firstName} {personalInfo.lastName}</h1>
          <h2 className="text-xl font-light text-gray-600 mt-1">{personalInfo.title}</h2>
          {personalInfo.summary && <p className="mt-4 text-sm text-gray-700 max-w-3xl mx-auto leading-relaxed">{personalInfo.summary}</p>}
        </header>

        {/* Contact Info */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 mb-6 border-t border-b border-gray-200 py-4">
          {contactInfo.map((item, index) => (
            <a key={index} href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center text-sm text-gray-700 hover:text-blue-600 transition-colors">
              {item.icon && <span className="mr-2 text-gray-500">{item.icon}</span>}
              <span>{item.text}</span>
            </a>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-5 gap-10">
          
          {/* Left Column */}
          <main className="col-span-3">
            {experiences && experiences.length > 0 && (
              <section className="mb-6">
                <SectionTitle>Expérience Professionnelle</SectionTitle>
                {experiences.map((exp, index) => (
                  <div key={index} className="mb-5">
                    <h4 className="text-lg font-semibold text-gray-800">{exp.position}</h4>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>{exp.company} {exp.location && ` - ${exp.location}`}</span>
                      <span className="font-mono text-xs">{formatDate(exp.startDate)} - {exp.current ? 'Auj.' : formatDate(exp.endDate)}</span>
                    </div>
                    <p className="mt-2 text-sm text-gray-700 leading-normal">{exp.description}</p>
                  </div>
                ))}
              </section>
            )}

            {education && education.length > 0 && (
              <section>
                <SectionTitle>Éducation</SectionTitle>
                {education.map((edu, index) => (
                  <div key={index} className="mb-4">
                     <h4 className="text-lg font-semibold text-gray-800">{edu.degree}</h4>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>{edu.institution}</span>
                      <span className="font-mono text-xs">{formatDate(edu.startDate)} - {edu.current ? 'Auj.' : formatDate(edu.endDate)}</span>
                    </div>
                  </div>
                ))}
              </section>
            )}
          </main>

          {/* Right Column */}
          <aside className="col-span-2">
            {skills && skills.length > 0 && (
              <section className="mb-6">
                <SectionTitle>Compétences</SectionTitle>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span key={index} className="bg-white border border-gray-300 text-gray-700 text-sm font-medium px-3 py-1 rounded">{skill.name}</span>
                  ))}
                </div>
              </section>
            )}

            {projects && projects.length > 0 && (
              <section className="mb-6">
                <SectionTitle>Projets Personnels</SectionTitle>
                {projects.map((proj, index) => (
                  <div key={index} className="mb-4">
                    <h4 className="text-md font-semibold text-gray-800 flex items-center">
                      {proj.name}
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noopener noreferrer" className="ml-2 text-blue-500 hover:text-blue-700">
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </h4>
                    <p className="mt-1 text-sm text-gray-700">{proj.description}</p>
                     {proj.technologies && proj.technologies.length > 0 && (
                      <p className="mt-1 text-xs text-gray-500">Technologies: {proj.technologies.join(', ')}</p>
                    )}
                  </div>
                ))}
              </section>
            )}

            {languages && languages.length > 0 && (
              <section className="mb-6">
                <SectionTitle>Langues</SectionTitle>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                  {languages.map((lang, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-semibold text-gray-800">{lang.name}</p>
                      <p className="text-gray-600">{lang.fluency}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {interests && interests.length > 0 && (
              <section>
                <SectionTitle>Intérêts</SectionTitle>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest, index) => (
                    <span key={index} className="bg-white border border-gray-300 text-gray-700 text-sm font-medium px-3 py-1 rounded">{interest.name}</span>
                  ))}
                </div>
              </section>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveTemplate;
