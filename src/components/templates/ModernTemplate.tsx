import React from 'react';
import { CVData } from '../../types/cv';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

interface ModernTemplateProps {
  data: CVData;
}

const ModernTemplate: React.FC<ModernTemplateProps> = ({ data }) => {
  const { personalInfo, experiences, education, skills, projects, primaryColor = '#3B82F6' } = data;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  return (
    <div className="a4-page-container bg-gray-100 p-4 font-sans">
      <div className="a4-page bg-white shadow-lg flex">
        {/* Colonne de gauche (Sidebar) */}
        <div className="w-1/3 text-white p-6" style={{ backgroundColor: primaryColor }}>
          <header className="text-center mb-10">
            <h1 className="text-4xl font-bold tracking-tight">{personalInfo.firstName} {personalInfo.lastName}</h1>
            <h2 className="text-xl font-light mt-2 opacity-90">{personalInfo.title}</h2>
          </header>

          {/* Contact */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold uppercase tracking-wider mb-4 border-b-2 border-white pb-2">Contact</h3>
            <div className="space-y-3 text-sm">
              {personalInfo.email && <div className="flex items-center"><Mail size={16} className="mr-3"/><span>{personalInfo.email}</span></div>}
              {personalInfo.phone && <div className="flex items-center"><Phone size={16} className="mr-3"/><span>{personalInfo.phone}</span></div>}
              {personalInfo.address && <div className="flex items-start"><MapPin size={16} className="mr-3 mt-1"/><span>{personalInfo.address}, {personalInfo.city}</span></div>}
              {personalInfo.website && <div className="flex items-center"><Globe size={16} className="mr-3"/><a href={personalInfo.website} className="hover:underline break-all">{personalInfo.website}</a></div>}
              {personalInfo.linkedin && <div className="flex items-center"><Linkedin size={16} className="mr-3"/><a href={personalInfo.linkedin} className="hover:underline">LinkedIn</a></div>}
              {personalInfo.github && <div className="flex items-center"><Github size={16} className="mr-3"/><a href={personalInfo.github} className="hover:underline">GitHub</a></div>}
            </div>
          </div>

          {/* Compétences */}
          {skills.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold uppercase tracking-wider mb-4 border-b-2 border-white pb-2">Compétences</h3>
              <div className="space-y-3">
                {skills.map(skill => (
                  <div key={skill.id} className="text-sm">
                    <p className="font-medium">{skill.name}</p>
                    <p className="opacity-80 text-xs">{skill.level}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formation */}
          {education.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold uppercase tracking-wider mb-4 border-b-2 border-white pb-2">Formation</h3>
              <div className="space-y-4">
                {education.map(edu => (
                  <div key={edu.id} className="text-sm">
                    <h4 className="font-semibold">{edu.degree}</h4>
                    <p className="font-medium opacity-90">{edu.institution}</p>
                    <p className="text-xs opacity-80 mt-1">{formatDate(edu.startDate)} - {edu.current ? 'En cours' : formatDate(edu.endDate)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Colonne de droite (Contenu principal) */}
        <div className="w-2/3 p-8 text-gray-800">
          {/* À Propos */}
          {personalInfo.summary && (
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 pb-2 border-b-2" style={{ borderColor: primaryColor }}>À Propos</h3>
              <p className="text-base leading-relaxed text-gray-700">{personalInfo.summary}</p>
            </section>
          )}

          {/* Expérience Professionnelle */}
          {experiences.length > 0 && (
            <section className="mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2" style={{ borderColor: primaryColor }}>Expérience Professionnelle</h3>
              <div className="space-y-6">
                {experiences.map(exp => (
                  <div key={exp.id} className="flex">
                    <div className="w-1/4 text-sm text-gray-600 pt-1">
                      {formatDate(exp.startDate)} - {exp.current ? 'Présent' : formatDate(exp.endDate)}
                    </div>
                    <div className="w-3/4">
                      <h4 className="text-lg font-semibold text-gray-900">{exp.position}</h4>
                      <p className="font-medium text-md" style={{ color: primaryColor }}>{exp.company}</p>
                      <div className="prose max-w-none mt-2 text-sm text-gray-700" dangerouslySetInnerHTML={{ __html: exp.description.replace(/\n/g, '<br />') }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projets */}
          {projects.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2" style={{ borderColor: primaryColor }}>Projets</h3>
              <div className="space-y-6">
                {projects.map(proj => (
                  <div key={proj.id}>
                    <h4 className="text-lg font-semibold text-gray-900">{proj.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{proj.technologies.join(', ')}</p>
                    <p className="text-sm text-gray-700">{proj.description}</p>
                    {proj.url && <a href={proj.url} className="text-sm hover:underline" style={{ color: primaryColor }}>Voir le projet</a>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

    </div>
  );
};

export default ModernTemplate;