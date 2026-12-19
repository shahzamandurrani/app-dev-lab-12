import { Box, Button, Container, IconButton, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import GitHub from '@mui/icons-material/GitHub';
import LinkedIn from '@mui/icons-material/LinkedIn';
import { GRADIENT } from '../theme.js';
import SectionHeading from '../components/SectionHeading.jsx';
import ContactLine from '../components/ContactLine.jsx';

// File, email and telephone actions remain native links.
export default function Contact({ profile }) {
  return (
    <Box id="contact" component="section" sx={{ background: GRADIENT, color: '#fff', minHeight: '100vh', display: 'flex', alignItems: 'center', pt: { xs: 12, md: 14 }, pb: { xs: 8, md: 10 } }}>
      <Container maxWidth="md" sx={{ textAlign: 'center', width: '100%' }}>
        <SectionHeading eyebrow="Contact" title="Let's work together" align="center" sx={{ mb: 2 }} />
        <Typography sx={{ fontSize: 18, opacity: 0.9 }}>Open to internships, projects and collaborations.</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center', mt: 4 }}>
          <Button variant="contained" color="secondary" size="large" startIcon={<EmailOutlined />} href={`mailto:${profile.email}`}>Email me</Button>
          <Button variant="outlined" color="inherit" size="large" startIcon={<FileDownloadOutlined />} href={profile.resume} download>Download Resume</Button>
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ justifyContent: 'center', alignItems: 'center', mt: 5, overflowWrap: 'anywhere' }}>
          {profile.email && <ContactLine icon={<EmailOutlined fontSize="small" />} href={`mailto:${profile.email}`}>{profile.email}</ContactLine>}
          {profile.phone && <ContactLine icon={<PhoneOutlined fontSize="small" />} href={`tel:${profile.phone}`}>{profile.phone}</ContactLine>}
          {profile.city && <ContactLine icon={<PlaceOutlined fontSize="small" />}>{profile.city}</ContactLine>}
        </Stack>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'center', mt: 4 }}>
          {profile.github && <IconButton aria-label="GitHub profile" href={profile.github} target="_blank" rel="noopener noreferrer" sx={{ color: 'inherit', bgcolor: alpha('#fff', 0.12), '&:hover': { bgcolor: alpha('#fff', 0.22) } }}><GitHub /></IconButton>}
          {profile.linkedin && <IconButton aria-label="LinkedIn profile" href={profile.linkedin} target="_blank" rel="noopener noreferrer" sx={{ color: 'inherit', bgcolor: alpha('#fff', 0.12), '&:hover': { bgcolor: alpha('#fff', 0.22) } }}><LinkedIn /></IconButton>}
        </Stack>
      </Container>
    </Box>
  );
}
