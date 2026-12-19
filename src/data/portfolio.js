// All visible content lives here and reaches the sections through App's props.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: 'Shahzaman Durrani',
  rollNo: 'BSSE23011',
  headline: 'Software Engineering student · React & React Native developer',
  email: 'bsse23011@itu.edu.pk',
  // Dummy number permitted by the handout; replace if desired.
  phone: '0300-0000000',
  city: 'Lahore, Pakistan',
  photo: asset('images/profile.svg'),
  resume: asset('resume.pdf'),
  github: 'https://github.com/BSSE23011',
  linkedin: 'https://www.linkedin.com/in/durrani-dev/',
  bio:
    "I'm Shahzaman, a Software Engineering student at Information Technology University, Lahore. " +
    'I enjoy turning ideas into clear, practical interfaces and learning how the pieces of an application work together.\n\n' +
    'This portfolio brings together my coursework and projects. For SE411L, I am working with React, ' +
    'React Native and Material UI, with a focus on reusable components and responsive layouts.',
};

export const skills = ['JavaScript', 'React', 'React Native', 'Material UI', 'HTML', 'Git'];

export const education = [
  {
    degree: 'BS Software Engineering',
    institute: 'Information Technology University, Lahore',
    startYear: 2023,
    endYear: null,
    score: '',
  },
];

// Use real repositories rather than attributing the starter's demo projects to the student.
export const projects = [
  {
    title: 'React & MUI Portfolio',
    description: 'A responsive, one-page portfolio for SE411L Lab 11, with reusable React components, project cards, smooth navigation and a downloadable resume.',
    tech: ['React', 'Material UI', 'Vite'],
    image: asset('images/project-1.svg'),
    githubUrl: 'https://github.com/ITULahore-MobileApp/2026fall-se411l-a-lab-lab11-bsse23011',
  },
  {
    title: 'GitHub Pages',
    description: 'An initial HTML page published with GitHub Pages, connecting a public repository to a live website.',
    tech: ['HTML', 'Git', 'GitHub Pages'],
    image: asset('images/project-2.svg'),
    githubUrl: 'https://github.com/BSSE23011/BSSE23011.github.io',
    liveUrl: 'https://bsse23011.github.io/',
  },
];
