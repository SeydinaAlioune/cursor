import React from 'react';
import { CVData } from '../../types/cv';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

// Helper function to format dates, returning "Present" for ongoing roles.
const formatDate = (dateStr: string) => {
  if (!dateStr) return 'Présent';
  const date = new Date(dateStr);
  // Return empty string for invalid dates to avoid crashes.
  if (isNaN(date.getTime())) return '';
  return `${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
};

const ProfessionalTemplate: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experiences, education, skills, languages } = data;

  return (
    <div className="a4-page-container bg-white text-gray-800 font-sans p-8">
      {/* Header Section */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 tracking-wide">{`${personalInfo.firstName} ${personalInfo.lastName}`}</h1>
        <h2 className="text-xl text-blue-600 font-semibold mt-1">{personalInfo.title}</h2>
      </header>

      <div className="grid grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="col-span-2">
          {/* Summary Section */}
          <section className="mb-6">
            <h3 className="section-title-pro">Profil</h3>
            <p className="text-sm leading-relaxed text-gray-700">{personalInfo.summary}</p>
          </section>

          {/* Experience Section */}
          <section className="mb-6">
            <h3 className="section-title-pro">Expérience Professionnelle</h3>
            {experiences.map(exp => (
              <div key={exp.id} className="mb-4">
                <div className="flex justify-between items-baseline">
                  <h4 className="text-lg font-bold text-gray-800">{exp.position}</h4>
                  <p className="text-xs font-medium text-gray-500">
                    {formatDate(exp.startDate)} - {exp.current ? 'Présent' : formatDate(exp.endDate)}
                  </p>
                </div>
                <p className="text-md font-semibold text-blue-600">{exp.company}, {exp.location}</p>
                <ul className="list-disc list-inside mt-2 text-sm text-gray-700 space-y-1 pl-2">
                  {exp.description.split('\n').map((line, i) => line && <li key={i}>{line}</li>)}
                </ul>
              </div>
            ))}
          </section>

          {/* Education Section */}
          <section>
            <h3 className="section-title-pro">Éducation</h3>
            {education.map(edu => (
              <div key={edu.id} className="mb-4">
                 <div className="flex justify-between items-baseline">
                    <h4 className="text-lg font-bold text-gray-800">{edu.degree}</h4>
                    <p className="text-xs font-medium text-gray-500">
                      {formatDate(edu.startDate)} - {edu.current ? 'Présent' : formatDate(edu.endDate)}
                    </p>
                </div>
                <p className="text-md font-semibold text-blue-600">{edu.institution}, {edu.location}</p>
                <p className="text-sm text-gray-700">{edu.field}</p>
              </div>
            ))}
          </section>
        </div>

        {/* Right Column (Sidebar) */}
        <aside className="col-span-1">
          {/* Contact Section */}
          <section className="mb-6">
            <h3 className="section-title-pro">Contact</h3>
            <div className="text-sm space-y-2 text-gray-700">
              {personalInfo.email && <p className="contact-item-pro"><Mail size={14} className="mr-2 text-blue-600" />{personalInfo.email}</p>}
              {personalInfo.phone && <p className="contact-item-pro"><Phone size={14} className="mr-2 text-blue-600" />{personalInfo.phone}</p>}
              {personalInfo.address && <p className="contact-item-pro"><MapPin size={14} className="mr-2 text-blue-600" />{personalInfo.address}</p>}
              {personalInfo.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-item-pro hover:text-blue-600"><Linkedin size={14} className="mr-2 text-blue-600" />LinkedIn</a>}
              {personalInfo.github && <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-item-pro hover:text-blue-600"><Github size={14} className="mr-2 text-blue-600" />GitHub</a>}
              {personalInfo.website && <a href={personalInfo.website} target="_blank" rel="noopener noreferrer" className="contact-item-pro hover:text-blue-600"><Globe size={14} className="mr-2 text-blue-600" />Portfolio</a>}
            </div>
          </section>

          {/* Skills Section */}
          <section className="mb-6">
            <h3 className="section-title-pro">Compétences</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill.id} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded">{skill.name}</span>
              ))}
            </div>
          </section>

          {/* Languages Section */}
          {languages && languages.length > 0 && (
            <section>
              <h3 className="section-title-pro">Langues</h3>
              <ul className="text-sm space-y-2 text-gray-700">
                {languages.map(lang => (
                  <li key={lang.id} className="flex justify-between">
                    <span>{lang.name}</span>
                    <span className="font-medium text-blue-600">{lang.fluency}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
};

export default ProfessionalTemplate;



const ProfessionalTemplate: React.FC<ProfessionalTemplateProps> = ({ data }) => {
  const { personalInfo, experiences, education, skills, projects } = data;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg" style={{ fontFamily: data.fontFamily || 'Georgia, serif' }}>
      {/* Header classique */}
      <div className="text-center border-b-4 border-gray-800 pb-8 pt-8 px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-wide">
          {personalInfo.firstName} {personalInfo.lastName}
        </h1>
        <p className="text-xl text-gray-700 mb-6 font-medium">{personalInfo.title}</p>
        
        <div className="flex justify-center flex-wrap gap-6 text-sm text-gray-700">
          {personalInfo.email && (
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.city && (
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{personalInfo.city}, {personalInfo.country}</span>
            </div>
          )}
          {personalInfo.website && (
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span>{personalInfo.website}</span>
            </div>
          )}
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-gray-300 pb-2 uppercase tracking-wide">
              Profil Professionnel
            </h2>
            <p className="text-gray-800 leading-relaxed text-lg">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2 uppercase tracking-wide">
              Expérience Professionnelle
            </h2>
            <div className="space-y-8">
              {experiences.map((exp) => (
                <div key={exp.id} className="border-l-4 border-gray-300 pl-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{exp.position}</h3>
                      <p className="text-lg font-semibold text-gray-700">{exp.company}</p>
                      {exp.location && <p className="text-gray-600">{exp.location}</p>}
                    </div>
                    <div className="text-right bg-gray-100 px-4 py-2 rounded">
                      <span className="text-sm font-medium text-gray-700">
                        {formatDate(exp.startDate)} - {exp.current ? 'Présent' : formatDate(exp.endDate)}
                      </span>
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-gray-800 leading-relaxed">
                      {exp.description.split('\n').map((line, index) => (
                        <p key={index} className="mb-2">{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2 uppercase tracking-wide">
              Formation
            </h2>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id} className="border-l-4 border-gray-300 pl-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
                      <p className="text-lg font-semibold text-gray-700">{edu.institution}</p>
                      {edu.field && <p className="text-gray-600">Spécialité: {edu.field}</p>}
                      {edu.location && <p className="text-gray-600">{edu.location}</p>}
                    </div>
                    <div className="text-right bg-gray-100 px-4 py-2 rounded">
                      <span className="text-sm font-medium text-gray-700">
                        {formatDate(edu.startDate)} - {edu.current ? 'En cours' : formatDate(edu.endDate)}
                      </span>
                    </div>
                  </div>
                  {edu.description && (
                    <p className="text-gray-800 mt-2 leading-relaxed">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2 uppercase tracking-wide">
                Compétences
              </h2>
              <div className="space-y-6">
                {skills.reduce((acc, skill) => {
                  const category = acc.find(cat => cat.name === skill.category);
                  if (category) {
                    category.skills.push(skill);
                  } else {
                    acc.push({ name: skill.category, skills: [skill] });
                  }
                  return acc;
                }, [] as { name: string; skills: typeof skills }[]).map((category) => (
                  <div key={category.name}>
                    <h4 className="font-bold text-gray-800 mb-3 text-lg">{category.name}</h4>
                    <div className="space-y-2">
                      {category.skills.map((skill) => (
                        <div key={skill.id} className="flex justify-between items-center">
                          <span className="text-gray-700 font-medium">{skill.name}</span>
                          <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded">
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contact Links */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2 uppercase tracking-wide">
              Liens Professionnels
            </h2>
            <div className="space-y-4">
              {personalInfo.linkedin && (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                  <Linkedin className="h-5 w-5 text-gray-700" />
                  <span className="text-gray-800 font-medium">LinkedIn</span>
                </div>
              )}
              {personalInfo.github && (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                  <Github className="h-5 w-5 text-gray-700" />
                  <span className="text-gray-800 font-medium">GitHub</span>
                </div>
              )}
              {personalInfo.website && (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
                  <Globe className="h-5 w-5 text-gray-700" />
                  <span className="text-gray-800 font-medium">Site Web</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Projects */}
        {projects.length > 0 && (
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-gray-300 pb-2 uppercase tracking-wide">
              Projets Notables
            </h2>
            <div className="space-y-6">
              {projects.map((project) => (
                <div key={project.id} className="border-l-4 border-gray-300 pl-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
                  {project.description && (
                    <p className="text-gray-800 mb-3 leading-relaxed">{project.description}</p>
                  )}
                  {project.technologies.length > 0 && (
                    <div className="mb-3">
                      <span className="font-semibold text-gray-700">Technologies: </span>
                      <span className="text-gray-700">{project.technologies.join(', ')}</span>
                    </div>
                  )}
                  {(project.startDate || project.endDate) && (
                    <div className="text-sm text-gray-600">
                      {project.startDate && formatDate(project.startDate)}
                      {project.startDate && project.endDate && ' - '}
                      {project.endDate && formatDate(project.endDate)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfessionalTemplate;