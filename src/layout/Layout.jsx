import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import OpenInNew from '@mui/icons-material/OpenInNew';
import WorkOutline from '@mui/icons-material/WorkOutlined';
import SchoolOutlined from '@mui/icons-material/SchoolOutlined';

export const SIDEBAR_WIDTH = 248;

// Given: the manager's pages, one sidebar row each.
const links = [
  { to: '/manage/projects', label: 'Projects', icon: <WorkOutline />, testId: 'nav-projects' },
  { to: '/manage/education', label: 'Academic History', icon: <SchoolOutlined />, testId: 'nav-education' },
];

// One sidebar row. navigate() moves to the page, like navigation.navigate in React
// Native; useLocation() tells the row whether its page is the one open, so it can
// highlight itself (selected) and tell screen readers (aria-current).
function SidebarItem({ link, onNavigate }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const active = pathname === link.to;
  return (
    <ListItemButton
      selected={active}
      aria-current={active ? 'page' : undefined}
      data-testid={link.testId}
      onClick={() => {
        navigate(link.to);
        if (onNavigate) onNavigate(); // closes the drawer on a phone
      }}
      sx={{
        borderRadius: 2,
        mb: 0.5,
        color: 'rgba(255,255,255,0.78)',
        '&.Mui-selected, &.Mui-selected:hover': { bgcolor: '#F5A623', color: '#1B2A6B', fontWeight: 700 },
        '&.Mui-selected .MuiListItemIcon-root': { color: '#1B2A6B' },
      }}
    >
      <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}>{link.icon}</ListItemIcon>
      <ListItemText primary={link.label} slotProps={{ primary: { sx: { fontWeight: 'inherit' } } }} />
    </ListItemButton>
  );
}

function SidebarContent({ onNavigate }) {
  const navigate = useNavigate();
  return (
    <Box sx={{ height: '100%', bgcolor: '#1B2A6B', color: '#fff', display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontWeight: 700, px: 2.5, py: 3 }}>Portfolio manager</Typography>
      <List sx={{ px: 1.5 }}>
        {links.map((link) => (
          <SidebarItem key={link.to} link={link} onNavigate={onNavigate} />
        ))}
      </List>
      {/* Back to the public page: an example of navigate(). */}
      <Box sx={{ mt: 'auto', p: 1.5 }}>
        <ListItemButton
          onClick={() => navigate('/')}
          data-testid="nav-portfolio"
          sx={{ borderRadius: 2, border: '1px solid rgba(255,255,255,0.25)', color: '#fff' }}
        >
          <ListItemIcon sx={{ minWidth: 38, color: 'inherit' }}><OpenInNew /></ListItemIcon>
          <ListItemText primary="View portfolio" />
        </ListItemButton>
      </Box>
    </Box>
  );
}

// Given, complete: a permanent sidebar on md and up; on a phone a top bar with a menu
// button opens the same sidebar as a temporary drawer. The page renders in <Outlet />.
export default function Layout() {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F7F8FC' }}>
      {desktop ? (
        <Drawer variant="permanent" sx={{ width: SIDEBAR_WIDTH, flexShrink: 0, '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, border: 0 } }}>
          <SidebarContent />
        </Drawer>
      ) : (
        <>
          <AppBar position="fixed" elevation={2} sx={{ bgcolor: '#1B2A6B' }}>
            <Toolbar>
              <IconButton color="inherit" edge="start" aria-label="Open sidebar" data-testid="open-sidebar" onClick={() => setOpen(true)}>
                <MenuIcon />
              </IconButton>
              <Typography sx={{ fontWeight: 700, ml: 1 }}>Portfolio manager</Typography>
            </Toolbar>
          </AppBar>
          <Drawer variant="temporary" open={open} onClose={() => setOpen(false)} sx={{ '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH } }}>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </Drawer>
        </>
      )}
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, pt: { xs: 7, md: 0 } }}>
        <Outlet />
      </Box>
    </Box>
  );
}
