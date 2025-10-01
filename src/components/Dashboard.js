import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText, 
  IconButton, 
  Typography,
  Grid,
  Card,
  CardContent,
  Container,
  Fade,
  Slide,
  Divider,
  Fab
} from '@mui/material';
import { styled } from '@mui/material/styles';
import HomeIcon from '@mui/icons-material/Home';
import ChatIcon from '@mui/icons-material/Chat';
import PersonIcon from '@mui/icons-material/Person';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpIcon from '@mui/icons-material/Help';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LogoutIcon from '@mui/icons-material/Logout';
import { Close as CloseIcon } from '@mui/icons-material';
import Chatbot from './Chatbot';

const drawerWidth = 240;

const Main = styled('main')(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  marginLeft: drawerWidth,
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  minHeight: '100vh',
}));

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-10px)',
  },
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  borderRadius: '15px',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
}));

const careerTrends = [
  {
    title: 'Top Growing Careers',
    description: 'Data Science, AI/ML, Cybersecurity, and Digital Marketing are among the fastest-growing career paths.',
    icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#2196F3' }} />,
  },
  {
    title: 'Education Requirements',
    description: 'Most high-paying careers require at least a bachelor\'s degree and relevant certifications.',
    icon: <SchoolIcon sx={{ fontSize: 40, color: '#4CAF50' }} />,
  },
  {
    title: 'Job Market Trends',
    description: 'Remote work opportunities are increasing, with hybrid work models becoming the new normal.',
    icon: <WorkIcon sx={{ fontSize: 40, color: '#FF9800' }} />,
  },
  {
    title: 'Success Metrics',
    description: 'Career satisfaction rates are highest in technology, healthcare, and education sectors.',
    icon: <EmojiEventsIcon sx={{ fontSize: 40, color: '#E91E63' }} />,
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [showChatbot, setShowChatbot] = useState(false);

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/dashboard' },
    { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
    { text: 'Help', icon: <HelpIcon />, path: '/help' },
  ];

  const handleLogout = () => {
    // Add logout logic here
    navigate('/');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
            background: 'linear-gradient(180deg, #1976d2 0%, #1565c0 100%)',
            color: 'white',
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            NextStepHub
          </Typography>
        </Box>
        <List>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.text}
              onClick={() => navigate(item.path)}
              sx={{
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'white' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
          <Divider sx={{ my: 2, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
          <ListItem
            button
            onClick={handleLogout}
            sx={{
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <ListItemIcon sx={{ color: 'white' }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      <Main>
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Fade in timeout={1000}>
            <Typography variant="h4" gutterBottom sx={{ mb: 4, color: '#1976D2' }}>
              Welcome to Your Career Dashboard
            </Typography>
          </Fade>

          <Grid container spacing={3}>
            {careerTrends.map((trend, index) => (
              <Grid item xs={12} sm={6} md={3} key={trend.title}>
                <Slide direction="up" in timeout={500 + index * 200}>
                  <StyledCard>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Box sx={{ mb: 2 }}>
                        {trend.icon}
                      </Box>
                      <Typography variant="h6" gutterBottom>
                        {trend.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {trend.description}
                      </Typography>
                    </CardContent>
                  </StyledCard>
                </Slide>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Main>

      {/* Floating Chatbot Button */}
      <Fab
        color="primary"
        aria-label="chat"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          backgroundColor: '#1976d2',
          '&:hover': {
            backgroundColor: '#1565c0',
            transform: 'scale(1.1)',
          },
          transition: 'all 0.3s ease-in-out',
          zIndex: 1000,
        }}
        onClick={() => setShowChatbot(!showChatbot)}
      >
        <ChatIcon />
      </Fab>

      {/* Chatbot Drawer */}
      <Drawer
        anchor="right"
        open={showChatbot}
        onClose={() => setShowChatbot(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '100%', sm: 400 },
            boxSizing: 'border-box',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Career Chatbot</Typography>
          <IconButton onClick={() => setShowChatbot(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Chatbot />
        </Box>
      </Drawer>
    </Box>
  );
};

export default Dashboard; 