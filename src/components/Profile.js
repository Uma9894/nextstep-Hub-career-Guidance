import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Avatar,
  Grid,
  TextField,
  Button,
  IconButton,
  Fade,
  Slide,
  Divider,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab,
  Card,
  CardContent,
  Drawer,
  useTheme,
  useMediaQuery,
  styled
} from '@mui/material';
import {
  Edit as EditIcon,
  Save as SaveIcon,
  ArrowBack as ArrowBackIcon,
  Work as WorkIcon,
  School as SchoolIcon,
  EmojiEvents as EmojiEventsIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationOnIcon,
  CalendarToday as CalendarTodayIcon,
  AccountCircle as AccountCircleIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Payment as PaymentIcon,
  Language as LanguageIcon,
  AddAPhoto as AddAPhotoIcon,
  Delete as DeleteIcon,
  Dashboard as DashboardIcon,
  Person as PersonIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  margin: theme.spacing(2, 0),
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  borderRadius: '15px',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  transition: 'transform 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
  },
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 150,
  height: 150,
  margin: '0 auto',
  border: '4px solid #2196F3',
  boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
}));

const StyledChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  backgroundColor: '#e3f2fd',
  color: '#1976d2',
  '&:hover': {
    backgroundColor: '#bbdefb',
  },
}));

const ImageUploadButton = styled('label')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  cursor: 'pointer',
  '& input': {
    display: 'none'
  }
}));

