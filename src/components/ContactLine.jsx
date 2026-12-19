import { Stack } from '@mui/material';

// An icon followed by text; becomes a link when `href` is given.
export default function ContactLine({ icon, href, children }) {
  return (
    <Stack
      direction="row"
      component={href ? 'a' : 'div'}
      href={href}
      sx={{ gap: 1, alignItems: 'center', color: 'inherit', textDecoration: 'none', opacity: 0.9, '&:hover': href ? { opacity: 1 } : undefined }}
    >
      {icon}
      <span>{children}</span>
    </Stack>
  );
}
