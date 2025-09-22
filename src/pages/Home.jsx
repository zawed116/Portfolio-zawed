import React from 'react';
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import { SiVercel } from 'react-icons/si';
import profileImg from '../assets/Snapchat-2130123401.jpg';

function Home() {
  return (
    <section 
      id="home" 
      className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gray-900 text-white px-6"
    >
      {/* Image on Left */}
      <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
        <div className="w-80 h-80 rounded-full border-8 border-white shadow-xl bg-white flex items-center justify-center">
          <img 
            src={profileImg} 
            alt="Profile"
            className="w-full h-full object-cover object-top rounded-full"
          />
        </div>
      </div>

      {/* Text Content */}
      <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
        <h1 className="text-5xl font-bold mb-4">Hello, I'm Zawed Akhter</h1>
        <h2 className="text-2xl mb-6">Frontend Developer | React.js Developer | Web Developer</h2>
        <p className="max-w-xl mb-8 text-gray-300">
          I am a passionate Frontend Developer and React.js Developer with hands-on experience building beautiful and performant web applications. I enjoy crafting seamless user interfaces and bringing designs to life using modern JavaScript frameworks. Welcome to my portfolio!
        </p>
        <a 
          href="#projects" 
          className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-md shadow hover:bg-blue-700 transition mb-6"
        >
          View Projects
        </a>

        {/* Social Icons */}
        <div className="flex space-x-6 text-3xl text-gray-300">
          <a href="https://www.linkedin.com/in/zawed-akhter-3982bb26b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-500">
            <FaLinkedin />
          </a>
          <a href="https://github.com/zawed116" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-gray-100">
            <FaGithub />
          </a>
          <a href="https://vercel.com/zawed-akhters-projects" target="_blank" rel="noopener noreferrer" aria-label="Vercel" className="hover:text-purple-400">
            <SiVercel />
          </a>
          <a href="https://x.com/ZawedAkhte11634" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-blue-400">
            <FaTwitter />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
