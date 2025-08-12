import React from 'react';
import { CVData } from '../../types/cv';
import { Mail, Phone, MapPin, Globe, Linkedin, Github, Star } from 'lucide-react';

interface CreativeTemplateProps {
  data: CVData;
}

const CreativeTemplate: React.FC<CreativeTemplateProps> = ({ data }) => {
  const { personalInfo, experiences, education, skills, projects, primaryColor } = data;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  };

  const getSkillStars = (level: string) => {
    const levels = { 'Débutant': 1, 'Intermédiaire': 2, 'Avancé': 3, 'Expert': 4 };
    return levels[level as keyof typeof levels] || 2;
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden" style={{ fontFamily: data.fontFamily || 'system-ui' }}>
      {/* Header créatif avec formes géométriques */}
      <div className="relative overflow-hidden">
        <div 
          className="h-56 w-full relative"
          style={{ 
            background: `linear-gradient(135deg, ${primaryColor || '#3B82F6'} 0%, ${primaryColor ? primaryColor + '80' : '#1E40AF'} 50%, ${primaryColor ? primaryColor + 'CC' : '#3730A3'} 100%)`
          }}
        >
          {/* Formes géométriques décoratives */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20 bg-white transform translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 opacity-15 bg-white transform -translate-x-24 translate-y-24" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
          <div className="absolute top-1/2 right-1/4 w-32 h-32 opacity-10 bg-white transform rotate-45"></div>
          
          <div className="relative z-10 flex items-center h-full px-10">
            <div className="text-white">
              <h1 className="text-5xl font-bold mb-4 tracking-wide">
                {personalInfo.firstName} <span className="font-light">{personalInfo.lastName}</span>
              </h1>
              <p className="text-2xl font-light opacity-95 mb-4">{personalInfo.title}</p>
              
              {/* Contact rapide dans le header */}
              <div className="flex flex-wrap gap-4 text-sm opacity-90">
                {personalInfo.email && (
                  <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                    <Mail className="h-4 w-4" />
                    <span>{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-3 py-1 rounded-full">
                    <Phone className="h-4 w-4" />
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-10">
        {/* Summary avec design créatif */}
        {personalInfo.summary && (
          <div className="mb-12 relative">
            <div className="absolute -left-2 top-0 w-1 h-full rounded" style={{ backgroundColor: primaryColor || '#3B82F6' }}></div>
            <div className="pl-8">
              <h2 className="text-3xl font-bold mb-6 text-gray-800">À propos de moi</h2>
              <p className="text-gray-700 leading-relaxed text-lg font-light">{personalInfo.summary}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Colonne principale - Expérience et Projets */}
          <div className="lg:col-span-2 space-y-12">
            {/* Expérience avec timeline créative */}
            {experiences.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold mb-8 text-gray-800 flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-4"
                    style={{ backgroundColor: primaryColor || '#3B82F6' }}
                  ></div>
                  Parcours Professionnel
                </h2>
                <div className="relative">
                  {/* Timeline verticale */}
                  <div 
                    className="absolute left-8 top-0 bottom-0 w-1 rounded"
                    style={{ backgroundColor: primaryColor || '#3B82F6', opacity: 0.3 }}
                  ></div>
                  
                  <div className="space-y-10">
                    {experiences.map((exp, index) => (
                      <div key={exp.id} className="relative pl-20">
                        <div 
                          className="absolute left-6 w-6 h-6 rounded-full border-4 border-white shadow-lg flex items-center justify-center"
                          style={{ backgroundColor: primaryColor || '#3B82F6', top: '8px' }}
                        >
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                        
                        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-2xl font-bold text-gray-800 mb-2">{exp.position}</h3>
                              <p className="text-xl font-semibold mb-1" style={{ color: primaryColor || '#3B82F6' }}>{exp.company}</p>
                              {exp.location && <p className="text-gray-600">{exp.location}</p>}
                            </div>
                            <div 
                              className="px-4 py-2 rounded-full text-sm font-medium text-white shadow-md"
                              style={{ backgroundColor: primaryColor || '#3B82F6' }}
                            >
                              {formatDate(exp.startDate)} - {exp.current ? 'Maintenant' : formatDate(exp.endDate)}
                            </div>
                          </div>
                          {exp.description && (
                            <div className="text-gray-700 leading-relaxed">
                              {exp.description.split('\n').map((line, lineIndex) => (
                                <p key={lineIndex} className="mb-2">{line}</p>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Projects avec cartes créatives */}
            {projects.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold mb-8 text-gray-800 flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-4"
                    style={{ backgroundColor: primaryColor || '#3B82F6' }}
                  ></div>
                  Projets Créatifs
                </h2>
                <div className="grid grid-cols-1 gap-8">
                  {projects.map((project, index) => (
                    <div key={project.id} className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${index % 2 === 0 ? 'bg-gradient-to-br from-white to-blue-50' : 'bg-gradient-to-br from-white to-purple-50'}`}>
                      <div className="p-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">{project.name}</h3>
                        {project.description && (
                          <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>
                        )}
                        {project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.technologies.map((tech, techIndex) => (
                              <span 
                                key={techIndex}
                                className="px-3 py-1 text-sm rounded-full bg-white bg-opacity-70 text-gray-700 font-medium shadow-sm"
                              >
                                {tech}
                              </span>
                            ))}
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
                      {/* Décoration géométrique */}
                      <div className="absolute top-0 right-0 w-24 h-24 opacity-10" style={{ backgroundColor: primaryColor || '#3B82F6', clipPath: 'polygon(100% 0%, 0% 0%, 100% 100%)' }}></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar créative */}
          <div className="space-y-10">
            {/* Skills avec design étoiles */}
            {skills.length > 0 && (
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold mb-8 text-gray-800">Compétences</h2>
                <div className="space-y-6">
                  {skills.map((skill) => (
                    <div key={skill.id}>
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-gray-800">{skill.name}</span>
                        <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">{skill.category}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(4)].map((_, index) => (
                          <Star
                            key={index}
                            className={`h-5 w-5 ${index < getSkillStars(skill.level) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-600">{skill.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Formation avec design moderne */}
            {education.length > 0 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h2 className="text-2xl font-bold mb-8 text-gray-800">Formation</h2>
                <div className="space-y-6">
                  {education.map((edu) => (
                    <div key={edu.id} className="relative pl-6 border-l-2 border-gray-200">
                      <div 
                        className="absolute -left-2 top-2 w-4 h-4 rounded-full"
                        style={{ backgroundColor: primaryColor || '#3B82F6' }}
                      ></div>
                      <h3 className="font-bold text-gray-800 text-lg">{edu.degree}</h3>
                      <p className="text-gray-600 font-medium">{edu.institution}</p>
                      {edu.field && <p className="text-gray-600 text-sm">{edu.field}</p>}
                      {edu.location && <p className="text-gray-500 text-sm">{edu.location}</p>}
                      <span className="text-xs text-gray-500 mt-2 block">
                        {formatDate(edu.startDate)} - {edu.current ? 'En cours' : formatDate(edu.endDate)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact et liens sociaux */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold mb-8 text-gray-800">Contact & Liens</h2>
              <div className="space-y-4">
                {personalInfo.city && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <MapPin className="h-5 w-5" style={{ color: primaryColor || '#3B82F6' }} />
                    <span className="text-gray-700">{personalInfo.city}, {personalInfo.country}</span>
                  </div>
                )}
                {personalInfo.website && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Globe className="h-5 w-5" style={{ color: primaryColor || '#3B82F6' }} />
                    <span className="text-gray-700">Site Web</span>
                  </div>
                )}
                {personalInfo.linkedin && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Linkedin className="h-5 w-5" style={{ color: primaryColor || '#3B82F6' }} />
                    <span className="text-gray-700">LinkedIn</span>
                  </div>
                )}
                {personalInfo.github && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Github className="h-5 w-5" style={{ color: primaryColor || '#3B82F6' }} />
                    <span className="text-gray-700">GitHub</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativeTemplate;