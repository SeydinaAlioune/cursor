import React from 'react';
import { CVData } from '../../types/cv';

interface MinimalTemplateProps {
  data: CVData;
}

const MinimalTemplate: React.FC<MinimalTemplateProps> = ({ data }) => {
  const { personalInfo, experiences, education, skills, projects } = data;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { month: 'numeric', year: 'numeric' });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg" style={{ fontFamily: data.fontFamily || 'Georgia, serif' }}>
      <div className="p-12">
        {/* Header ultra-minimaliste */}
        <div className="mb-16 pb-8 border-b border-gray-300">
          <h1 className="text-5xl font-light text-gray-900 mb-4 tracking-wide">
            {personalInfo.firstName} {personalInfo.lastName}
          </h1>
          <p className="text-2xl text-gray-600 font-light mb-8">{personalInfo.title}</p>
          
          <div className="flex flex-wrap gap-8 text-sm text-gray-600 font-light">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.city && <span>{personalInfo.city}, {personalInfo.country}</span>}
            {personalInfo.website && <span>{personalInfo.website}</span>}
          </div>
        </div>

        {/* Summary */}
        {personalInfo.summary && (
          <div className="mb-16">
            <p className="text-gray-700 leading-relaxed text-xl font-light italic">
              "{personalInfo.summary}"
            </p>
          </div>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-light text-gray-900 mb-12 uppercase tracking-widest">
              Expérience
            </h2>
            <div className="space-y-12">
              {experiences.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-4">
                    <div>
                      <h3 className="text-2xl font-medium text-gray-900 mb-2">{exp.position}</h3>
                      <p className="text-xl text-gray-600 font-light">{exp.company}</p>
                      {exp.location && <p className="text-gray-500 font-light">{exp.location}</p>}
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-gray-500 font-light tracking-wide">
                        {formatDate(exp.startDate)} — {exp.current ? 'Présent' : formatDate(exp.endDate)}
                      </span>
                    </div>
                  </div>
                  {exp.description && (
                    <div className="text-gray-700 leading-relaxed font-light pl-8 border-l border-gray-200">
                      {exp.description.split('\n').map((line, index) => (
                        <p key={index} className="mb-3">{line}</p>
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
          <div className="mb-16">
            <h2 className="text-3xl font-light text-gray-900 mb-12 uppercase tracking-widest">
              Formation
            </h2>
            <div className="space-y-10">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline mb-3">
                    <div>
                      <h3 className="text-2xl font-medium text-gray-900 mb-2">{edu.degree}</h3>
                      <p className="text-xl text-gray-600 font-light">{edu.institution}</p>
                      {edu.field && <p className="text-gray-500 font-light italic">{edu.field}</p>}
                      {edu.location && <p className="text-gray-500 font-light">{edu.location}</p>}
                    </div>
                    <span className="text-sm text-gray-500 font-light tracking-wide">
                      {formatDate(edu.startDate)} — {edu.current ? 'Présent' : formatDate(edu.endDate)}
                    </span>
                  </div>
                  {edu.description && (
                    <p className="text-gray-700 font-light leading-relaxed pl-8 border-l border-gray-200">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-12 uppercase tracking-widest">
                Compétences
              </h2>
              <div className="space-y-8">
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
                    <h4 className="font-medium text-gray-800 mb-4 text-lg tracking-wide">{category.name}</h4>
                    <div className="space-y-2">
                      {category.skills.map((skill) => (
                        <div key={skill.id} className="flex justify-between items-center py-1">
                          <span className="text-gray-700 font-light">{skill.name}</span>
                          <span className="text-sm text-gray-500 font-light">{skill.level}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="text-3xl font-light text-gray-900 mb-12 uppercase tracking-widest">
                Projets
              </h2>
              <div className="space-y-10">
                {projects.map((project) => (
                  <div key={project.id}>
                    <h3 className="text-2xl font-medium text-gray-900 mb-3">{project.name}</h3>
                    {project.description && (
                      <p className="text-gray-700 font-light leading-relaxed mb-4">{project.description}</p>
                    )}
                    {project.technologies.length > 0 && (
                      <p className="text-gray-600 text-sm font-light mb-2">
                        {project.technologies.join(' · ')}
                      </p>
                    )}
                    {(project.startDate || project.endDate) && (
                      <p className="text-sm text-gray-500 font-light tracking-wide">
                        {project.startDate && formatDate(project.startDate)}
                        {project.startDate && project.endDate && ' — '}
                        {project.endDate && formatDate(project.endDate)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MinimalTemplate;