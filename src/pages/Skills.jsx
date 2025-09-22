import React from 'react';

const skills = [
  'React',
  'Tailwind CSS',
  'JavaScript',
  'HTML / CSS',
  'Core java',
  'Basic Python',
  'SQL',
];

function Skills() {
  return (
    <section id="skills" className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8 text-blue-700 dark:text-blue-400">Skills</h2>
        <ul className="flex flex-wrap justify-center gap-4">
          {skills.map(skill => (
            <li key={skill} className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-6 py-2 rounded-full text-lg shadow">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Skills;
