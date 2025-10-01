import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Tooltip,
  Tabs,
  Tab,
  LinearProgress,
  Avatar,
  Badge,
  Rating,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
} from '@mui/material';
import {
  Share as ShareIcon,
  Verified as VerifiedIcon,
  ContentCopy as CopyIcon,
  LinkedIn as LinkedInIcon,
  Description as DescriptionIcon,
  EmojiEvents,
  TrendingUp,
  Group,
  Star,
  WorkspacePremium,
  MilitaryTech,
  AutoGraph,
} from '@mui/icons-material';
import { ethers } from 'ethers';

// Mock blockchain contract address and ABI
const BADGE_CONTRACT_ADDRESS = '0x...'; // Replace with actual contract address
const BADGE_CONTRACT_ABI = []; // Replace with actual ABI

// Mock data for badges
const badgeCategories = [
  { id: 'all', label: 'All Badges' },
  { id: 'technical', label: 'Technical' },
  { id: 'soft-skills', label: 'Soft Skills' },
  { id: 'leadership', label: 'Leadership' },
];

const badgeLevels = {
  bronze: { color: '#cd7f32', icon: <Star /> },
  silver: { color: '#c0c0c0', icon: <MilitaryTech /> },
  gold: { color: '#ffd700', icon: <EmojiEvents /> },
  platinum: { color: '#e5e4e2', icon: <WorkspacePremium /> },
};

const mockBadges = [
  {
    id: 1,
    title: 'Web Development Mastery',
    description: 'Completed all web development courses with distinction',
    image: '/badges/web-dev.png',
    date: '2024-04-10',
    category: 'technical',
    level: 'gold',
    progress: 100,
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    endorsements: 15,
    rarity: 'rare',
    metadata: {
      issuer: 'NextStepHub',
      verificationUrl: 'https://verify.nextstephub.com/badge/1',
    },
  },
  {
    id: 2,
    title: 'Team Leadership',
    description: 'Demonstrated exceptional leadership in team projects',
    image: '/badges/leadership.png',
    date: '2024-04-05',
    category: 'leadership',
    level: 'silver',
    progress: 75,
    skills: ['Communication', 'Project Management', 'Team Building'],
    endorsements: 8,
    rarity: 'uncommon',
    metadata: {
      issuer: 'NextStepHub',
      verificationUrl: 'https://verify.nextstephub.com/badge/2',
    },
  },
];

// Add new mock data for course progress
const mockCourseProgress = {
  'web-dev': {
    currentModule: 'React Advanced',
    progress: 75,
    lastActivity: '2024-04-15T10:30:00',
    nextMilestone: 'Project Submission',
    estimatedCompletion: '2024-04-20',
    verificationSteps: [
      { id: 1, name: 'Course Enrollment', status: 'completed' },
      { id: 2, name: 'Module 1: HTML/CSS', status: 'completed' },
      { id: 3, name: 'Module 2: JavaScript', status: 'completed' },
      { id: 4, name: 'Module 3: React Basics', status: 'completed' },
      { id: 5, name: 'Module 4: React Advanced', status: 'in-progress' },
      { id: 6, name: 'Final Project', status: 'pending' },
      { id: 7, name: 'Verification', status: 'pending' }
    ]
  },
  'leadership': {
    currentModule: 'Team Management',
    progress: 60,
    lastActivity: '2024-04-14T15:45:00',
    nextMilestone: 'Case Study Submission',
    estimatedCompletion: '2024-04-25',
    verificationSteps: [
      { id: 1, name: 'Course Enrollment', status: 'completed' },
      { id: 2, name: 'Module 1: Leadership Basics', status: 'completed' },
      { id: 3, name: 'Module 2: Communication', status: 'completed' },
      { id: 4, name: 'Module 3: Team Management', status: 'in-progress' },
      { id: 5, name: 'Module 4: Conflict Resolution', status: 'pending' },
      { id: 6, name: 'Case Study', status: 'pending' },
      { id: 7, name: 'Verification', status: 'pending' }
    ]
  }
};

