
import type { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  name: 'Swati Bharti',
  title: 'Full Stack Developer | AI/ML Enthusiast',
  navLinks: [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ],
  socials: [
    { name: 'GitHub', url: 'https://github.com/Swatibharti46', },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/swati1bharti', },
  ],
  about: "A passionate Computer Science student specializing in IoT and Cyber Security, with a keen interest in building innovative solutions at the intersection of full-stack development and artificial intelligence. With hands-on experience in React, Node.js, and modern web technologies, I've developed projects ranging from AI-powered summarization tools to scalable web services. I thrive in collaborative environments, demonstrated by my leadership roles in student tech communities, and am eager to apply my skills to solve complex challenges and contribute to impactful projects.",
  experiences: [
    {
      role: 'Full Stack Development Intern',
      company: 'Bhart Intern',
      period: 'Jan 2024 – Feb 2024',
      location: 'Remote',
      description: [
        'Built two full-featured websites: a Money Tracker and a personal portfolio web app.',
        'Developed "fleksa", a comprehensive restaurant service provider platform.',
        'Engineered web scrapers to extract food item data from Zomato and Swiggy, feeding it into a Text-to-Image model for image generation.',
      ],
      stack: ['HTML', 'CSS', 'JavaScript']
    },
    {
      role: 'Campus Lead at DSATM',
      company: 'Techfest-IIT Bombay',
      period: 'Aug 2025 – Dec 2025',
      location: 'IIT Bombay, India',
      description: [
        'Led and coordinated with over 500 students on campus in collaboration with university administration.',
        'Spearheaded 6+ initiatives, managing a total student revenue of $5k+.',
        'Organized poster circulation, tech talks, and networking sessions across campuses.',
      ],
      stack: ['Leadership', 'Event Management', 'Community Building']
    },
    {
      role: 'Campus Ambassador',
      company: 'GirlScript Summer of Code',
      period: 'July 2025 – Dec 2025',
      location: 'Remote',
      description: [
        'Represented GSSOC at the campus level, promoting open-source culture and awareness.',
        'Actively engaged students through outreach, referrals, and community-building activities.',
        'Led outreach efforts through various engagement activities to foster participation.',
      ],
      stack: ['Open Source', 'Community Outreach', 'Public Speaking']
    },
  ],
  projects: [
    {
      title: 'Sentinel: Advanced Firewall for APIs',
      description: "An open-source, high-performance firewall for REST & GraphQL APIs. Sentinel uses behavioral anomaly detection (ML) and GraphQL query cost analysis to proactively block sophisticated threats like DoS attacks and data scraping. Features a dynamic rule engine and strict schema enforcement for robust, real-time protection.",
      stack: ['Go (Golang)', 'Python', 'Machine Learning', 'Docker', 'GraphQL', 'REST APIs', 'Lua'],
      githubUrl: 'https://github.com/Swatibharti46/sentinel-api-gateway',
    },
    {
      title: 'Hugging Face Summarization App',
      description: 'An AI-powered document summarization tool using a Hugging Face Transformer model. Integrated a pre-trained NLP model to generate accurate, context-aware summaries for long-form text, achieving 93.6% accuracy.',
      stack: ['NLP', 'React.js', 'Hugging Face Transformers', 'APIs'],
      liveUrl: 'https://ai-hugging-face-summarizer-24.vercel.app/',
      githubUrl: 'https://github.com/Swatibharti46/ai-summarizer',
    },
    {
      title: 'Google Books Finder WebApp',
      description: 'A React-based book discovery platform using the Google Books API. Features dynamic search, filtering, pagination, and a dark/light mode toggle for an enhanced user experience.',
      stack: ['React.js', 'Google Books API', 'Custom CSS', 'Vercel'],
      liveUrl: 'https://book-search-rose.vercel.app/',
      githubUrl: 'https://github.com/Swatibharti46/google-books-finder',
    },
    {
      title: 'TinyURL System - URL Shortener',
      description: 'Designed and implemented a scalable URL shortener service. Utilized Base62 encoding and hashing for unique short URLs and incorporated caching to optimize read performance.',
      stack: ['System Design', 'Python', 'REST APIs', 'Redis (cache)'],
      githubUrl: 'https://github.com/Swatibharti46/tinyurl-system',
    },
    {
      title: 'IoT based Glove for Physically challenged',
      description: 'Selected as one of the most innovative projects in the semester. Used ML models to train 10+ sign languages for text and speech conversion via a Bluetooth speaker, achieving 90.3% accuracy.',
      stack: ['IoT', 'Machine Learning', 'Arduino', 'Bluetooth'],
      githubUrl: 'https://github.com/Swatibharti46/iot-sign-language-glove',
    },
  ],
  skills: {
    frontend: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'SaaS', 'Bootstrap'],
    backend: ['Node.js (basic)', 'REST APIs', 'SQL'],
    tools: ['Git', 'GitHub', 'Debugging