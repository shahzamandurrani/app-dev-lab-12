import { Box, Paper, Typography } from '@mui/material';
import { yearRange } from '../format.js';

// Copy before sorting so the Redux array stays untouched in both views.
export default function EducationTimeline({ education }) {
  const newestFirst = [...education].sort((a, b) => b.startYear - a.startYear);

  if (!newestFirst.length) {
    return <Typography color="text.secondary">No qualifications yet. Add your first qualification in Academic History.</Typography>;
  }

  return (
    <Box component="ol" aria-label="Academic history" sx={{ listStyle: 'none', m: 0, pl: 3, borderLeft: '2px solid', borderColor: 'primary.main' }}>
      {newestFirst.map((entry) => (
        <Paper component="li" variant="outlined" key={entry.id} data-testid="education-entry" sx={{ position: 'relative', p: 3, mb: 3, borderRadius: 3, overflowWrap: 'anywhere', '&:last-child': { mb: 0 }, '&::before': { content: '""', position: 'absolute', left: -32, top: 28, width: 12, height: 12, borderRadius: '50%', bgcolor: 'secondary.main', border: '2px solid white' } }}>
          <Typography color="primary" sx={{ fontWeight: 700, mb: 1 }}>{yearRange(entry)}</Typography>
          <Typography component="h3" variant="h6">{entry.degree}</Typography>
          <Typography color="text.secondary">{entry.institute}</Typography>
          {entry.score && <Typography sx={{ mt: 1 }}>{entry.score}</Typography>}
        </Paper>
      ))}
    </Box>
  );
}
