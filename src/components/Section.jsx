import { Box, Container } from '@mui/material';
import SectionHeading from './SectionHeading.jsx';

// GIVEN. The wrapper every content section uses. Each section fills at least
// one screen (minHeight: '100vh') and centres its content vertically; the
// top padding keeps it clear of the fixed NavBar. Study it: it is the
// pattern for your own components - it takes props and renders `children`.
//
//   <Section id="about" eyebrow="About me" title="Who I am"> ...content... </Section>
//
// `id` is what the NavBar scrolls to, so use the ids listed in App.jsx.
export default function Section({ id, eyebrow, title, tint = false, children }) {
  return (
    <Box component="section" id={id} sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', pt: { xs: 12, md: 14 }, pb: { xs: 8, md: 10 }, scrollMarginTop: 0, bgcolor: tint ? '#fff' : 'transparent' }}>
      <Container maxWidth="lg" sx={{ width: '100%' }}>
        <SectionHeading eyebrow={eyebrow} title={title} />
        {children}
      </Container>
    </Box>
  );
}