const DigitalBadgeSystem = () => {
  const [badges, setBadges] = useState([]);
  const [selectedBadge, setSelectedBadge] = useState(null);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [verificationDialogOpen, setVerificationDialogOpen] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [analytics, setAnalytics] = useState({
    totalBadges: 0,
    averageLevel: 0,
    completionRate: 0,
    endorsements: 0,
  });
  const [courseProgress, setCourseProgress] = useState({});
  const [verificationStatus, setVerificationStatus] = useState({});
  const [progressInterval, setProgressInterval] = useState(null);

  useEffect(() => {
    loadBadges();
    calculateAnalytics();
    loadCourseProgress();
    startProgressTracking();
    return () => {
      if (progressInterval) clearInterval(progressInterval);
    };
  }, []);

  const loadBadges = async () => {
    try {
      // Connect to blockchain
      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(
        BADGE_CONTRACT_ADDRESS,
        BADGE_CONTRACT_ABI,
        provider
      );

      // Get user's badges
      const signer = await provider.getSigner();
      const userAddress = await signer.getAddress();
      const userBadges = await contract.getUserBadges(userAddress);

      // For now, use mock data
      setBadges(mockBadges);
    } catch (error) {
      console.error('Error loading badges:', error);
      setBadges(mockBadges);
    }
  };

  const calculateAnalytics = () => {
    const total = badges.length;
    const levels = badges.map(b => {
      switch(b.level) {
        case 'bronze': return 1;
        case 'silver': return 2;
        case 'gold': return 3;
        case 'platinum': return 4;
        default: return 0;
      }
    });
    const avgLevel = levels.reduce((a, b) => a + b, 0) / total;
    const completion = (badges.filter(b => b.progress === 100).length / total) * 100;
    const totalEndorsements = badges.reduce((sum, b) => sum + b.endorsements, 0);

    setAnalytics({
      totalBadges: total,
      averageLevel: avgLevel,
      completionRate: completion,
      endorsements: totalEndorsements,
    });
  };

  const loadCourseProgress = () => {
    // In a real app, this would fetch from an API
    setCourseProgress(mockCourseProgress);
  };

  const startProgressTracking = () => {
    const interval = setInterval(() => {
      updateProgress();
    }, 30000); // Update every 30 seconds
    setProgressInterval(interval);
  };

  const updateProgress = () => {
    // Simulate progress updates
    setCourseProgress(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(courseId => {
        const progress = updated[courseId];
        if (progress.progress < 100) {
          progress.progress = Math.min(progress.progress + 1, 100);
          progress.lastActivity = new Date().toISOString();
          
          // Update verification steps
          progress.verificationSteps = progress.verificationSteps.map(step => {
            if (step.status === 'in-progress' && progress.progress >= 100) {
              return { ...step, status: 'completed' };
            }
            return step;
          });
        }
      });
      return updated;
    });
  };

  const getVerificationStatus = (badgeId) => {
    const courseId = badgeId === 1 ? 'web-dev' : 'leadership';
    const progress = courseProgress[courseId];
    if (!progress) return null;

    const completedSteps = progress.verificationSteps.filter(step => step.status === 'completed').length;
    const totalSteps = progress.verificationSteps.length;
    const verificationProgress = (completedSteps / totalSteps) * 100;

    return {
      progress: verificationProgress,
      currentStep: progress.verificationSteps.find(step => step.status === 'in-progress')?.name || 'Completed',
      nextStep: progress.verificationSteps.find(step => step.status === 'pending')?.name,
      lastUpdated: progress.lastActivity,
      estimatedCompletion: progress.estimatedCompletion
    };
  };

  const handleCategoryChange = (event, newValue) => {
    setSelectedCategory(newValue);
  };

  const filteredBadges = badges.filter(badge => 
    selectedCategory === 'all' || badge.category === selectedCategory
  );

  const getRarityColor = (rarity) => {
    switch(rarity) {
      case 'common': return '#4CAF50';
      case 'uncommon': return '#2196F3';
      case 'rare': return '#9C27B0';
      case 'legendary': return '#FF9800';
      default: return '#757575';
    }
  };

  const handleShare = (badge) => {
    setSelectedBadge(badge);
    setShareDialogOpen(true);
  };

  const handleVerify = (badge) => {
    setSelectedBadge(badge);
    setVerificationDialogOpen(true);
    // Simulate verification
    setVerificationResult({
      valid: true,
      message: 'Badge verified successfully!',
      timestamp: new Date().toISOString(),
    });
  };

  const copyVerificationUrl = () => {
    if (selectedBadge) {
      navigator.clipboard.writeText(selectedBadge.metadata.verificationUrl);
    }
  };

  const shareToLinkedIn = () => {
    if (selectedBadge) {
      const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
        selectedBadge.metadata.verificationUrl
      )}`;
      window.open(shareUrl, '_blank');
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Analytics Section */}
      <Box sx={{ mb: 4, p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
        <Typography variant="h5" gutterBottom>
          Badge Analytics
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <EmojiEvents sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Total Badges</Typography>
                </Box>
                <Typography variant="h4">{analytics.totalBadges}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <TrendingUp sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Average Level</Typography>
                </Box>
                <Rating value={analytics.averageLevel} precision={0.5} readOnly />
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <AutoGraph sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Completion Rate</Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={analytics.completionRate} 
                  sx={{ height: 10, borderRadius: 5 }}
                />
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {analytics.completionRate.toFixed(1)}%
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Group sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="h6">Endorsements</Typography>
                </Box>
                <Typography variant="h4">{analytics.endorsements}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Verification Progress Section */}
      <Box sx={{ mb: 4, p: 3, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
        <Typography variant="h5" gutterBottom>
          Verification Progress
        </Typography>
        <Grid container spacing={3}>
          {badges.map((badge) => {
            const verification = getVerificationStatus(badge.id);
            if (!verification) return null;

            return (
              <Grid item xs={12} sm={6} key={badge.id}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Avatar sx={{ bgcolor: badgeLevels[badge.level].color, mr: 2 }}>
                        {badgeLevels[badge.level].icon}
                      </Avatar>
                      <Box>
                        <Typography variant="h6">{badge.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Current Step: {verification.currentStep}
                        </Typography>
                      </Box>
                    </Box>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Verification Progress
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={verification.progress} 
                        sx={{ height: 8, borderRadius: 4 }}
                      />
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {verification.progress.toFixed(1)}% Complete
                      </Typography>
                    </Box>

                    <List dense>
                      <ListItem>
                        <ListItemText 
                          primary="Next Step" 
                          secondary={verification.nextStep || 'Verification Complete'}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Last Updated" 
                          secondary={new Date(verification.lastUpdated).toLocaleString()}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Estimated Completion" 
                          secondary={new Date(verification.estimatedCompletion).toLocaleDateString()}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Category Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={selectedCategory} 
          onChange={handleCategoryChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          {badgeCategories.map((category) => (
            <Tab 
              key={category.id} 
              value={category.id} 
              label={category.label}
              icon={category.icon}
            />
          ))}
        </Tabs>
      </Box>

      {/* Badge Grid */}
      <Grid container spacing={3}>
        {filteredBadges.map((badge) => (
          <Grid item xs={12} sm={6} md={4} key={badge.id}>
            <Card sx={{ 
              position: 'relative',
              transition: 'transform 0.3s ease-in-out',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: 3,
              }
            }}>
              {/* Level Indicator */}
              <Box sx={{ 
                position: 'absolute', 
                top: 16, 
                right: 16,
                zIndex: 1,
              }}>
                <Tooltip title={`${badge.level.charAt(0).toUpperCase() + badge.level.slice(1)} Level`}>
                  <Avatar sx={{ 
                    bgcolor: badgeLevels[badge.level].color,
                    width: 40,
                    height: 40,
                  }}>
                    {badgeLevels[badge.level].icon}
                  </Avatar>
                </Tooltip>
              </Box>

              {/* Rarity Indicator */}
              <Chip
                label={badge.rarity}
                size="small"
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  bgcolor: getRarityColor(badge.rarity),
                  color: 'white',
                  fontWeight: 'bold',
                }}
              />

              <CardMedia
                component="img"
                height="140"
                image={badge.image}
                alt={badge.title}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {badge.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                  {badge.description}
                </Typography>
                
                {/* Progress Bar */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Progress
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={badge.progress} 
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>

                {/* Skills */}
                <Box sx={{ mb: 2 }}>
                  {badge.skills.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      size="small"
                      sx={{ mr: 1, mb: 1 }}
                    />
                  ))}
                </Box>

                {/* Actions */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Tooltip title="Share Badge">
                      <IconButton onClick={() => handleShare(badge)}>
                        <ShareIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Verify Badge">
                      <IconButton onClick={() => handleVerify(badge)}>
                        <VerifiedIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                  <Chip
                    icon={<Group />}
                    label={`${badge.endorsements} endorsements`}
                    size="small"
                    color="primary"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Share Dialog */}
      <Dialog open={shareDialogOpen} onClose={() => setShareDialogOpen(false)}>
        <DialogTitle>Share Badge</DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1">Verification URL:</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <TextField
                fullWidth
                value={selectedBadge?.metadata.verificationUrl || ''}
                InputProps={{ readOnly: true }}
              />
              <IconButton onClick={copyVerificationUrl}>
                <CopyIcon />
              </IconButton>
            </Box>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1">Share on:</Typography>
            <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
              <Button
                startIcon={<LinkedInIcon />}
                variant="contained"
                onClick={shareToLinkedIn}
              >
                LinkedIn
              </Button>
              <Button
                startIcon={<ShareIcon />}
                variant="outlined"
                onClick={() => navigator.share({
                  title: selectedBadge?.title,
                  text: `Check out my ${selectedBadge?.title} badge!`,
                  url: selectedBadge?.metadata.verificationUrl
                })}
              >
                Other
              </Button>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShareDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Verification Dialog */}
      <Dialog
        open={verificationDialogOpen}
        onClose={() => setVerificationDialogOpen(false)}
      >
        <DialogTitle>Badge Verification</DialogTitle>
        <DialogContent>
          {verificationResult && (
            <Box sx={{ textAlign: 'center', p: 2 }}>
              <VerifiedIcon
                color={verificationResult.valid ? 'success' : 'error'}
                sx={{ fontSize: 60, mb: 2 }}
              />
              <Typography variant="h6" gutterBottom>
                {verificationResult.message}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Verified on: {new Date(verificationResult.timestamp).toLocaleString()}
              </Typography>
              <List sx={{ mt: 2 }}>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar>
                      <WorkspacePremium />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary="Issuer" 
                    secondary={selectedBadge?.metadata.issuer}
                  />
                </ListItem>
                <ListItem>
                  <ListItemAvatar>
                    <Avatar>
                      <MilitaryTech />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary="Level" 
                    secondary={selectedBadge?.level}
                  />
                </ListItem>
              </List>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setVerificationDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DigitalBadgeSystem; 