import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Paper,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  School,
  AccessTime,
  Notifications,
  Schedule,
  Info,
  Link as LinkIcon,
  Star,
  People,
  Language,
  Home,
} from '@mui/icons-material';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CourseScheduler from './CourseScheduler';
import { careerPaths, courseData } from './CareerPath';

const CareerPathDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState(null);
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [scheduledCourses, setScheduledCourses] = useState({});
  const [notificationSettings, setNotificationSettings] = useState({});

  useEffect(() => {
    // Load career path data based on id
    const path = careerPaths.find(p => p.id === id);
    if (path) {
      setSelectedPath(path);
    }
    loadScheduledCourses();
    loadNotificationSettings();
  }, [id]);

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

  const handleScheduleClick = (course) => {
    setSelectedCourse(course);
    setSchedulerOpen(true);
  };

  const handleSchedulerClose = () => {
    setSchedulerOpen(false);
    loadScheduledCourses();
    loadNotificationSettings();
  };

  const handleCourseClick = (course) => {
    navigate(`/course/${course.id}`, { state: { course } });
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

  if (!selectedPath) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h5">Career Path not found</Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link
          component="button"
          variant="body1"
          onClick={() => navigate('/')}
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          <Home sx={{ mr: 0.5, fontSize: 20 }} />
          Home
        </Link>
        <Typography color="text.primary">
          {selectedPath.title}
        </Typography>
      </Breadcrumbs>

      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              bgcolor: selectedPath.color,
              color: 'white',
              p: 2,
              borderRadius: 1,
              mr: 2,
            }}
          >
            {selectedPath.icon}
          </Box>
          <Box>
            <Typography variant="h4" gutterBottom>
              {selectedPath.title}
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {selectedPath.description}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Typography variant="h5" gutterBottom>
        Available Courses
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
                  <Button
                    variant="text"
                    startIcon={<Info />}
                    onClick={() => handleCourseClick(course)}
                  >
                    View Details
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

      <CourseScheduler
        open={schedulerOpen}
        onClose={handleSchedulerClose}
        course={selectedCourse}
      />
    </Box>
  );
};

export default CareerPathDetails; 