const Profile = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [profileImagePreview, setProfileImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState(0);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 234 567 8900',
    location: 'New York, USA',
    bio: 'Passionate about technology and career development',
    experience: '5 years in Software Development',
    education: 'BS in Computer Science',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker'],
    achievements: ['Best Employee Award 2023', 'Project of the Year 2022'],
    joinDate: 'January 2023',
    lastLogin: '2024-03-15',
    accountType: 'Premium',
    subscriptionStatus: 'Active',
    paymentMethod: 'Credit Card',
    language: 'English',
    notifications: {
      email: true,
      push: true,
      careerAlerts: true,
      jobRecommendations: true
    }
  });

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleChange = (field) => (event) => {
    setProfile({ ...profile, [field]: event.target.value });
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfileImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageDelete = () => {
    setProfileImage(null);
    setProfileImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const renderEditableField = (field, label, type = 'text', multiline = false) => (
    isEditing ? (
      <TextField
        fullWidth
        label={label}
        value={profile[field]}
        onChange={handleChange(field)}
        type={type}
        multiline={multiline}
        rows={multiline ? 3 : 1}
        sx={{ mb: 2 }}
      />
    ) : (
      <Typography variant="body1" color="text.secondary">
        {profile[field]}
      </Typography>
    )
  );

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
    { text: 'Profile', icon: <PersonIcon />, path: '/profile' },
    { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
    { text: 'Help', icon: <HelpIcon />, path: '/help' },
  ];

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>NextStepHub</Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem 
            key={item.text} 
            onClick={() => {
              navigate(item.path);
              setMobileOpen(false);
            }}
            sx={{ cursor: 'pointer' }}
          >
            <ListItemIcon sx={{ color: 'primary.main' }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem 
          onClick={() => {
            navigate('/');
            setMobileOpen(false);
          }}
          sx={{ cursor: 'pointer' }}
        >
          <ListItemIcon sx={{ color: 'primary.main' }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%)' }}>
      <Box
        component="nav"
        sx={{ width: { sm: 250 }, flexShrink: { sm: 0 } }}
      >
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true,
            }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': { 
                boxSizing: 'border-box', 
                width: 250,
                background: 'linear-gradient(135deg, #ffffff 0%, #e3f2fd 100%)',
                backdropFilter: 'blur(10px)',
              },
            }}
          >
            {drawer}
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', sm: 'block' },
              '& .MuiDrawer-paper': { 
                boxSizing: 'border-box', 
                width: 250,
                background: 'linear-gradient(135deg, #ffffff 0%, #e3f2fd 100%)',
                backdropFilter: 'blur(10px)',
              },
            }}
            open
          >
            {drawer}
          </Drawer>
        )}
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - 250px)` },
          ml: { sm: '250px' },
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <IconButton 
              onClick={() => navigate('/dashboard')}
              sx={{ mr: 2, color: 'primary.main' }}
            >
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
              Profile
            </Typography>
            {!isEditing ? (
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                onClick={handleEdit}
                sx={{
                  background: 'linear-gradient(135deg, #1976d2 0%, #64b5f6 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)'
                  }
                }}
              >
                Edit Profile
              </Button>
            ) : (
              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSave}
                sx={{
                  background: 'linear-gradient(135deg, #1976d2 0%, #64b5f6 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)'
                  }
                }}
              >
                Save Changes
              </Button>
            )}
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Fade in timeout={1000}>
                <StyledPaper>
                  <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <ImageUploadButton>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        ref={fileInputRef}
                      />
                      <ProfileAvatar
                        src={profileImagePreview || '/default-avatar.png'}
                        alt={profile.name}
                      >
                        {!profileImagePreview && profile.name.charAt(0)}
                      </ProfileAvatar>
                      {isEditing && (
                        <Box sx={{ mt: 1 }}>
                          <Button
                            component="span"
                            startIcon={<AddAPhotoIcon />}
                            sx={{ color: 'primary.main' }}
                          >
                            Change Photo
                          </Button>
                          {profileImagePreview && (
                            <Button
                              startIcon={<DeleteIcon />}
                              onClick={handleImageDelete}
                              sx={{ color: 'error.main', ml: 1 }}
                            >
                              Remove
                            </Button>
                          )}
                        </Box>
                      )}
                    </ImageUploadButton>
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {profile.name}
                  </Typography>
                  <Typography color="text.secondary" gutterBottom>
                    {profile.location}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {profile.bio}
                  </Typography>
                </StyledPaper>
              </Fade>
            </Grid>

            <Grid item xs={12} md={8}>
              <Slide direction="up" in timeout={1000}>
                <StyledPaper>
                  <Typography variant="h6" gutterBottom>
                    Personal Information
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Name"
                        name="name"
                        value={profile.name}
                        onChange={handleChange('name')}
                        disabled={!isEditing}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange('email')}
                        disabled={!isEditing}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Phone"
                        name="phone"
                        value={profile.phone}
                        onChange={handleChange('phone')}
                        disabled={!isEditing}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Location"
                        name="location"
                        value={profile.location}
                        onChange={handleChange('location')}
                        disabled={!isEditing}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Bio"
                        name="bio"
                        value={profile.bio}
                        onChange={handleChange('bio')}
                        disabled={!isEditing}
                      />
                    </Grid>
                  </Grid>
                </StyledPaper>
              </Slide>

              <Slide direction="up" in timeout={1000} style={{ transitionDelay: '200ms' }}>
                <StyledPaper sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Experience
                  </Typography>
                  {renderEditableField('experience', 'Experience')}
                </StyledPaper>
              </Slide>

              <Slide direction="up" in timeout={1000} style={{ transitionDelay: '400ms' }}>
                <StyledPaper sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Education
                  </Typography>
                  {renderEditableField('education', 'Education')}
                </StyledPaper>
              </Slide>

              <Slide direction="up" in timeout={1000} style={{ transitionDelay: '600ms' }}>
                <StyledPaper sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Skills
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {profile.skills.map((skill, index) => (
                      <StyledChip 
                        key={index} 
                        label={skill}
                        onDelete={isEditing ? () => {
                          const newSkills = profile.skills.filter((_, i) => i !== index);
                          setProfile({ ...profile, skills: newSkills });
                        } : undefined}
                      />
                    ))}
                    {isEditing && (
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          const newSkill = prompt('Enter new skill:');
                          if (newSkill) {
                            setProfile({ ...profile, skills: [...profile.skills, newSkill] });
                          }
                        }}
                        sx={{ ml: 1 }}
                      >
                        Add Skill
                      </Button>
                    )}
                  </Box>
                </StyledPaper>
              </Slide>

              <Slide direction="up" in timeout={1000} style={{ transitionDelay: '800ms' }}>
                <StyledPaper sx={{ mt: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    Achievements
                  </Typography>
                  <List>
                    {profile.achievements.map((achievement, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <EmojiEventsIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText 
                          primary={isEditing ? (
                            <TextField
                              fullWidth
                              label={`Achievement ${index + 1}`}
                              value={achievement}
                              onChange={(e) => {
                                const newAchievements = [...profile.achievements];
                                newAchievements[index] = e.target.value;
                                setProfile({ ...profile, achievements: newAchievements });
                              }}
                            />
                          ) : achievement}
                        />
                      </ListItem>
                    ))}
                    {isEditing && (
                      <ListItem>
                        <Button
                          variant="outlined"
                          startIcon={<EmojiEventsIcon />}
                          onClick={() => {
                            const newAchievement = prompt('Enter new achievement:');
                            if (newAchievement) {
                              setProfile({ ...profile, achievements: [...profile.achievements, newAchievement] });
                            }
                          }}
                        >
                          Add Achievement
                        </Button>
                      </ListItem>
                    )}
                  </List>
                </StyledPaper>
              </Slide>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Profile; 