import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Box,
  Button,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.2s',
  '&:hover': {
    transform: 'translateY(-5px)',
  },
}));

const stories = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Software Engineer at Google',
    image: 'https://source.unsplash.com/random/400x300?portrait=1',
    story: 'NextStepHub helped me identify my passion for technology and guided me through the process of becoming a software engineer. The personalized career guidance was invaluable.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Data Scientist at Amazon',
    image: 'https://source.unsplash.com/random/400x300?portrait=2',
    story: 'The career assessment tools and expert advice from NextStepHub were crucial in helping me transition from finance to data science. I couldn\'t be happier with my career choice.',
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Product Manager at Microsoft',
    image: 'https://source.unsplash.com/random/400x300?portrait=3',
    story: 'Thanks to NextStepHub\'s guidance, I discovered my leadership potential and found the perfect role in product management. The platform\'s resources were incredibly helpful.',
  },
];

const SuccessStories = () => {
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
          Success Stories
        </Typography>

        <Grid container spacing={4}>
          {stories.map((story) => (
            <Grid item key={story.id} xs={12} md={4}>
              <StyledCard>
                <CardMedia
                  component="img"
                  height="200"
                  image={story.image}
                  alt={story.name}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2">
                    {story.name}
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    color="primary"
                    gutterBottom
                  >
                    {story.role}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {story.story}
                  </Typography>
                </CardContent>
              </StyledCard>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="h5" gutterBottom>
            Ready to Start Your Success Story?
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate('/signup')}
            sx={{ mt: 2 }}
          >
            Get Started Today
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default SuccessStories; 