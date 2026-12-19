import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import BadgeOutlined from '@mui/icons-material/BadgeOutlined';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import PhoneOutlined from '@mui/icons-material/PhoneOutlined';
import PlaceOutlined from '@mui/icons-material/PlaceOutlined';
import Section from '../components/Section.jsx';

// Keep the repeated fact layout together and omit details that were not supplied.
function Fact({ icon, label, value }) {
  if (!value?.trim()) return null;

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: 2, bgcolor: 'primary.main', color: 'common.white', display: 'grid', placeItems: 'center' }}>
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" color="text.secondary">{label}</Typography>
        <Typography sx={{ fontWeight: 600, overflowWrap: 'anywhere' }}>{value}</Typography>
      </Box>
    </Stack>
  );
}

export default function About({ profile, skills }) {
  return (
    <Section id="about" eyebrow="About me" title="Who I am">
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' }, gap: { xs: 4, md: 6 }, alignItems: 'start' }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 18, lineHeight: 1.85, whiteSpace: 'pre-line', color: 'text.secondary' }}>{profile.bio}</Typography>
          <Typography component="h3" variant="h6" sx={{ mt: 4, mb: 2 }}>Skills</Typography>
          <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
            {skills.map((skill) => <Chip key={skill} label={skill} sx={{ color: 'primary.main', fontWeight: 600 }} />)}
          </Stack>
        </Box>
        <Card sx={{ borderRadius: 3, minWidth: 0 }}>
          <CardContent sx={{ p: { xs: 3, sm: 4 }, '&:last-child': { pb: { xs: 3, sm: 4 } } }}>
            <Typography component="h3" variant="h6" sx={{ mb: 3 }}>Quick facts</Typography>
            <Stack spacing={3}>
              <Fact icon={<BadgeOutlined />} label="Roll number" value={profile.rollNo} />
              <Fact icon={<PlaceOutlined />} label="Based in" value={profile.city} />
              <Fact icon={<EmailOutlined />} label="Email" value={profile.email} />
              <Fact icon={<PhoneOutlined />} label="Phone" value={profile.phone} />
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Section>
  );
}
