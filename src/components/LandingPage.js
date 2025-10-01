import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Button, Container, Typography, Box, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroSection = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
  color: 'white',
  padding: theme.spacing(15, 0),
  textAlign: 'center',
}));

const StyledButton = styled(Button)(({ theme }) => ({
  margin: theme.spacing(1),
  borderRadius: 25,
  padding: '10px 30px',
  fontSize: '1.1rem',
  textTransform: 'none',
}));

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <AppBar position="static" color="default" elevation={1}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: '#2196F3', fontWeight: 'bold' }}>
            NextStepHub
          </Typography>
          <Button color="inherit" onClick={() => navigate('/')}>Home</Button>
          <Button color="inherit" onClick={() => navigate('/success-stories')}>Success Stories</Button>
          <Button color="inherit" onClick={() => navigate('/about')}>About Us</Button>
          <Button color="inherit" onClick={() => navigate('/contact')}>Contact Us</Button>
          <StyledButton variant="outlined" color="primary" onClick={() => navigate('/login')}>
            Login
          </StyledButton>
          <StyledButton variant="contained" color="primary" onClick={() => navigate('/signup')}>
            Sign Up
          </StyledButton>
        </Toolbar>
      </AppBar>

      <HeroSection>
        <Container>
          <Typography variant="h2" component="h1" gutterBottom>
            Your Career Journey Starts Here
          </Typography>
          <Typography variant="h5" component="h2" gutterBottom>
            Discover your path to success with personalized career guidance
          </Typography>
          <StyledButton
            variant="contained"
            color="secondary"
            size="large"
            onClick={() => navigate('/dashboard')}
            sx={{ mt: 4 }}
          >
            Get Started
          </StyledButton>
        </Container>
      </HeroSection>

      <Container sx={{ mt: 8, mb: 8 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Typography variant="h5" gutterBottom>
                Personalized Guidance
              </Typography>
              <Typography>
                Get tailored career advice based on your skills, interests, and goals
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Typography variant="h5" gutterBottom>
                Expert Support
              </Typography>
              <Typography>
                Connect with career experts and mentors who can guide you
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box textAlign="center">
              <Typography variant="h5" gutterBottom>
                Career Resources
              </Typography>
              <Typography>
                Access valuable resources and tools to boost your career growth
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default LandingPage; 