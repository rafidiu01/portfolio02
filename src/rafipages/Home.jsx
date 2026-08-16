


import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from "react-icons/fa";

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleThemeChange = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // Initial theme check
    handleThemeChange();
    
    // Watch for theme changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          handleThemeChange();
        }
      });
    });
    
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  // const skills = ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'Next.js', 'Python', 'Swift', 'Java', 'C++'];
  const skills = ['Swift', 'SwiftUI', 'UIKit', 'Combine', 'CoreData', 'Xcode', 'iOS SDK', 'Objective-C', 'Java', 'C++'];

  
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 transition-colors duration-500 bg-gradient-to-br dark:from-blue-900 dark:via-black dark:to-purple-900 from-blue-50 via-white to-purple-50" />
        
        {/* Animated circles */}
        <div className="absolute inset-0">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-[500px] h-[500px] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl animate-blob"
              style={{
                backgroundColor: isDark 
                  ? ['rgba(147, 51, 234, 0.3)', 'rgba(59, 130, 246, 0.3)', 'rgba(236, 72, 153, 0.3)'][i]
                  : ['rgba(147, 51, 234, 0.1)', 'rgba(59, 130, 246, 0.1)', 'rgba(236, 72, 153, 0.1)'][i],
                animationDelay: `${i * 2}s`,
                left: ['20%', '60%', '40%'][i],
                top: ['20%', '40%', '60%'][i]
              }}
            />
          ))}
        </div>

        {/* Mouse follow effect */}
        <div 
          className="absolute inset-0 transition-opacity duration-500 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, 
              ${isDark ? 'rgba(66, 153, 225, 0.3)' : 'rgba(66, 153, 225, 0.1)'} 0%, 
              transparent 60%)`
          }}
        />

        {/* Grid pattern */}
        <div className="absolute inset-0 transition-opacity duration-500 opacity-10 dark:opacity-20">
          <div className="absolute w-full h-full" 
            style={{
              backgroundImage: 'linear-gradient(90deg, rgba(66, 153, 225, 0.1) 1px, transparent 1px), linear-gradient(rgba(66, 153, 225, 0.1) 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}
          />
        </div>
      </div>

      {/* Content Container */}
      <div className={`relative z-10 w-full max-w-4xl px-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Header Banner */}
        <div className="text-center">
        <div className="flex items-center justify-center"><img src="https://user-images.githubusercontent.com/74038190/214644152-52f47eb3-5e31-4f47-8758-05c9468d5596.gif" alt="Sparkles" width="25" height="25" /> Hi there! I'm </div>
          <h1 className="text-4xl font-bold text-transparent md:text-6xl bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 dark:from-blue-400 dark:via-purple-400 dark:to-teal-400 bg-clip-text animate-gradient">
           Md Tawhid Hasan Rafi
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
            iOS Software Engineer | Swift & SwiftUI Developer
          </p>
        </div>

        {/* Profile Section */}
        <div className="flex flex-col items-center mt-8">
          <div className="relative group">
            <div className="absolute transition-all duration-300 rounded-full -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 group-hover:blur-md group-hover:scale-110" />
            <img
              src="https://avatars.githubusercontent.com/u/173989431?v=4"
              alt="Profile"
              className="relative w-32 h-32 transition-transform duration-300 border-2 rounded-full border-white/20 group-hover:scale-105"
            />
          </div>

          {/* Animated Skill Tags */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {skills.map((skill, index) => (
              <span
                key={skill}
                className="px-3 py-1 text-sm text-gray-600 transition-all duration-300 rounded-full dark:text-gray-300 bg-white/50 dark:bg-white/5 hover:bg-white/80 dark:hover:bg-white/10 hover:scale-110"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: 'fadeInUp 0.5s ease forwards'
                }}
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Bio Section */}
          <div className="mt-6 text-center">
            <div align="center">
            <a href="https://git.io/typing-svg">
            <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=25&duration=3000&pause=500&color=00F7F7&center=true&vCenter=true&width=800&lines=🚀+iOS+Software+Engineer+with+a+Vision;💻+Building+Elegant+SwiftUI+Apps;🔬+Optimizing+iOS+Performance;🎯+Problem+Solver+%26+Innovation+Enthusiast" alt="Animated Typing"/>

            </a>
          </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-8">
            {[
              { icon: <FaGithub size={24} />, href: "https://github.com/hasanRafi2002", hoverColor: "hover:text-gray-800 dark:hover:text-gray-300" },
              { icon: <FaLinkedin size={24} />, href: "https://www.linkedin.com/in/serock01/", hoverColor: "hover:text-blue-600 dark:hover:text-blue-400" },
              { icon: <FaTwitter size={24} />, href: "https://x.com/rafi_hasan_03", hoverColor: "hover:text-blue-500 dark:hover:text-blue-300" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-600 dark:text-gray-400 transform transition-all duration-300 ${social.hoverColor} hover:scale-125`}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1vm7-CmGXOSiyxVyuOBGNAo44jMVOPXsu/view?usp=sharing"
            target="_blank"
            download
            className="relative inline-flex items-center gap-2 px-6 py-3 mt-8 overflow-hidden text-white transition-all duration-300 rounded-lg group hover:scale-105"
          >
            <div className="absolute inset-0 transition-all duration-300 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:opacity-90" />
            <FaDownload className="relative z-10" />
            <span className="relative z-10 font-medium">Download Resume</span>
          </a>
        </div>
      </div>

      {/* Add custom styles for animations */}
      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(20px, -50px) scale(1.1); }
          50% { transform: translate(-20px, 20px) scale(0.9); }
          75% { transform: translate(50px, 50px) scale(1.05); }
        }
        
        .animate-blob {
          animation: blob 10s infinite cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientMove 8s ease infinite;
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default Home;