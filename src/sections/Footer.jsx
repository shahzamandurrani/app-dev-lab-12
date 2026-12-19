import { Box } from '@mui/material';

export default function Footer({ name }) {
  return (
    <Box component="footer" sx={{ bgcolor: '#121B45', color: 'rgba(255,255,255,.7)', py: 3, textAlign: 'center', fontSize: 14 }}>
      © {new Date().getFullYear()} {name} · Built with React &amp; MUI
    </Box>
  );
}
