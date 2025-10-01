import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Box,
  Button,
  Paper,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SchoolIcon from '@mui/icons-material/School';
import GroupIcon from '@mui/icons-material/Group';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PsychologyIcon from '@mui/icons-material/Psychology';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
  transition: 'transform 0.2s',
  '&:hover': {
    transform: 'translateY(-5px)',
  },
}));

const features = [
  {
    icon: <SchoolIcon sx={{ fontSize: 40 }} />,
    title: 'Expert Guidance',
    description: 'Our team of career experts provides personalized advice to help you make informed decisions about your career path.',
  },
  {
    icon: <GroupIcon sx={{ fontSize: 40 }} />,
    title: 'Community Support',
    description: 'Join a community of like-minded professionals and share experiences, challenges, and success stories.',
  },
  {
    icon: <EmojiEventsIcon sx={{ fontSize: 40 }} />,
    title: 'Proven Success',
    description: 'Thousands of users have successfully found their dream careers through our platform.',
  },
  {
    icon: <PsychologyIcon sx={{ fontSize: 40 }} />,
    title: 'AI-Powered Insights',
    description: 'Our advanced AI chatbot provides instant career guidance and answers to your questions.',
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5', py: 4 }}>
      <Container>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{ mb: 4 }}
        >
          Back to Home
        </Button>

        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          align="center"
          color="primary"
          sx={{ mb: 6 }}
        >
          About NextStepHub
        </Typography>

        <Typography
          variant="h5"
          align="center"
          color="text.secondary"
          paragraph
          sx={{ mb: 8 }}
        >
          Empowering individuals to make informed career decisions through personalized guidance,
          expert support, and cutting-edge technology.
        </Typography>

        <Grid container spacing={4} sx={{ mb: 8 }}>
          {features.map((feature, index) => (
            <Grid item key={index} xs={12} sm={6} md={3}>
              <StyledPaper elevation={3}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </StyledPaper>
            </Grid>
          ))}
        </Grid>

        <Paper elevation={3} sx={{ p: 4, mb: 8 }}>
          <Typography variant="h4" gutterBottom align="center" color="primary">
            Our Mission
          </Typography>
          <Typography variant="body1" paragraph align="center">
            At NextStepHub, we believe that everyone deserves access to quality career guidance.
            Our mission is to empower individuals with the knowledge, tools, and support they need
            to make informed decisions about their professional future. We combine expert insights
            with cutting-edge technology to provide a comprehensive career guidance platform that
            helps people discover their true potential and achieve their career goals.
          </Typography>
        </Paper>

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h5" gutterBottom>
            Ready to Start Your Career Journey?
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate('/signup')}
            sx={{ mt: 2 }}
          >
            Join NextStepHub Today
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default About; 