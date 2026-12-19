import { Box } from '@mui/material';
import Section from '../components/Section.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

// One, two and three columns at the phone, tablet and desktop breakpoints.
export default function Projects({ projects }) {
  return (
    <Section id="projects" eyebrow="Portfolio" title="Things I've built">
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gridAutoRows: '1fr' }}>
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </Box>
    </Section>
  );
}
