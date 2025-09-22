import React from "react";
import aboutImg from "../assets/Snapchat-2130123401.jpg"; // Ensure the image exists

function About() {
  return (
    <section id="about" className="w-full bg-gradient-to-br from-blue-50 via-blue-100 to-blue-50 py-12">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 text-center pb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">About Me</h2>
        <p className="text-lg text-gray-500">Get to know more about me and my background</p>
      </div>

      {/* Content Row */}
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12 md:gap-20">
        {/* Circular Image on Left */}
        <div className="flex-1 flex justify-center">
          <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white">
            <img
              src={aboutImg}
              alt="Profile"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* Description on Right */}
        <div className="flex-1 flex flex-col justify-center text-center md:text-left">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Who I Am</h3>
          <p className="text-lg text-gray-700 mb-4">
            Hello! I'm Zawed Akhter, a passionate Frontend Developer with a strong foundation in web technologies and a keen eye for creating user-friendly applications. My journey in technology began with a curiosity about how websites work, which led me to dive deep into the world of programming.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            I specialize in building responsive, efficient, and scalable web applications using modern frameworks and technologies. My approach combines technical expertise with creative problem-solving to deliver solutions that not only meet but exceed client expectations.
          </p>
          <p className="text-lg text-gray-700">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through blog posts and community forums.
          </p>
        </div>
      </div>







      <div className="w-full bg-gray-50 py-12">
  <div className="max-w-4xl mx-auto px-4">
    <h2 className="text-4xl font-bold text-gray-800 text-center mb-10">Education</h2>

    {/* First Card */}
    <div className="bg-white rounded-xl shadow-md px-8 py-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h3 className="text-2xl font-bold text-sky-600 mb-1">
          Bachelor of Computer Science
        </h3>
        <div className="text-gray-700 mb-1">
          Technocrats institute of technology (Bhopal)
        </div>
        <div className="text-gray-500">
        Studied core computer science concepts including algorithms, data structures, software engineering principles, and database management. Gained practical experience with programming languages such as Java,HTML, CSS, JavaScript, and SQL. Participated in coding challenges on platforms like LeetCode, CodeChef, and GeeksforGeeks, solving over 100 problems to strengthen problem-solving and analytical skills. Graduated with a CGPA of 7.8 and recognized for academic excellence and technical aptitude.
        </div>
      </div>
      <div className="mt-4 md:mt-0 md:ml-8 min-w-max text-gray-400 text-lg font-medium">
        2021 - 2025
      </div>
    </div>

    {/* Second Card */}
    <div className="bg-white rounded-xl shadow-md px-8 py-6 flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h3 className="text-2xl font-bold text-sky-600 mb-1">
          Web Development Bootcamp
        </h3>
        <div className="text-gray-700 mb-1">
          Sharma Computer Academy (SCA LIVE)
        </div>
        <div className="text-gray-500">
          Intensive 12-week program focused on modern web development technologies including React, and database integration. Completed several real-world projects.
        </div>
      </div>
      <div className="mt-4 md:mt-0 md:ml-8 min-w-max text-gray-400 text-lg font-medium">
        2022
      </div>
    </div>
  </div>
</div>

    </section>
  );
}

export default About;
