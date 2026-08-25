// ---------------------------------------------------------------------------
// Edit this file to update your name, links, projects, skills, etc.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Khushi Gupta',
  role: 'Aspiring Software Developer · Java Full Stack Developer',
  tagline:
    "I'm a Computer Science student who builds scalable applications and meaningful digital experiences. I like solving real problems with Java, Data Structures & Algorithms, and modern web technologies.",
  email: 'khushi.gupta@example.com',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
  leetcode: 'https://leetcode.com/',
  resumeUrl: '/resume.pdf', // drop your resume.pdf into /public and this will just work
  location: 'India · Open to remote & on-site roles',
}

export const aboutPoints = [
  {
    bold: 'Core CS fundamentals',
    text: '— Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.',
  },
  {
    bold: 'Full Stack focus',
    text: '— comfortable across the stack with Java, Spring Boot, React, and SQL.',
  },
  {
    bold: 'Hands-on builder',
    text: '— I learn best by shipping academic and personal projects end-to-end.',
  },
  {
    bold: 'Continuous learner',
    text: '— always exploring new tools, patterns, and better ways to solve problems.',
  },
]

export const stats = [
  { num: '4+', label: 'Projects Built' },
  { num: '3+', label: 'Certifications' },
  { num: '1', label: 'CS Degree' },
]

export const skillGroups = [
  {
    label: 'Programming Languages',
    index: '01',
    items: ['Java', 'JavaScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    label: 'Core Computer Science',
    index: '02',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    label: 'Technologies & Tools',
    index: '03',
    items: ['React', 'Spring Boot', 'Git', 'GitHub', 'VS Code', 'MySQL'],
  },
]

export const projects = [
  {
    title: 'Personal Portfolio',
    tag: '01 · WEB',
    glyph: 'P',
    thumb: 'thumb-1',
    desc: 'A modern, responsive portfolio built with React and Vite, featuring smooth scroll animations and a fully responsive layout.',
    tags: ['React', 'Vite', 'CSS3'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Spotify Clone',
    tag: '02 · WEB',
    glyph: 'S',
    thumb: 'thumb-2',
    desc: 'A responsive music-streaming interface inspired by Spotify, built with React and modern frontend tooling.',
    tags: ['React', 'JavaScript', 'CSS3'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Student Grade Calculator',
    tag: '03 · JAVA',
    glyph: 'G',
    thumb: 'thumb-3',
    desc: 'A Java application that calculates student grades, built to demonstrate core object-oriented programming concepts.',
    tags: ['Java', 'OOP'],
    github: '#',
    demo: '#',
  },
  {
    title: 'ATM Management System',
    tag: '04 · JAVA',
    glyph: 'A',
    thumb: 'thumb-4',
    desc: 'A Java project simulating real ATM operations — withdrawals, deposits, and balance checks — with clean transaction logic.',
    tags: ['Java', 'OOP', 'DSA'],
    github: '#',
    demo: '#',
  },
]

export const education = {
  degree: 'Bachelor of Technology — Computer Science Engineering',
  period: '2022 — 2026 · Relevant Coursework',
  coursework: [
    'Data Structures',
    'Algorithms',
    'DBMS',
    'Operating Systems',
    'Object-Oriented Programming',
    'Web Development',
  ],
}

export const certifications = [
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', icon: 'aws' },
  { title: 'Java Full Stack Development', issuer: 'Virtual Internship', icon: 'intern' },
  { title: 'Problem Solving (Basic)', issuer: 'HackerRank', icon: 'badge' },
]

export const codingProfiles = [
  { name: 'GitHub', handle: 'github.com/khushigupta', url: profile.github, icon: 'github' },
  { name: 'LeetCode', handle: 'leetcode.com/khushigupta', url: profile.leetcode, icon: 'leetcode' },
  { name: 'LinkedIn', handle: 'linkedin.com/in/khushigupta', url: profile.linkedin, icon: 'linkedin' },
]

export const navItems = [
  { href: '#home', label: 'home' },
  { href: '#about', label: 'about' },
  { href: '#skills', label: 'skills' },
  { href: '#projects', label: 'projects' },
  { href: '#education', label: 'education' },
  { href: '#certifications', label: 'certs' },
  { href: '#contact', label: 'contact' },
]
