import React from 'react';

const projects = [
  {
    title: 'Wajhat AlMajd General Contracting Est',
    description: 'A beautiful React portfolio using Tailwind CSS.',
    link: 'https://al-majd-pi.vercel.app/',
  },
  {
    title: 'E-Commerce Website',
    description: 'Full-featured ToDo application built with React.',
    link: 'https://dassproject2.vercel.app/',
  },

  {
    title: 'My-Website',
    description: 'Full-featured ToDo application built with React.',
    link: 'https://project-3-tawny-phi.vercel.app/',
  },

  {
    title: 'Amazon-Clone',
    description: 'Full-featured ToDo application built with React.',
    link: 'https://amazon-clone-beta-ashen.vercel.app/',
  },


  
];

function Projects() {
  return (
    <section id="projects" className="py-16 bg-white dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-700 dark:text-blue-400 mb-8">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="bg-gray-50 dark:bg-gray-900 rounded-lg shadow p-6">
              <h3 className="text-xl font-bold mb-2 text-blue-700 dark:text-blue-400">{project.title}</h3>
              <p className="mb-4 text-gray-700 dark:text-gray-200">{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline dark:text-blue-300">View Code</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
