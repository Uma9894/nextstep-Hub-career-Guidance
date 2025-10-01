import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CareerInfo from './CareerInfo'; // Import the new component
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  styled,
  Grid,
  Card,
  CardContent,
  CardMedia,
  TextField,
  Fade,
  Slide,
  Zoom,
  Paper,
  keyframes,
  CardActions
} from '@mui/material';
import {
  Menu as MenuIcon,
  Person,
  School,
  Work,
  Help,
  Login,
  HowToReg,
  Dashboard,
  EmojiEvents,
  Search as SearchIcon,
  TrendingUp,
  Group,
  Lightbulb,
  ArrowForward,
  CheckCircle,
  Star,
  Home as HomeIcon,
  Code,
  HealthAndSafety,
  AccountBalance,
  Psychology,
  Engineering,
  Security,
  Nature,
  People,
  DesignServices,
  Article,
  LocalHospital,
  Agriculture,
  Hotel,
  Flight,
  WorkspacePremium,
  Info,
  ContactSupport,
  Chat,
} from '@mui/icons-material';
import { styled as muiStyled } from '@mui/material/styles';

// Animation keyframes
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  backdropFilter: 'blur(10px)',
  backgroundColor: 'rgba(26, 35, 126, 0.8)',
}));

const NavButton = styled(Button)(({ theme }) => ({
  margin: '0 8px',
  color: 'white',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.1)',
    '&::after': {
      transform: 'translateX(0)',
    },
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '2px',
    background: 'white',
    transform: 'translateX(-100%)',
    transition: 'transform 0.3s ease-in-out',
  },
}));

const Logo = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  background: 'linear-gradient(45deg, #fff 30%, #e3f2fd 90%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  marginRight: '32px',
  animation: `${pulse} 2s infinite`,
}));

const HeroSection = muiStyled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #ffffff 0%, #e3f2fd 100%)',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0) 70%)',
    zIndex: 1
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'url("/pattern.png")',
    opacity: 0.1,
    zIndex: 1
  }
}));

const StyledCard = muiStyled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 8px 32px rgba(25, 118, 210, 0.1)',
  transition: 'all 0.3s ease',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  cursor: 'pointer',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 40px rgba(25, 118, 210, 0.15)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
  },
}));

const FeatureIcon = muiStyled(Box)(({ theme }) => ({
  width: 60,
  height: 60,
  borderRadius: '50%',
  background: 'linear-gradient(135deg, #1976d2 0%, #64b5f6 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.spacing(2),
  transition: 'all 0.3s ease-in-out',
  '& svg': {
    fontSize: 30,
    color: '#fff'
  }
}));

const SearchBox = muiStyled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  maxWidth: 600,
  margin: '0 auto',
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 4px 20px rgba(25, 118, 210, 0.1)',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    boxShadow: '0 6px 25px rgba(25, 118, 210, 0.15)',
    transform: 'translateY(-2px)',
  }
}));

const AnimatedButton = styled(Button)(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 15px rgba(25, 118, 210, 0.2)',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: '300%',
    height: '300%',
    background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)',
    transform: 'translate(-50%, -50%) scale(0)',
    transition: 'transform 0.5s ease-out',
  },
  '&:hover::after': {
    transform: 'translate(-50%, -50%) scale(1)',
  }
}));

const FloatingElement = styled(Box)(({ theme }) => ({
  animation: `${float} 3s ease-in-out infinite`,
}));

