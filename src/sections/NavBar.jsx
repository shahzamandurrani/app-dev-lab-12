import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useScrollTrigger,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import { initials } from '../format.js';
import { scrollToSection, scrollToTop } from '../utils/scroll.js';

// Fixed top bar: transparent over the hero, solid white once you scroll.
// links: [{ id, label }] - one per section that is on the page.
export default function NavBar({ name, resume, links }) {
  const navigate = useNavigate();
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 40 });
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 3 : 0}
        sx={{
          bgcolor: scrolled ? alpha('#fff', 0.92) : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          color: scrolled ? 'primary.main' : '#fff',
          transition: 'all .25s',
          displayPrint: 'none',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1 }}>
            <Box onClick={scrollToTop} sx={{ display: 'flex', alignItems: 'center', gap: 1.25, cursor: 'pointer', flexGrow: 1 }}>
              <Box sx={{ width: 38, height: 38, borderRadius: 2, bgcolor: 'secondary.main', color: '#1B2A6B', display: 'grid', placeItems: 'center', fontWeight: 800 }}>
                {initials(name)}
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: 18, display: { xs: 'none', sm: 'block' } }}>{name}</Typography>
            </Box>

            {desktop ? (
              links.map((link) => (
                <Button key={link.id} color="inherit" onClick={() => scrollToSection(link.id)} sx={{ fontWeight: 600 }}>
                  {link.label}
                </Button>
              ))
            ) : (
              <IconButton color="inherit" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
                <MenuIcon />
              </IconButton>
            )}

            <Button variant="contained" color="secondary" data-testid="open-manager" onClick={() => navigate('/manage/projects')} sx={{ flexShrink: 0 }}>
              Manage portfolio
            </Button>

            {desktop && resume && (
              <Button
                href={resume}
                download
                startIcon={<FileDownloadOutlined />}
                variant={scrolled ? 'contained' : 'outlined'}
                color={scrolled ? 'primary' : 'inherit'}
                size="small"
                sx={{ ml: 1, borderColor: scrolled ? undefined : alpha('#fff', 0.6) }}
              >
                Resume
              </Button>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* mobile menu */}
      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <List sx={{ width: 240, pt: 2 }}>
          {links.map((link) => (
            <ListItemButton
              key={link.id}
              onClick={() => {
                setMenuOpen(false);
                setTimeout(() => scrollToSection(link.id), 250); // after the drawer closes
              }}
            >
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
