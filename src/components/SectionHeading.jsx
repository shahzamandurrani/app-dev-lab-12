import { Typography } from '@mui/material';

// Small orange label above a big heading, e.g. "ABOUT ME" / "Who I am".
export default function SectionHeading({ eyebrow, title, align = 'left', sx }) {
  return (
    <>
      <Typography sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', fontSize: 13, textAlign: align }}>
        {eyebrow}
      </Typography>
      <Typography variant="h4" component="h2" sx={{ fontSize: { xs: 28, md: 38 }, textAlign: align, mb: { xs: 4, md: 6 }, ...sx }}>
        {title}
      </Typography>
    </>
  );
}
