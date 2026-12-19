import { Avatar, Box, Button, Container, Stack, Typography } from '@mui/material';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import { GRADIENT } from '../theme.js';
import { initials } from '../format.js';
import { scrollToSection } from '../utils/scroll.js';
import ContactLine from '../components/ContactLine.jsx';

// Profile data arrives from App; the layout stacks naturally on phones.
export default function Hero({ profile }) {
  return (
    <Box component="section" aria-label="Introduction" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: GRADIENT, color: '#fff', pt: { xs: 14, md: 10 }, pb: { xs: 10, md: 8 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' }, gap: { xs: 6, md: 8 }, alignItems: 'center' }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ color: 'secondary.main', fontWeight: 700, mb: 1.5 }}>
              Hi, I'm {profile.name.split(' ')[0]} 👋
            </Typography>
            <Typography component="h1" data-testid="landing-name" sx={{ fontSize: { xs: 42, sm: 56, md: 68 }, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', overflowWrap: 'anywhere' }}>
              {profile.name}
            </Typography>
            <Typography sx={{ fontSize: { xs: 18, md: 21 }, lineHeight: 1.6, mt: 2, opacity: 0.9 }}>
              {profile.headline}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, alignItems: { xs: 'stretch', sm: 'center' } }}>
              <Button variant="contained" color="secondary" size="large" startIcon={<FileDownloadOutlined />} href={profile.resume} download data-testid="download-resume">
                Download Resume
              </Button>
              <Button variant="outlined" color="inherit" size="large" startIcon={<EmailOutlined />} onClick={() => scrollToSection('contact')}>
                Contact Me
              </Button>
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ mt: 4, fontSize: 14, overflowWrap: 'anywhere' }}>
              <ContactLine icon={<PlaceOutlined fontSize="small" />}>{profile.city}</ContactLine>
              <ContactLine icon={<EmailOutlined fontSize="small" />} href={`mailto:${profile.email}`}>{profile.email}</ContactLine>
            </Stack>
          </Box>
          <Avatar src={profile.photo} alt={profile.name} sx={{ width: { xs: 240, sm: 300, md: 360 }, height: { xs: 240, sm: 300, md: 360 }, maxWidth: '100%', justifySelf: 'center', border: '6px solid #fff', bgcolor: 'secondary.main', color: 'primary.main', fontSize: 80, fontWeight: 800, boxShadow: 6 }}>
            {initials(profile.name)}
          </Avatar>
        </Box>
      </Container>
    </Box>
  );
}
