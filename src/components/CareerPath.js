import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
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
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormGroup,
  FormControlLabel,
} from '@mui/material';
import {
  School,
  AccessTime,
  Notifications,
  Share,
  Schedule,
  Security,
  SmartToy,
  TrendingUp,
  SportsEsports,
  CurrencyBitcoin,
  Cloud,
  PhoneAndroid,
  DesignServices,
  Settings,
  Code,
  Business,
  BugReport,
  Description,
  Info,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import CourseScheduler from './CourseScheduler';

export const careerPaths = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: <Security />,
    description: 'Protect systems and networks from digital threats',
    color: '#F44336',
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    icon: <SmartToy />,
    description: 'Master AI and machine learning technologies',
    color: '#9C27B0',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    icon: <TrendingUp />,
    description: 'Learn modern marketing strategies and analytics',
    color: '#4CAF50',
  },
  {
    id: 'game-development',
    title: 'Game Development',
    icon: <SportsEsports />,
    description: 'Create immersive gaming experiences',
    color: '#FF9800',
  },
  {
    id: 'blockchain',
    title: 'Blockchain Development',
    icon: <CurrencyBitcoin />,
    description: 'Build decentralized applications and smart contracts',
    color: '#2196F3',
  },
  {
    id: 'robotics',
    title: 'Robotics',
    icon: <SmartToy />,
    description: 'Design and program intelligent robots',
    color: '#E91E63',
  },
  {
    id: 'data-science',
    title: 'Data Science',
    icon: <TrendingUp />,
    description: 'Master data analysis and machine learning',
    color: '#00BCD4',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    icon: <Cloud />,
    description: 'Learn cloud platforms and architecture',
    color: '#FFC107',
  },
  {
    id: 'mobile-development',
    title: 'Mobile Development',
    icon: <PhoneAndroid />,
    description: 'Build cross-platform mobile applications',
    color: '#8BC34A',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: <DesignServices />,
    description: 'Create beautiful and intuitive user interfaces',
    color: '#FF5722',
  },
  {
    id: 'devops',
    title: 'DevOps',
    icon: <Settings />,
    description: 'Master continuous integration and deployment',
    color: '#607D8B',
  },
  {
    id: 'fullstack-development',
    title: 'Full Stack Development',
    icon: <Code />,
    description: 'Become proficient in both frontend and backend',
    color: '#795548',
  },
  {
    id: 'product-management',
    title: 'Product Management',
    icon: <Business />,
    description: 'Lead product development and strategy',
    color: '#3F51B5',
  },
  {
    id: 'quality-assurance',
    title: 'Quality Assurance',
    icon: <BugReport />,
    description: 'Ensure software quality and reliability',
    color: '#009688',
  },
  {
    id: 'technical-writing',
    title: 'Technical Writing',
    icon: <Description />,
    description: 'Create clear technical documentation',
    color: '#673AB7',
  }
];