const careerPaths = [
  {
    name: 'Software Development',
    icon: <Code sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Create innovative software solutions and applications',
  },
  {
    name: 'Healthcare',
    icon: <HealthAndSafety sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Provide medical care and support to patients',
  },
  {
    name: 'Finance',
    icon: <AccountBalance sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Manage money, investments, and financial planning',
  },
  {
    name: 'Engineering',
    icon: <Engineering sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Design and build systems and structures',
  },
  {
    name: 'Psychology',
    icon: <Psychology sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Study human behavior and provide counseling',
  },
  {
    name: 'Data Science',
    icon: <TrendingUp sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Analyze data and extract valuable insights',
  },
  {
    name: 'Marketing',
    icon: <Work sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Develop strategies to promote products',
  },
  {
    name: 'Education',
    icon: <School sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Teach and mentor students',
  },
  {
    name: 'Law',
    icon: <AccountBalance sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Provide legal advice and representation',
  },
  {
    name: 'Architecture',
    icon: <Engineering sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Design buildings and structures',
  },
  {
    name: 'Cybersecurity',
    icon: <Security sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Protect systems from digital threats',
  },
  {
    name: 'Environmental Science',
    icon: <Nature sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Study and protect the environment',
  },
  {
    name: 'Human Resources',
    icon: <People sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Manage employee relations',
  },
  {
    name: 'Graphic Design',
    icon: <DesignServices sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Create visual content',
  },
  {
    name: 'Journalism',
    icon: <Article sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Research and report news',
  },
  {
    name: 'Medicine',
    icon: <LocalHospital sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Diagnose and treat illnesses',
  },
  {
    name: 'Social Work',
    icon: <People sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Help individuals and communities',
  },
  {
    name: 'Agriculture',
    icon: <Agriculture sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Work in farming and food production',
  },
  {
    name: 'Hospitality',
    icon: <Hotel sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Provide services in tourism',
  },
  {
    name: 'Aviation',
    icon: <Flight sx={{ fontSize: 40, color: '#1976d2' }} />,
    description: 'Work in aircraft operations',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [searchQuery, setSearchQuery] = useState('');

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/' },
    { text: 'Career Info', icon: <Work />, path: '/career-info' },
    { text: 'Career Paths', icon: <School />, path: '/career-path' },
    { text: 'Digital Badges', icon: <WorkspacePremium />, path: '/badges' },
    { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
    { text: 'Profile', icon: <Person />, path: '/profile' },
    { text: 'Success Stories', icon: <EmojiEvents />, path: '/success-stories' },
    { text: 'About', icon: <Info />, path: '/about' },
    { text: 'Contact', icon: <ContactSupport />, path: '/contact' },
    { text: 'Help', icon: <Help />, path: '/help' },
    { text: 'Chatbot', icon: <Chat />, path: '/chatbot' },
  ];

  const handleCareerClick = (career) => {
    navigate('/career-path', { state: { selectedCareer: career.name } });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <StyledAppBar position="fixed">
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            NextStepHub
          </Typography>
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            {menuItems.map((item) => (
              <Button
                key={item.text}
                onClick={() => {
                  navigate(item.path);
                  setMobileOpen(false);
                }}
                sx={{ color: 'inherit' }}
              >
                {item.text}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </StyledAppBar>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 240 },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Logo variant="h6">
            NextStepHub
          </Logo>
        </Box>
        <Divider />
        <List>
          {menuItems.map((item) => (
            <ListItem
              key={item.text}
              button
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
        <Divider />
        <List>
          <ListItem button onClick={() => navigate('/login')}>
            <ListItemIcon><Login /></ListItemIcon>
            <ListItemText primary="Login" />
          </ListItem>
          <ListItem button onClick={() => navigate('/signup')}>
            <ListItemIcon><HowToReg /></ListItemIcon>
            <ListItemText primary="Sign Up" />
          </ListItem>
        </List>
      </Drawer>

      <Toolbar /> {/* Spacer for fixed AppBar */}
      
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, flex: 1 }}>
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h2" component="h1" gutterBottom>
            Welcome to NextStepHub
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph>
            Your personalized career guidance platform
          </Typography>
          <Box sx={{ mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/signup')}
              sx={{ mr: 2 }}
            >
              Get Started
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Hero Section */}
      <HeroSection>
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Fade in timeout={1000}>
                <Box>
                  <Typography 
                    variant="h2" 
                    component="h1" 
                    gutterBottom
                    sx={{ 
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #1976d2 0%, #64b5f6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Your Career Journey Starts Here
                  </Typography>
                  <Typography 
                    variant="h5" 
                    color="text.secondary" 
                    paragraph
                    sx={{ mb: 4 }}
                  >
                    Discover your potential, track your progress, and achieve your career goals with NextStepHub.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                    <AnimatedButton 
                      variant="contained" 
                      size="large"
                      onClick={() => navigate('/signup')}
                    >
                      Get Started
                      <ArrowForward sx={{ ml: 1 }} />
                    </AnimatedButton>
                    <AnimatedButton 
                      variant="outlined" 
                      size="large"
                      onClick={() => navigate('/login')}
                    >
                      Sign In
                    </AnimatedButton>
                  </Box>
                </Box>
              </Fade>
            </Grid>
            <Grid item xs={12} md={6}>
              <FloatingElement>
                <Slide direction="left" in timeout={1000}>
                  <Box
                    component="img"
                    src="/hero-image.png"
                    alt="Career Journey"
                    sx={{
                      width: '100%',
                      maxWidth: 500,
                      height: 'auto',
                      display: 'block',
                      margin: '0 auto',
                      filter: 'drop-shadow(0 10px 20px rgba(25, 118, 210, 0.2))',
                    }}
                  />
                </Slide>
              </FloatingElement>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Search Section */}
      <Box sx={{ py: 8, background: '#f5f9ff' }}>
        <Container>
          <Fade in timeout={1000}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography variant="h4" component="h2" gutterBottom>
                Find Your Path
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Search for careers, courses, and opportunities
              </Typography>
            </Box>
          </Fade>
          <Zoom in timeout={1000}>
            <form onSubmit={handleSearch}>
              <SearchBox>
                <SearchIcon sx={{ color: 'primary.main', mr: 2 }} />
                <TextField
                  fullWidth
                  variant="standard"
                  placeholder="Search careers, courses, or opportunities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  sx={{ 
                    '& .MuiInput-underline:before': { borderBottom: 'none' },
                    '& .MuiInput-underline:hover:before': { borderBottom: 'none' }
                  }}
                />
              </SearchBox>
            </form>
          </Zoom>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Fade in timeout={1000}>
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography variant="h4" component="h2" gutterBottom>
                Why Choose NextStepHub?
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Everything you need to succeed in your career journey
              </Typography>
            </Box>
          </Fade>
          <Grid container spacing={4}>
            {careerPaths.map((career) => (
              <Grid item xs={12} sm={6} md={4} key={career.name}>
                <Slide direction="up" in timeout={1000} style={{ transitionDelay: '0ms' }}>
                  <StyledCard onClick={() => handleCareerClick(career)}>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Box sx={{ mb: 2 }}>
                        {career.icon}
                      </Box>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 'bold' }}>
                        {career.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {career.description}
                      </Typography>
                    </CardContent>
                  </StyledCard>
                </Slide>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home; 