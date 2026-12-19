import { Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import GitHub from '@mui/icons-material/GitHub';
import Launch from '@mui/icons-material/Launch';
import { initials } from '../format.js';

// Flexible content keeps the link row at the bottom of equal-height cards.
export default function ProjectCard({ project }) {
  return (
    <Card data-testid="project-card" sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, minWidth: 0 }}>
      {project.image ? (
        <CardMedia component="img" image={project.image} alt={`${project.title} preview`} loading="lazy" sx={{ height: 190, objectFit: 'cover' }} />
      ) : (
        <Box role="img" aria-label={`${project.title} placeholder`} sx={{ height: 190, flexShrink: 0, display: 'grid', placeItems: 'center', bgcolor: 'primary.main', color: 'secondary.main', fontSize: 56, fontWeight: 800 }}>
          {initials(project.title)}
        </Box>
      )}
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography component="h3" variant="h6" gutterBottom>{project.title}</Typography>
        <Typography color="text.secondary" sx={{ lineHeight: 1.7, mb: 2.5 }}>{project.description}</Typography>
        <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
          {project.tech.map((tech, index) => <Chip key={`${tech}-${index}`} label={tech} size="small" variant="outlined" color="secondary" />)}
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 3, pb: 3, gap: 1, flexWrap: 'wrap' }}>
        {project.githubUrl && <Button size="small" startIcon={<GitHub />} href={project.githubUrl} target="_blank" rel="noopener noreferrer">Code</Button>}
        {project.liveUrl && (
          <Button size="small" startIcon={<Launch />} href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo</Button>
        )}
      </CardActions>
    </Card>
  );
}
