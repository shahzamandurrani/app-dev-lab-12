import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { profile, skills } from '../data/portfolio.js';
import { selectEducation, selectProjects } from '../store/portfolioSlice.js';
import NavBar from '../sections/NavBar.jsx';
import Hero from '../sections/Hero.jsx';
import About from '../sections/About.jsx';
import Projects from '../sections/Projects.jsx';
import Education from '../sections/Education.jsx';
import Contact from '../sections/Contact.jsx';
import Footer from '../sections/Footer.jsx';

export default function PortfolioPage() {
  const projects = useSelector(selectProjects);
  const education = useSelector(selectEducation);
  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <Box sx={{ bgcolor: '#F7F8FC', minHeight: '100vh' }}>
      <NavBar name={profile.name} resume={profile.resume} links={navLinks} />
      <Box component="main">
        <Hero profile={profile} />
        <About profile={profile} skills={skills} />
        <Projects projects={projects} />
        <Education education={education} />
        <Contact profile={profile} />
      </Box>
      <Footer name={profile.name} />
    </Box>
  );
}
