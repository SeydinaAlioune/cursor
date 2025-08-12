import React from 'react';
import { CVData } from '../../types/cv';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';

interface SimpleTemplateProps {
  data: CVData;
}

const SimpleTemplate: React.FC<SimpleTemplateProps> = ({ data }) => {
  const { personalInfo, experiences, education, skills, projects } = data;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  };

  return (
    <div className="p-8 bg-white text-gray-800" style={{ fontFamily: data.fontFamily || 'sans-serif' }}>
      <header className="text-center mb-10">
        <h1 className="text-5xl font-bold text-gray-900 mb-2">{personalInfo.firstName} {personalInfo.lastName}</h1>
        <h2 className="text-2xl font-light text-blue-600">{personalInfo.title}</h2>
      </header>

      <section className="mb-8">
        <p className="text-center text-lg leading-relaxed max-w-3xl mx-auto">{personalInfo.summary}</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {experiences.length > 0 && (
            <section className="mb-8">
              <h3 className="text-2xl font-bold border-b-2 border-gray-300 pb-2 mb-4">Expérience Professionnelle</h3>
              {experiences.map(exp => (
                <div key={exp.id} className="mb-6">
                  <h4 className="text-xl font-semibold">{exp.position}</h4>
                  <div className="flex justify-between items-baseline">
                    <p className="text-lg text-blue-600 font-medium">{exp.company}</p>
                    <p className="text-sm text-gray-500">{formatDate(exp.startDate)} - {exp.current ? 'Présent' : formatDate(exp.endDate)}</p>
                  </div>
                  <div className="prose max-w-none mt-2" dangerouslySetInnerHTML={{ __html: exp.description.replace(/\n/g, '<br />') }}></div>
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section className="mb-8">
              <h3 className="text-2xl font-bold border-b-2 border-gray-300 pb-2 mb-4">Projets</h3>
              {projects.map(proj => (
                <div key={proj.id} className="mb-6">
                  <h4 className="text-xl font-semibold">{proj.name}</h4>
                  <p className="text-sm text-gray-600">{proj.technologies.join(', ')}</p>
                  <p className="mt-2">{proj.description}</p>
                  {proj.url && <a href={proj.url} className="text-blue-600 hover:underline">Voir le projet</a>}
                </div>
              ))}
            </section>
          )}
        </div>

        <div>
          <section className="mb-8">
            <h3 className="text-2xl font-bold border-b-2 border-gray-300 pb-2 mb-4">Contact</h3>
            <div className="space-y-3">
              {personalInfo.email && <div className="flex items-center"><Mail className="h-4 w-4 mr-2 text-blue-600"/><span>{personalInfo.email}</span></div>}
              {personalInfo.phone && <div className="flex items-center"><Phone className="h-4 w-4 mr-2 text-blue-600"/><span>{personalInfo.phone}</span></div>}
              {personalInfo.address && <div className="flex items-center"><MapPin className="h-4 w-4 mr-2 text-blue-600"/><span>{personalInfo.address}, {personalInfo.city}</span></div>}
              {personalInfo.website && <div className="flex items-center"><Globe className="h-4 w-4 mr-2 text-blue-600"/><a href={personalInfo.website} className="hover:underline">{personalInfo.website}</a></div>}
              {personalInfo.linkedin && <div className="flex items-center"><Linkedin className="h-4 w-4 mr-2 text-blue-600"/><a href={personalInfo.linkedin} className="hover:underline">LinkedIn</a></div>}
              {personalInfo.github && <div className="flex items-center"><Github className="h-4 w-4 mr-2 text-blue-600"/><a href={personalInfo.github} className="hover:underline">GitHub</a></div>}
            </div>
          </section>

          {education.length > 0 && (
            <section className="mb-8">
              <h3 className="text-2xl font-bold border-b-2 border-gray-300 pb-2 mb-4">Formation</h3>
              {education.map(edu => (
                <div key={edu.id} className="mb-4">
                  <h4 className="text-lg font-semibold">{edu.degree}</h4>
                  <p className="text-md text-gray-700">{edu.institution}</p>
                  <p className="text-sm text-gray-500">{formatDate(edu.startDate)} - {edu.current ? 'En cours' : formatDate(edu.endDate)}</p>
                </div>
              ))}
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h3 className="text-2xl font-bold border-b-2 border-gray-300 pb-2 mb-4">Compétences</h3>
              <ul className="list-disc list-inside">
                {skills.map(skill => (
                  <li key={skill.id} className="mb-1">{skill.name} ({skill.level})</li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default SimpleTemplate;
