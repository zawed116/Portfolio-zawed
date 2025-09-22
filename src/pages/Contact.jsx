import React from "react";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Section - Contact Info */}
        <div className="w-full md:w-1/2 bg-gradient-to-b from-blue-600 to-blue-800 text-white p-8">
          <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
          <p className="mb-6">
            I'd love to hear from you. Fill out the form, and I'll get back to
            you as soon as possible.
          </p>

          {/* Email */}
          <div className="flex items-center gap-3 mb-4">
            <FaEnvelope className="text-xl" />
            <div>
              <p className="text-sm">Email</p>
              <p className="text-white">Zawedakhter5786@gmail.com</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 mb-6">
            <FaMapMarkerAlt className="text-xl" />
            <div>
              <p className="text-sm">Location</p>
              <p className="text-white">Noida Sector 58</p>
            </div>
          </div>

          {/* Social Icons */}
          <p className="mb-2 font-semibold">Connect with me</p>
          <div className="flex gap-4">
            <a
              href="https://github.com/zawed116"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:text-gray-200"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/zawed-akhter-3982bb26b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:text-gray-200"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://x.com/ZawedAkhte11634"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:text-gray-200"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.instagram.com/zawedakhter2610/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-2xl hover:text-gray-200"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
          <form className="flex flex-col gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Your Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Email Address</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Subject</label>
              <input
                type="text"
                placeholder="How can I help you?"
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Message</label>
              <textarea
                rows="4"
                placeholder="Your message here..."
                className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