export const courseData = {
  'cybersecurity': {
    title: 'Cybersecurity Career Path',
    description: 'Become a cybersecurity expert and protect digital assets',
    courses: [
      {
        id: 'sec-1',
        title: 'Cybersecurity Fundamentals',
        description: 'Learn the basics of network security and threat prevention',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/cybersecurity-fundamentals',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'sec-2',
        title: 'Ethical Hacking',
        description: 'Master penetration testing and vulnerability assessment',
        duration: '12 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/ethical-hacking',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '3 hours'
        }
      },
      {
        id: 'sec-3',
        title: 'Network Security',
        description: 'Advanced network protection and monitoring',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/network-security',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2.5 hours'
        }
      }
    ]
  },
  'artificial-intelligence': {
    title: 'AI Career Path',
    description: 'Master artificial intelligence and machine learning',
    courses: [
      {
        id: 'ai-1',
        title: 'Introduction to AI',
        description: 'Learn the fundamentals of artificial intelligence',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/introduction-to-ai',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '11:00',
          duration: '2 hours'
        }
      },
      {
        id: 'ai-2',
        title: 'Machine Learning',
        description: 'Deep dive into ML algorithms and applications',
        duration: '12 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/machine-learning',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '13:00',
          duration: '3 hours'
        }
      },
      {
        id: 'ai-3',
        title: 'Deep Learning',
        description: 'Advanced neural networks and AI models',
        duration: '14 weeks',
        level: 'Advanced',
        enrollmentUrl: 'https://www.edx.org/course/deep-learning',
        schedule: {
          days: ['Tuesday', 'Thursday', 'Saturday'],
          time: '15:00',
          duration: '2.5 hours'
        }
      }
    ]
  },
  'digital-marketing': {
    title: 'Digital Marketing Career Path',
    description: 'Master modern marketing strategies and analytics',
    courses: [
      {
        id: 'dm-1',
        title: 'Digital Marketing Fundamentals',
        description: 'Learn the basics of online marketing',
        duration: '6 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/digital-marketing',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'dm-2',
        title: 'Social Media Marketing',
        description: 'Master social media strategies and campaigns',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/social-media-marketing',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'dm-3',
        title: 'SEO & Content Marketing',
        description: 'Advanced search optimization and content strategy',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/seo-content-marketing',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'game-development': {
    title: 'Game Development Career Path',
    description: 'Create immersive gaming experiences',
    courses: [
      {
        id: 'gd-1',
        title: 'Game Design Fundamentals',
        description: 'Learn the basics of game design and development',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/game-design',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '11:00',
          duration: '2 hours'
        }
      },
      {
        id: 'gd-2',
        title: 'Unity Game Development',
        description: 'Master Unity engine and game programming',
        duration: '12 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/unity-game-development',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '13:00',
          duration: '3 hours'
        }
      },
      {
        id: 'gd-3',
        title: 'Advanced Game Mechanics',
        description: 'Create complex game systems and mechanics',
        duration: '14 weeks',
        level: 'Advanced',
        enrollmentUrl: 'https://www.edx.org/course/game-mechanics',
        schedule: {
          days: ['Tuesday', 'Thursday', 'Saturday'],
          time: '15:00',
          duration: '2.5 hours'
        }
      }
    ]
  },
  'blockchain': {
    title: 'Blockchain Development Career Path',
    description: 'Build decentralized applications and smart contracts',
    courses: [
      {
        id: 'bc-1',
        title: 'Blockchain Fundamentals',
        description: 'Learn the basics of blockchain technology',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/blockchain-fundamentals',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'bc-2',
        title: 'Smart Contract Development',
        description: 'Master Ethereum and smart contract programming',
        duration: '12 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/smart-contract-development',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '3 hours'
        }
      },
      {
        id: 'bc-3',
        title: 'DApp Development',
        description: 'Build decentralized applications',
        duration: '14 weeks',
        level: 'Advanced',
        enrollmentUrl: 'https://www.edx.org/course/dapp-development',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2.5 hours'
        }
      }
    ]
  },
  'robotics': {
    title: 'Robotics Career Path',
    description: 'Design and program intelligent robots',
    courses: [
      {
        id: 'rb-1',
        title: 'Robotics Fundamentals',
        description: 'Learn the basics of robotics and automation',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/robotics-fundamentals',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '11:00',
          duration: '2 hours'
        }
      },
      {
        id: 'rb-2',
        title: 'Robot Programming',
        description: 'Master robot control and programming',
        duration: '12 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/robot-programming',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '13:00',
          duration: '3 hours'
        }
      },
      {
        id: 'rb-3',
        title: 'Advanced Robotics',
        description: 'Design complex robotic systems',
        duration: '14 weeks',
        level: 'Advanced',
        enrollmentUrl: 'https://www.edx.org/course/advanced-robotics',
        schedule: {
          days: ['Tuesday', 'Thursday', 'Saturday'],
          time: '15:00',
          duration: '2.5 hours'
        }
      }
    ]
  },
  'data-science': {
    title: 'Data Science Career Path',
    description: 'Master data analysis and machine learning',
    courses: [
      {
        id: 'ds-1',
        title: 'Python for Data Science',
        description: 'Learn Python programming for data analysis',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/python-data-science',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'ds-2',
        title: 'Machine Learning Fundamentals',
        description: 'Introduction to ML algorithms and models',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/machine-learning-fundamentals',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'ds-3',
        title: 'Advanced Data Visualization',
        description: 'Create compelling data visualizations',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/data-visualization',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'cloud-computing': {
    title: 'Cloud Computing Career Path',
    description: 'Master cloud platforms and architecture',
    courses: [
      {
        id: 'cc-1',
        title: 'AWS Fundamentals',
        description: 'Learn Amazon Web Services basics',
        duration: '6 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/aws-fundamentals',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '11:00',
          duration: '2 hours'
        }
      },
      {
        id: 'cc-2',
        title: 'Azure Cloud Architecture',
        description: 'Design cloud solutions on Microsoft Azure',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/azure-architecture',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '13:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'cc-3',
        title: 'Google Cloud Platform',
        description: 'Master GCP services and deployment',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/google-cloud',
        schedule: {
          days: ['Tuesday', 'Thursday', 'Saturday'],
          time: '15:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'mobile-development': {
    title: 'Mobile Development Career Path',
    description: 'Build cross-platform mobile applications',
    courses: [
      {
        id: 'md-1',
        title: 'React Native Fundamentals',
        description: 'Learn cross-platform mobile development',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/react-native',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'md-2',
        title: 'Flutter Development',
        description: 'Build beautiful native apps with Flutter',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/flutter-development',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'md-3',
        title: 'iOS Development',
        description: 'Master Swift and iOS app development',
        duration: '12 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/ios-development',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'ui-ux-design': {
    title: 'UI/UX Design Career Path',
    description: 'Create beautiful and intuitive user interfaces',
    courses: [
      {
        id: 'ux-1',
        title: 'UI/UX Fundamentals',
        description: 'Learn design principles and user research',
        duration: '6 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/ui-ux-fundamentals',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '11:00',
          duration: '2 hours'
        }
      },
      {
        id: 'ux-2',
        title: 'Figma Masterclass',
        description: 'Master UI design with Figma',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/figma-masterclass',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '13:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'ux-3',
        title: 'Advanced UX Research',
        description: 'Conduct user research and testing',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/ux-research',
        schedule: {
          days: ['Tuesday', 'Thursday', 'Saturday'],
          time: '15:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'devops': {
    title: 'DevOps Career Path',
    description: 'Master continuous integration and deployment',
    courses: [
      {
        id: 'do-1',
        title: 'DevOps Fundamentals',
        description: 'Learn CI/CD and automation basics',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/devops-fundamentals',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'do-2',
        title: 'Docker & Kubernetes',
        description: 'Master containerization and orchestration',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/docker-kubernetes',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'do-3',
        title: 'Infrastructure as Code',
        description: 'Automate infrastructure deployment',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/infrastructure-as-code',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'fullstack-development': {
    title: 'Full Stack Development Career Path',
    description: 'Become proficient in both frontend and backend',
    courses: [
      {
        id: 'fs-1',
        title: 'Web Development Basics',
        description: 'Learn HTML, CSS, and JavaScript',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/web-development',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '11:00',
          duration: '2 hours'
        }
      },
      {
        id: 'fs-2',
        title: 'Node.js & Express',
        description: 'Build backend applications with Node.js',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/node-express',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '13:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'fs-3',
        title: 'React & Redux',
        description: 'Master frontend development with React',
        duration: '12 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/react-redux',
        schedule: {
          days: ['Tuesday', 'Thursday', 'Saturday'],
          time: '15:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'product-management': {
    title: 'Product Management Career Path',
    description: 'Lead product development and strategy',
    courses: [
      {
        id: 'pm-1',
        title: 'Product Management Fundamentals',
        description: 'Learn product lifecycle and strategy',
        duration: '6 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/product-management',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'pm-2',
        title: 'Agile & Scrum',
        description: 'Master agile methodologies',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/agile-scrum',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'pm-3',
        title: 'Product Analytics',
        description: 'Learn data-driven product decisions',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/product-analytics',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'quality-assurance': {
    title: 'Quality Assurance Career Path',
    description: 'Ensure software quality and reliability',
    courses: [
      {
        id: 'qa-1',
        title: 'QA Fundamentals',
        description: 'Learn testing principles and methodologies',
        duration: '8 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/qa-fundamentals',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '11:00',
          duration: '2 hours'
        }
      },
      {
        id: 'qa-2',
        title: 'Automated Testing',
        description: 'Master test automation tools',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/automated-testing',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '13:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'qa-3',
        title: 'Performance Testing',
        description: 'Learn performance testing techniques',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/performance-testing',
        schedule: {
          days: ['Tuesday', 'Thursday', 'Saturday'],
          time: '15:00',
          duration: '2 hours'
        }
      }
    ]
  },
  'technical-writing': {
    title: 'Technical Writing Career Path',
    description: 'Create clear technical documentation',
    courses: [
      {
        id: 'tw-1',
        title: 'Technical Writing Basics',
        description: 'Learn documentation principles',
        duration: '6 weeks',
        level: 'Beginner',
        enrollmentUrl: 'https://www.coursera.org/learn/technical-writing',
        schedule: {
          days: ['Monday', 'Wednesday'],
          time: '10:00',
          duration: '2 hours'
        }
      },
      {
        id: 'tw-2',
        title: 'API Documentation',
        description: 'Write clear API documentation',
        duration: '8 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.udemy.com/course/api-documentation',
        schedule: {
          days: ['Tuesday', 'Thursday'],
          time: '14:00',
          duration: '2.5 hours'
        }
      },
      {
        id: 'tw-3',
        title: 'Technical Communication',
        description: 'Master technical communication skills',
        duration: '10 weeks',
        level: 'Intermediate',
        enrollmentUrl: 'https://www.edx.org/course/technical-communication',
        schedule: {
          days: ['Monday', 'Wednesday', 'Friday'],
          time: '16:00',
          duration: '2 hours'
        }
      }
    ]
  }
};

const CareerPath = () => {
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState(null);
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [scheduledCourses, setScheduledCourses] = useState({});
  const [notificationSettings, setNotificationSettings] = useState({});

  useEffect(() => {
    loadScheduledCourses();
    loadNotificationSettings();
  }, []);

  const loadScheduledCourses = () => {
    const savedSchedules = localStorage.getItem('scheduledCourses');
    if (savedSchedules) {
      setScheduledCourses(JSON.parse(savedSchedules));
    }
  };

  const loadNotificationSettings = () => {
    const savedSettings = localStorage.getItem('notificationSettings');
    if (savedSettings) {
      setNotificationSettings(JSON.parse(savedSettings));
    }
  };

  const handlePathClick = (path) => {
    navigate(`/career/${path.id}`);
  };

  const handleScheduleClick = (course) => {
    setSelectedCourse(course);
    setSchedulerOpen(true);
  };

  const handleSchedulerClose = () => {
    setSchedulerOpen(false);
    loadScheduledCourses();
    loadNotificationSettings();
  };

  const handleEnroll = (course) => {
    if (course.enrollmentUrl) {
      window.open(course.enrollmentUrl, '_blank');
    }
  };

  const getNotificationStatus = (courseId) => {
    const settings = notificationSettings[courseId];
    if (!settings) return null;

    const activeNotifications = [];
    if (settings.email) activeNotifications.push('Email');
    if (settings.browser) activeNotifications.push('Browser');
    if (settings.reminder) activeNotifications.push('Reminder');

    return activeNotifications.length > 0 ? activeNotifications.join(', ') : null;
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Choose Your Career Path
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Select a career path to explore courses and start your learning journey
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {careerPaths.map((path) => (
          <Grid item xs={12} sm={6} md={4} key={path.id}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
                bgcolor: selectedPath?.id === path.id ? 'action.selected' : 'background.paper',
              }}
              onClick={() => handlePathClick(path)}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      bgcolor: path.color,
                      color: 'white',
                      p: 1,
                      borderRadius: 1,
                      mr: 2,
                    }}
                  >
                    {path.icon}
                  </Box>
                  <Typography variant="h6">{path.title}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {path.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {selectedPath && (
        <Box>
          <Typography variant="h5" gutterBottom>
            {selectedPath.title} Courses
          </Typography>
          <Grid container spacing={3}>
            {courseData[selectedPath.id]?.courses.map((course) => (
              <Grid item xs={12} sm={6} md={4} key={course.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {course.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {course.description}
                    </Typography>
                    
                    <Box sx={{ mb: 2 }}>
                      <Chip
                        icon={<AccessTime />}
                        label={`${course.duration}`}
                        size="small"
                        sx={{ mr: 1 }}
                      />
                      <Chip
                        label={course.level}
                        size="small"
                        color="primary"
                      />
                    </Box>

                    {scheduledCourses[course.id] && (
                      <Box sx={{ mb: 2 }}>
                        <Chip
                          icon={<Schedule />}
                          label="Scheduled"
                          color="success"
                          sx={{ mr: 1 }}
                        />
                        {getNotificationStatus(course.id) && (
                          <Chip
                            icon={<Notifications />}
                            label={`Notifications: ${getNotificationStatus(course.id)}`}
                            size="small"
                            color="info"
                          />
                        )}
                      </Box>
                    )}

                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        variant="contained"
                        startIcon={<School />}
                        onClick={() => handleEnroll(course)}
                      >
                        Enroll Now
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<Schedule />}
                        onClick={() => handleScheduleClick(course)}
                      >
                        Schedule
                      </Button>
                    </Box>

                    {scheduledCourses[course.id] && (
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          Scheduled for:
                        </Typography>
                        <List dense>
                          {scheduledCourses[course.id].days.map((day) => (
                            <ListItem key={day}>
                              <ListItemIcon>
                                <AccessTime />
                              </ListItemIcon>
                              <ListItemText
                                primary={day}
                                secondary={`${scheduledCourses[course.id].time} (${scheduledCourses[course.id].duration})`}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <CourseScheduler
        open={schedulerOpen}
        onClose={handleSchedulerClose}
        course={selectedCourse}
      />
    </Box>
  );
};

export default CareerPath;
